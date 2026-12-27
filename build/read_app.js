// Reads figures straight out of the rendered page, so verification compares what
// the app actually prints with the raw CSV. Two kinds of spec entry:
//   {kind:"series", area, src, metric}  -> every td[data-k] on the time-series table
//   {kind:"ana", n}                     -> every figure in analysis n (data-k and data-dv)
// Called by build/verify.py.
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const puppeteer = require(require.resolve('puppeteer-core', { paths: [ROOT, process.cwd()] }));
const fs = require('fs');

(async () => {
  const spec = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const out = { series: {}, ana: {}, errors: [] };
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] });
  const p = await b.newPage();
  p.on('pageerror', e => out.errors.push(e.message));
  await p.goto('file://' + path.join(ROOT, 'Ember.html'), { waitUntil: 'load' });
  await p.evaluate(() => { state.lang = 'en'; });

  for (const q of spec) {
    if (q.kind === 'ana') {
      const cells = await p.evaluate(n => {
        go('ana');
        const sec = document.getElementById('ana-' + n);
        const o = {};
        if (!sec) return o;
        sec.querySelectorAll('.fig').forEach(f => {
          const k = f.getAttribute('data-k'), dv = f.getAttribute('data-dv');
          const fv = f.querySelector('.fv');
          const txt = fv && fv.firstChild ? String(fv.firstChild.textContent).trim() : null;
          if (k) o[k] = { v: f.getAttribute('data-v'), t: txt, unit: (fv && fv.querySelector('.fu')) ? fv.querySelector('.fu').textContent.trim() : '' };
          if (dv) o[dv] = { v: f.getAttribute('data-vv'), t: txt, unit: (fv && fv.querySelector('.fu')) ? fv.querySelector('.fu').textContent.trim() : '' };
        });
        return o;
      }, q.n);
      out.ana[q.n] = cells;
    } else {
      await p.evaluate(q => { state.series = { src: q.src, metric: q.metric, areas: [q.area], log: false }; go('series'); }, q);
      await new Promise(r => setTimeout(r, 120));
      const cells = await p.evaluate(() => {
        const o = {};
        document.querySelectorAll('td[data-k]').forEach(td => { o[td.getAttribute('data-k')] = { v: td.getAttribute('data-v'), t: td.textContent.trim() }; });
        return o;
      });
      Object.assign(out.series, cells);
    }
  }
  fs.writeFileSync(process.argv[3], JSON.stringify(out));
  await b.close();
})();
