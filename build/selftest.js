// Self-test: opens the built app in a real browser and exercises every screen,
// every control and every analysis in both languages, recording any JS error.
// Usage: node build/selftest.js [path-to-html] [out.json]
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const puppeteer = require(require.resolve('puppeteer-core', { paths: [ROOT, process.cwd()] }));
const page_path = process.argv[2] || path.join(ROOT, 'Ember.html');
const out = process.argv[3] || path.join(ROOT, 'build', '_selftest.json');

(async () => {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  const errors = [];
  page.on('pageerror', e => errors.push({ where: 'pageerror', msg: String(e.message) }));
  page.on('console', m => { if (m.type() === 'error') errors.push({ where: 'console', msg: m.text() }); });
  const cdp = await page.createCDPSession();
  try { await cdp.send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: path.join(ROOT, 'build', '_dl') }); } catch (e) {}

  const report = { langs: [], tabs: [], analyses: 0, explains: 0, controlEvents: 0, exportClicks: 0, errors };

  await page.goto('file://' + page_path, { waitUntil: 'load' });

  for (const lang of ['ar', 'en']) {
    await page.evaluate(l => setLang(l), lang);
    await page.evaluate(l => { const s = document.getElementById('defaultLang'); s.value = l; s.dispatchEvent(new Event('change')); }, lang);
    const tabs = await page.evaluate(() => Array.from(document.querySelectorAll('#tabs button')).map(b => b.textContent.trim()));
    report.langs.push({ lang, tabs: tabs.length, dir: await page.evaluate(() => document.documentElement.dir) });

    const tabIds = ['dash', 'ana', 'series', 'cmp', 'sim', 'src'];
    for (const id of tabIds) {
      // click the real tab button, not go()
      const clicked = await page.evaluate(i => {
        const b = document.querySelectorAll('#tabs button')[i];
        if (!b) return false; b.click(); return true;
      }, tabIds.indexOf(id));
      await new Promise(r => setTimeout(r, 80));
      const state = await page.evaluate(() => ({
        tab: state.tab,
        len: document.getElementById('view').innerHTML.length,
        explains: document.querySelectorAll('#view details.explain').length
      }));
      report.tabs.push({ lang, id, clicked, ...state });

      if (id === 'ana') {
        const count = await page.evaluate(() => ANA.length);
        for (let n = 1; n <= count; n++) {
          const r = await page.evaluate(n => {
            const sec = document.getElementById('ana-' + n);
            if (!sec) return { ok: false, why: 'missing section' };
            // TOC jump link
            const link = document.querySelector('.toc a[href="#ana-' + n + '"]');
            if (link) link.click();
            // open the plain explanation
            const sum = sec.querySelector('details.explain > summary');
            if (sum) sum.click();
            let events = 0, presets = 0;
            const ctrls = sec.querySelectorAll('[data-ana="' + n + '"]');
            ctrls.forEach(el => {
              if (el.tagName === 'SELECT') { el.selectedIndex = (el.selectedIndex + 1) % el.options.length; }
              else { const step = +(el.step || 1); const v = +el.value; el.value = String(Math.max(+(el.min || 0), v + step)); }
              el.dispatchEvent(new Event('change'));
              events++;
            });
            sec.querySelectorAll('.chip').forEach(c => { c.click(); presets++; });
            const body = document.getElementById('ana-body-' + n);
            return { ok: !!body && body.textContent.length > 80, events, presets,
              figs: body ? body.querySelectorAll('.fig').length : 0,
              concl: body ? body.querySelectorAll('.concl').length : 0,
              open: !!sec.querySelector('details.explain[open]') };
          }, n);
          report.analyses++;
          report.explains += r.open ? 1 : 0;
          report.controlEvents += r.events + r.presets;
          if (!r.ok) errors.push({ where: 'ana ' + n + ' (' + lang + ')', msg: 'body empty or missing' });
          if (!r.concl) errors.push({ where: 'ana ' + n + ' (' + lang + ')', msg: 'no conclusion after controls' });
        }
      }

      if (id === 'series') {
        const r = await page.evaluate(() => {
          let n = 0;
          document.querySelectorAll('#view select, #view input[type=number]').forEach(el => {
            if (el.tagName === 'SELECT') el.selectedIndex = (el.selectedIndex + 1) % el.options.length;
            else el.value = String(+(el.value || 0) + +(el.step || 1));
            el.dispatchEvent(new Event('change')); n++;
          });
          document.querySelectorAll('#view button').forEach(b => { if (!/CSV/i.test(b.textContent)) { b.click(); n++; } });
          return n;
        });
        report.controlEvents += r;
        const ok = await page.evaluate(() => document.querySelectorAll('#view svg.chart').length > 0);
        if (!ok) errors.push({ where: 'series (' + lang + ')', msg: 'no chart after controls' });
      }

      if (id === 'cmp') {
        const r = await page.evaluate(() => {
          let n = 0;
          document.querySelectorAll('#view select, #view input[type=number]').forEach(el => {
            if (el.tagName === 'SELECT') el.selectedIndex = (el.selectedIndex + 1) % el.options.length;
            else el.value = String(+(el.value || 0) + 1);
            el.dispatchEvent(new Event('change')); n++;
          });
          return n;
        });
        report.controlEvents += r;
      }

      if (id === 'sim') {
        const r = await page.evaluate(() => {
          let n = 0;
          document.querySelectorAll('#view select, #view input[type=number]').forEach(el => {
            if (el.tagName === 'SELECT') el.selectedIndex = (el.selectedIndex + 1) % el.options.length;
            else el.value = String(+(el.value || 0) + +(el.step || 1));
            el.dispatchEvent(new Event('change')); n++;
          });
          document.querySelectorAll('#view button.dl.ghost').forEach(b => { b.click(); n++; });
          return n;
        });
        report.controlEvents += r;
        const ok = await page.evaluate(() => document.querySelectorAll('#view .formula').length >= 2);
        if (!ok) errors.push({ where: 'sim (' + lang + ')', msg: 'formula block missing' });
      }

      if (id === 'src') {
        await page.evaluate(() => document.querySelectorAll('#view details.explain > summary').forEach(s => s.click()));
      }

      // export buttons on every tab
      const exp = await page.evaluate(() => {
        let n = 0;
        document.querySelectorAll('#view button.dl').forEach(b => { b.click(); n++; });
        return n;
      });
      report.exportClicks += exp;
      await new Promise(r => setTimeout(r, 60));
    }
  }

  report.errorCount = errors.length;
  fs.writeFileSync(out, JSON.stringify(report, null, 1));
  console.log(JSON.stringify({ langs: report.langs, tabs: report.tabs.length, analyses: report.analyses,
    explains: report.explains, controlEvents: report.controlEvents, exportClicks: report.exportClicks, errors: errors.length }, null, 1));
  if (errors.length) console.log(JSON.stringify(errors.slice(0, 20), null, 1));
  await browser.close();
  process.exit(errors.length ? 1 : 0);
})();
