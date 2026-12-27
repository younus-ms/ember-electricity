/* =========================================================================
   Hand-written SVG charts. No library, no network, no web fonts.
   Every chart is drawn left-to-right (the numbers axis), which keeps Arabic
   labels readable and avoids the mirrored-axis bug that bites RTL layouts.
   ========================================================================= */
var PAL = {
  gas: "#c4622d", oil: "#8c2f39", coal: "#3d3d3d", nuclear: "#6b4c9a",
  hydro: "#1f4e79", bio: "#6b7f2a", solar: "#d19a00", wind: "#0d6b62",
  otherren: "#5c8a8a", imports: "#7a7a7a", total: "#12212b", demand: "#1f4e79",
  fossil: "#a9551a", clean: "#0d6b62", renewables: "#2b7a3d", windsolar: "#0d6b62"
};
var SERIES_COLORS = ["#0d6b62", "#a9551a", "#1f4e79", "#6b4c9a", "#8c2f39", "#2b7a3d", "#7a5c00", "#4a4a4a"];

function colorOf(src, i) { return PAL[src] || SERIES_COLORS[(i || 0) % SERIES_COLORS.length]; }

function axisRange(vals, forceZero) {
  var lo = Infinity, hi = -Infinity;
  vals.forEach(function (v) { if (v !== null && v !== undefined && !isNaN(v)) { if (v < lo) lo = v; if (v > hi) hi = v; } });
  if (lo === Infinity) return { lo: 0, hi: 1 };
  if (forceZero) lo = Math.min(0, lo);
  if (lo === hi) { lo = lo - 1; hi = hi + 1; }
  var pad = (hi - lo) * 0.08;
  var out = { lo: lo - pad, hi: hi + pad };
  if (forceZero && out.lo < 0) out.lo = Math.min(0, lo);
  return out;
}

function niceTicks(lo, hi, count) {
  var span = hi - lo;
  if (span <= 0) return [lo];
  var step = Math.pow(10, Math.floor(Math.log(span / count) / Math.LN10));
  var err = (span / count) / step;
  if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
  var out = [], v = Math.ceil(lo / step) * step;
  for (; v <= hi + step * 0.001; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}

/* Line chart. cfg.series[].pts = [[year, value|null], ...] (nulls break the line).
   cfg.log draws a base-10 log axis, for series whose sizes differ by orders of magnitude. */
function svgLine(cfg) {
  var W = cfg.width || 900, H = cfg.height || 280;
  var L = cfg.L || 62, R = 16, T = 14, B = 34;
  var log = !!cfg.log;
  function ty(v) { if (v === null || v === undefined) return null; if (!log) return v; return v > 0 ? Math.log10(v) : null; }
  var all = [];
  cfg.series.forEach(function (s) { s.pts.forEach(function (p) { all.push(ty(p[1])); }); });
  var rng = axisRange(all, cfg.zero !== false && !log);
  if (log) { rng.lo = Math.floor(rng.lo); rng.hi = Math.ceil(rng.hi); if (rng.hi - rng.lo < 1) rng.hi = rng.lo + 1; }
  var x0 = cfg.x0, x1 = cfg.x1;
  var sx = function (x) { return L + (x - x0) / (x1 - x0) * (W - L - R); };
  var sy = function (y) { return H - B - (y - rng.lo) / (rng.hi - rng.lo) * (H - T - B); };
  var h = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img">';
  var ticks;
  if (log) {
    ticks = [];
    for (var k = rng.lo; k <= rng.hi; k++) {
      [1, 3].forEach(function (m) { var v = m * Math.pow(10, k); if (Math.log10(v) <= rng.hi) ticks.push(Math.log10(v)); });
    }
    if (ticks.length > 8) { ticks = []; for (var k2 = rng.lo; k2 <= rng.hi; k2++) ticks.push(k2); }
  } else ticks = niceTicks(rng.lo, rng.hi, 5);
  ticks.forEach(function (tk) {
    h += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + sy(tk).toFixed(1) + '" y2="' + sy(tk).toFixed(1) + '" stroke="#e6ebef"/>';
    h += '<text x="' + (L - 8) + '" y="' + (sy(tk) + 4).toFixed(1) + '" font-size="11" fill="#5c6b78" text-anchor="end">' +
      fmtTick(log ? Math.pow(10, tk) : tk) + "</text>";
  });
  var tickEvery = Math.max(1, Math.round((x1 - x0) / (cfg.xTicks || 8)));
  for (var y = x0; y <= x1; y++) {
    if ((y - x0) % tickEvery !== 0 && y !== x1) continue;
    h += '<text x="' + sx(y).toFixed(1) + '" y="' + (H - B + 16) + '" font-size="11" fill="#5c6b78" text-anchor="middle">' + y + "</text>";
  }
  if (cfg.markYear) {
    h += '<line x1="' + sx(cfg.markYear) + '" x2="' + sx(cfg.markYear) + '" y1="' + T + '" y2="' + (H - B) +
      '" stroke="#a9551a" stroke-dasharray="3 4"/>';
    h += '<text x="' + (sx(cfg.markYear) + 4) + '" y="' + (T + 11) + '" font-size="10" fill="#a9551a">' +
      esc(t("بداية الإسقاط", "projection starts")) + "</text>";
  }
  cfg.series.forEach(function (s, si) {
    var col = s.color || SERIES_COLORS[si % SERIES_COLORS.length];
    var d = "", pen = false;
    s.pts.forEach(function (p) {
      var v = ty(p[1]);
      if (v === null) { pen = false; return; }
      d += (pen ? "L" : "M") + sx(p[0]).toFixed(1) + " " + sy(v).toFixed(1) + " ";
      pen = true;
    });
    if (d) h += '<path d="' + d.trim() + '" fill="none" stroke="' + col + '" stroke-width="' + (s.width || 2.2) +
      '"' + (s.dash ? ' stroke-dasharray="6 4"' : "") + ' stroke-linejoin="round"/>';
    if (s.dots) s.pts.forEach(function (p) {
      var v = ty(p[1]);
      if (v !== null) h += '<circle cx="' + sx(p[0]).toFixed(1) + '" cy="' + sy(v).toFixed(1) + '" r="2.4" fill="' + col + '"/>';
    });
  });
  if (cfg.yLabel) h += '<text x="' + L + '" y="' + (T - 2) + '" font-size="10.5" fill="#5c6b78">' + esc(cfg.yLabel) + "</text>";
  h += "</svg>";
  return h;
}

/* Stacked columns (or 100% share columns) over years. cfg.cols[].vals aligned to cfg.years */
function svgStack(cfg) {
  var W = cfg.width || 900, H = cfg.height || 300;
  var L = 58, R = 14, T = 14, B = 34;
  var years = cfg.years, n = years.length;
  var share = !!cfg.share;
  var totals = years.map(function (_, i) {
    var s = 0; cfg.cols.forEach(function (c) { var v = c.vals[i]; if (v !== null && v !== undefined) s += v; }); return s;
  });
  var max = share ? 100 : Math.max.apply(null, totals.filter(function (v) { return v > 0; }).concat([1]));
  var ticks = share ? [0, 25, 50, 75, 100] : niceTicks(0, max, 5);
  if (!share) max = ticks[ticks.length - 1];
  var bw = (W - L - R) / n;
  var sy = function (v) { return H - B - (v / max) * (H - T - B); };
  var h = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img">';
  ticks.forEach(function (tk) {
    h += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + sy(tk).toFixed(1) + '" y2="' + sy(tk).toFixed(1) + '" stroke="#e6ebef"/>';
    h += '<text x="' + (L - 8) + '" y="' + (sy(tk) + 4).toFixed(1) + '" font-size="11" fill="#5c6b78" text-anchor="end">' + fmtTick(tk) + (share ? "%" : "") + "</text>";
  });
  years.forEach(function (y, i) {
    var acc = 0, x = L + i * bw;
    cfg.cols.forEach(function (c) {
      var v = c.vals[i];
      if (v === null || v === undefined || v <= 0) return;
      var base = acc; acc += v;
      var yTop = sy(acc), yBot = sy(base);
      h += '<rect x="' + (x + bw * 0.12).toFixed(1) + '" y="' + yTop.toFixed(1) + '" width="' + (bw * 0.76).toFixed(1) +
        '" height="' + Math.max(0.6, yBot - yTop).toFixed(1) + '" fill="' + (c.color || colorOf(c.src)) + '"><title>' +
        esc(areaName(cfg.area) + " " + y + " · " + srcName(c.src) + ": " + fmtAuto(v) + " " + unit(c.src, cfg.metric || "g")) + "</title></rect>";
    });
    var step = Math.max(1, Math.ceil(n / 14));
    if (i % step === 0 || i === n - 1)
      h += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - B + 16) + '" font-size="10.5" fill="#5c6b78" text-anchor="middle">' + y + "</text>";
  });
  h += "</svg>";
  return h;
}

/* Horizontal bars. cfg.items = [{label, value, color, key, sub}] */
function svgBarsH(cfg) {
  var items = cfg.items.slice();
  if (cfg.sort !== false) items.sort(function (a, b) { return b.value - a.value; });
  var rowH = cfg.rowH || 30, L = cfg.L || 150, R = 64, T = 8, B = 24;
  var W = cfg.width || 900, H = T + B + items.length * rowH;
  var max = Math.max.apply(null, items.map(function (i) { return Math.abs(i.value) || 0; }).concat([1]));
  var bw = W - L - R;
  var h = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img">';
  items.forEach(function (it, i) {
    var y = T + i * rowH;
    var w = Math.max(1.5, Math.abs(it.value) / max * bw);
    var col = it.color || SERIES_COLORS[i % SERIES_COLORS.length];
    h += '<text x="' + (L - 8) + '" y="' + (y + rowH / 2 + 4) + '" font-size="12" fill="' + (it.hi ? "#12212b" : "#3c4a55") +
      '" text-anchor="end"' + (it.hi ? ' font-weight="700"' : "") + ">" + esc(it.label) + "</text>";
    h += '<rect x="' + L + '" y="' + (y + 6) + '" width="' + w.toFixed(1) + '" height="' + (rowH - 14) + '" rx="2" fill="' + col +
      '"' + (it.hi ? "" : ' opacity="0.85"') + '><title>' + esc(it.label + ": " + fmtAuto(it.value) + " " + (cfg.unit || "")) + "</title></rect>";
    h += '<text x="' + (L + w + 6).toFixed(1) + '" y="' + (y + rowH / 2 + 4) + '" font-size="11.5" fill="#3c4a55">' +
      (cfg.fmt ? cfg.fmt(it.value) : fmtAuto(it.value)) + "</text>";
  });
  h += "</svg>";
  return h;
}

function legend(cols) {
  return '<div class="legend">' + cols.map(function (c) {
    return '<span><i style="background:' + (c.color || colorOf(c.src)) + '"></i>' + esc(c.name || srcName(c.src)) + "</span>";
  }).join("") + "</div>";
}
