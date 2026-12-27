/* =========================================================================
   Core: snapshot access, language, number formatting, small maths, export.
   Everything on screen is computed from the embedded snapshot (S) at run time.
   ========================================================================= */
var S = JSON.parse(document.getElementById("ember-data").textContent);
var META = S.meta, YEARS = META.years, YI = {}, AREAS = S.areas, ABY = {}, SRCS = S.sources, SBY = {};
YEARS.forEach(function (y, i) { YI[y] = i; });
AREAS.forEach(function (a) { ABY[a.id] = a; });
SRCS.forEach(function (s) { SBY[s.id] = s; });

var EGY = "EGY";
var MAXCOV = 0;
Object.keys(META.coverage).forEach(function (y) { if (META.coverage[y] > MAXCOV) MAXCOV = META.coverage[y]; });
/* Latest year whose country coverage is at least 90% of the best-covered year.
   Later years are shown, but always labelled as partial coverage. */
var LATEST = (function () {
  var y = YEARS[0];
  YEARS.forEach(function (yr) { if (META.coverage[yr] >= 0.9 * MAXCOV) y = yr; });
  return y;
})();
var PARTIAL = YEARS.filter(function (y) { return y > LATEST; });
var FIRST = YEARS[0];

var state = {
  lang: "ar",
  tab: "dash",
  series: { src: "total", areas: [EGY, "MAR", "TUR", "ZAF"], metric: "g", log: false },
  cmp: { src: "clean", metric: "s", year: LATEST },
  sim: { area: EGY, base: LATEST, target: 2030, growth: 2.0, clean: 30, gas: 88, oil: 12, coal: 0,
         revEmis: 100, revDemand: 400 },
  anaV: {}
};

/* ---------- language ---------- */
function isAr() { return state.lang === "ar"; }
function t(ar, en) { return isAr() ? ar : en; }
function areaName(id) {
  var a = ABY[id];
  if (!a) return id;
  if (isAr() && AR_NAMES[id]) return AR_NAMES[id];
  return a.en;
}
function srcName(id) { var s = SBY[id]; return s ? t(s.ar, s.en) : id; }
function isRegion(id) { var a = ABY[id]; return a && a.type === "region"; }

/* ---------- snapshot access ---------- */
function arr(src, area, m) {
  var d = S.data[area];
  if (!d) return null;
  var s = d[src];
  if (!s) return null;
  return s[m] || null;
}
function val(src, area, year, m) {
  var a = arr(src, area, m || "g");
  if (!a) return null;
  var v = a[YI[year]];
  return (v === undefined || v === null) ? null : v;
}
function cov(src, area) {
  var a = arr(src, area, "g");
  var out = { first: null, last: null, n: 0, missing: [] };
  if (!a) return out;
  YEARS.forEach(function (y, i) {
    if (a[i] === null || a[i] === undefined) out.missing.push(y);
    else { if (out.first === null) out.first = y; out.last = y; out.n++; }
  });
  return out;
}
function lastY(src, area) { return cov(src, area).last; }
function firstY(src, area) { return cov(src, area).first; }
function latestOf(src, area, m) {
  var y = lastY(src, area);
  if (y === null) return null;
  return { y: y, v: val(src, area, y, m || "g") };
}
/* every source that carries a generation figure for this area */
function mixOf(area, year) {
  var out = [];
  ["coal", "gas", "oil", "nuclear", "hydro", "bio", "solar", "wind", "otherren"].forEach(function (s) {
    var v = val(s, area, year, "g");
    if (v !== null && v > 0) out.push({ src: s, v: v });
  });
  out.sort(function (a, b) { return b.v - a.v; });
  return out;
}
function countries() {
  return AREAS.filter(function (a) { return a.type === "country"; });
}

/* ---------- numbers ---------- */
function fmt(v, dec) {
  if (v === null || v === undefined || isNaN(v)) return "—";
  var d = dec === undefined ? 2 : dec;
  return v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}
function fmtAuto(v) {
  if (v === null || v === undefined || isNaN(v)) return "—";
  var a = Math.abs(v);
  if (a >= 1000) return fmt(v, 0);
  if (a >= 100) return fmt(v, 1);
  if (a >= 1) return fmt(v, 2);
  if (a >= 0.01) return fmt(v, 3);
  return fmt(v, 4);
}
function pct(v, dec) { return fmt(v, dec === undefined ? 1 : dec) + "%"; }
function pp(v, dec) { return fmt(v, dec === undefined ? 1 : dec) + " " + t("نقطة مئوية", "pp"); }
function fmtTick(v) {
  var a = Math.abs(v);
  if (a >= 1000) return (v / 1000).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "k";
  if (a >= 10) return String(Math.round(v));
  if (a >= 1) return String(Math.round(v * 10) / 10);
  return String(Math.round(v * 100) / 100);
}
function unit(src, m) {
  m = m || "g";
  if (m === "g") return t("تيراواط ساعة", "TWh");
  if (m === "s") return "%";
  if (m === "c") return t("جيجاواط", "GW");
  if (m === "e") return t("مليون طن CO₂e", "MtCO₂e");
  if (m === "i") return t("جم CO₂e/كيلوواط ساعة", "gCO₂e/kWh");
  return "";
}
function decFor(m) { return m === "s" ? 1 : m === "c" ? 2 : m === "i" ? 0 : m === "e" ? 1 : 1; }
function fmtM(v, m) {
  if (v === null || v === undefined) return "—";
  if (m === "s") return fmt(v, 1);
  if (m === "i") return fmt(v, 0);
  if (m === "c") return fmt(v, 2);
  var a = Math.abs(v);
  if (a < 0.1) return fmt(v, 3);
  if (a < 1) return fmt(v, 2);
  return fmt(v, 1);
}

/* ---------- maths ---------- */
function chg(src, area, y0, y1, m) {
  m = m || "g";
  var a = y0 === null || y0 === undefined ? firstY(src, area) : y0;
  var b = y1 === null || y1 === undefined ? lastY(src, area) : y1;
  if (a === null || b === null) return { ok: false };
  var va = val(src, area, a, m), vb = val(src, area, b, m);
  if (va === null || vb === null) return { ok: false };
  var n = b - a;
  return {
    ok: true, y0: a, y1: b, a: va, b: vb, d: vb - va, n: n,
    rel: va !== 0 ? (vb / va - 1) * 100 : null,
    cagr: (va > 0 && vb > 0 && n > 0) ? (Math.pow(vb / va, 1 / n) - 1) * 100 : null
  };
}
function cagrOf(a, b, n) { return (a > 0 && b > 0 && n > 0) ? (Math.pow(b / a, 1 / n) - 1) * 100 : null; }
function dbl(g) { return (g && g > 0) ? Math.log(2) / Math.log(1 + g / 100) : null; }
function rankAt(src, y, m) {
  var out = [];
  countries().forEach(function (a) {
    var v = val(src, a.id, y, m || "g");
    if (v !== null) out.push({ id: a.id, v: v });
  });
  out.sort(function (x, z) { return z.v - x.v; });
  return out;
}
function rankOf(src, id, y, m) {
  var r = rankAt(src, y, m), k = 0;
  r.forEach(function (o, i) { if (o.id === id) k = i + 1; });
  return k ? { rank: k, of: r.length } : null;
}
function ranks(arr) {
  var idx = arr.map(function (v, i) { return [v, i]; }).sort(function (a, b) { return a[0] - b[0]; });
  var r = new Array(arr.length);
  idx.forEach(function (p, i) { r[p[1]] = i + 1; });
  return r;
}
function spearman(pairs) {
  if (pairs.length < 3) return null;
  var ra = ranks(pairs.map(function (p) { return p[0]; })), rb = ranks(pairs.map(function (p) { return p[1]; }));
  var n = pairs.length, d2 = 0;
  for (var i = 0; i < n; i++) d2 += Math.pow(ra[i] - rb[i], 2);
  return 1 - (6 * d2) / (n * (n * n - 1));
}
function strength(rho) {
  var a = Math.abs(rho);
  if (a >= 0.8) return t("قوية", "strong");
  if (a >= 0.5) return t("متوسطة", "moderate");
  if (a >= 0.3) return t("ضعيفة", "weak");
  return t("تكاد لا تظهر", "barely there");
}

/* ---------- provenance ---------- */
function prov(srcs, area, years) {
  var bits = [];
  var list = [].concat(srcs || []).map(function (s) { return "<code>" + s + "</code>"; });
  if (list.length) bits.push(t("المؤشر", "Indicator") + ": " + list.join(", "));
  if (area) bits.push(t("المنطقة", "Area") + ": " + areaName(area));
  if (years) bits.push(t("السنة", "Year") + ": " + [].concat(years).join(", "));
  bits.push(t("الناشر", "Publisher") + ": " + t(META.publisher_ar, META.publisher_en));
  bits.push(t("لقطة", "Snapshot") + ": " + META.retrieved_utc.slice(0, 10));
  return bits.join(" · ");
}

/* ---------- explanation block ---------- */
function explain(what, ana, why, provHtml) {
  var h = '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + "</summary><div class=\"ex-body\">";
  h += '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(what[0], what[1]) + "</p>";
  h += '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(ana[0], ana[1]) + "</p>";
  h += '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + '</span><span class="ex-prov">' + provHtml + "</span></p>";
  h += '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(why[0], why[1]) + "</p>";
  h += "</div></details>";
  return h;
}

/* ---------- dom + export ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
function opts(list, sel, labelFn) {
  return list.map(function (k) {
    return '<option value="' + esc(k) + '"' + (String(k) === String(sel) ? " selected" : "") + ">" + esc(labelFn(k)) + "</option>";
  }).join("");
}
function dlCsv(name, rows) {
  var body = rows.map(function (r) {
    return r.map(function (c) {
      var s = c === null || c === undefined ? "" : String(c);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(",");
  }).join("\r\n");
  var blob = new Blob(["\ufeff" + body], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
}
function missingCell() { return '<span class="muted">—</span>'; }
