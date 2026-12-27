// Real screenshots of the built app, taken in a headless Chrome at 1280px.
// Usage: node build/shots.js [outdir]
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const puppeteer = require(require.resolve('puppeteer-core', { paths: [ROOT, process.cwd()] }));
const OUT = process.argv[2] || path.join(ROOT, 'shots');
const SHOTS = [
  { name: '01-overview-ar', lang: 'ar', tab: 'dash' },
  { name: '02-overview-en', lang: 'en', tab: 'dash' },
  { name: '03-mix-ar', lang: 'ar', tab: 'dash', text: 'من ولّد الكهرباء في مصر' },
  { name: '04-coverage-ar', lang: 'ar', tab: 'dash', text: 'تغطية البيانات سنة بسنة' },
  { name: '05-analyses-ar', lang: 'ar', tab: 'ana' },
  { name: '06-analysis-table-ar', lang: 'ar', tab: 'ana', el: '#ana-73' },
  { name: '07-analysis-controls-en', lang: 'en', tab: 'ana', el: '#ana-94' },
  { name: '08-series-ar', lang: 'ar', tab: 'series' },
  { name: '09-compare-ar', lang: 'ar', tab: 'cmp' },
  { name: '10-compare-en', lang: 'en', tab: 'cmp' },
  { name: '11-simulate-ar', lang: 'ar', tab: 'sim' },
  { name: '12-simulate-table-en', lang: 'en', tab: 'sim', el: '#sim-rev' },
  { name: '13-sources-ar', lang: 'ar', tab: 'src' },
  { name: '14-verify-en', lang: 'en', tab: 'src', el: '#verify-card' },
  { name: '15-explain-ar', lang: 'ar', tab: 'ana', el: '#ana-61', openExplain: true },
  { name: '16-section-g-ar', lang: 'ar', tab: 'ana', text: 'مصر بين الجيران والعالم' },
  { name: '17-analysis-67-ar', lang: 'ar', tab: 'ana', el: '#ana-67' },
  { name: '18-analysis-84-en', lang: 'en', tab: 'ana', el: '#ana-84' },
  { name: '19-sim-reverse-ar', lang: 'ar', tab: 'sim', el: '#sim-rev' },
  { name: '20-analysis-102-ar', lang: 'ar', tab: 'ana', el: '#ana-102' },
  { name: '21-analysis-100-en', lang: 'en', tab: 'ana', el: '#ana-100' },
  { name: '22-analysis-91-ar', lang: 'ar', tab: 'ana', el: '#ana-91' }
];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(ROOT, 'Ember.html'), { waitUntil: 'load' });
  for (const s of SHOTS) {
    await p.evaluate((lang, tab) => { setLang(lang); go(tab); }, s.lang, s.tab);
    await new Promise(r => setTimeout(r, 250));
    if (s.text) {
      await p.evaluate(t => {
        const h = Array.from(document.querySelectorAll('h3, .sec-h h3')).find(x => x.textContent.indexOf(t) >= 0);
        if (h) h.scrollIntoView({ block: 'start' });
      }, s.text);
      await new Promise(r => setTimeout(r, 200));
    }
    if (s.el) {
      const ok = await p.evaluate(sel => !!document.querySelector(sel), s.el);
      if (!ok) { console.log('MISSING', s.name, s.el); continue; }
      if (s.openExplain) await p.evaluate(sel => { const d = document.querySelector(sel + ' details.explain'); if (d) d.open = true; }, s.el);
      const box = await p.evaluate(sel => {
        const e = document.querySelector(sel), r = e.getBoundingClientRect();
        return { top: r.top + window.scrollY, height: r.height };
      }, s.el);
      await new Promise(r => setTimeout(r, 120));
      await p.screenshot({
        path: OUT + '/' + s.name + '.png',
        captureBeyondViewport: true,
        clip: { x: 0, y: Math.max(0, box.top - 12), width: 1280, height: Math.min(box.height + 24, 1600) }
      });
    } else {
      await p.screenshot({ path: OUT + '/' + s.name + '.png' });
    }
    console.log('shot', s.name);
  }
  await b.close();
})();
