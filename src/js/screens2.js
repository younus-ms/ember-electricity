/* =========================================================================
   Screens 2: comparison, simulation, sources and method, plus the shell.
   ========================================================================= */

var FOCUS = ["EGY", "MAR", "DZA", "TUN", "LBY", "SAU", "ARE", "JOR", "TUR", "ZAF", "DEU", "CHN"];
var AGG = ["RG:World", "RG:Africa", "RG:MENA", "RG:EU"];

function yearLabel(y) { return y > LATEST ? y + " (" + t("جزئية", "partial") + ")" : String(y); }

function viewCompare() {
  var st = state.cmp;
  var m = st.metric || "s";
  var h = "<h2>" + t("المقارنة", "Comparison") + "</h2>";
  h += '<p class="lede">' + t("نفس المؤشر في نفس السنة عبر دول وتجميعات. الأعمدة مرتبة من الأعلى إلى الأدنى، ومصر مميزة بلون غامق.",
    "The same indicator, the same year, across countries and aggregates. Bars run from highest to lowest, and Egypt is highlighted.") + "</p>";
  h += explain(
    ["المقارنة تضع رقم مصر بجانب أرقام دول أخرى في سنة واحدة، لتعرف الموقع لا الاتجاه.",
     "A comparison puts Egypt's figure next to other countries' in one year, to show position rather than direction."],
    ["مثل ترتيب الفصل في مادة واحدة: يقول أين أنت بين الآخرين، ولا يقول هل تحسنت عن العام الماضي.",
     "Like a class ranking in one subject: it says where you stand among others, not whether you improved on last year."],
    ["المؤشر والسنة تختارهما أنت. كل عمود قيمة منشورة من إمبر لتلك السنة، وما لم يُنشر لا يظهر في الرسم ويُذكر عدده.",
     "You choose the indicator and the year. Every bar is a published Ember value for that year; anything unpublished is left out of the chart and its count is stated."],
    prov([st.src], t("الدول المختارة", "selected areas"), st.year));
  h += '<div class="controls">';
  h += '<div class="fld"><label>' + t("المؤشر", "Indicator") + '</label><select id="cmpSrc" onchange="cmpChange()">' +
    opts(["clean", "windsolar", "renewables", "fossil", "gas", "coal", "nuclear", "hydro", "solar", "wind", "total", "demand"], st.src, srcName) + "</select></div>";
  h += '<div class="fld"><label>' + t("القياس", "Measure") + '</label><select id="cmpMetric" onchange="cmpChange()">' +
    opts(["s", "g", "c", "e", "i"], m, function (x) {
      return { s: t("حصة (%)", "Share (%)"), g: t("توليد (تيراواط ساعة)", "Generation (TWh)"), c: t("قدرة (جيجاواط)", "Capacity (GW)"),
        e: t("انبعاثات (مليون طن)", "Emissions (MtCO2e)"), i: t("كثافة (جم/كيلوواط ساعة)", "Intensity (gCO2e/kWh)") }[x];
    }) + "</select></div>";
  h += '<div class="fld"><label>' + t("السنة", "Year") + '</label><select id="cmpYear" onchange="cmpChange()">' +
    opts(YEARS.slice().reverse(), st.year, yearLabel) + "</select></div></div>";

  var ids = FOCUS.concat(AGG);
  var items = [];
  var missing = [];
  ids.forEach(function (id) {
    var v = val(st.src, id, st.year, m);
    if (v === null) missing.push(areaName(id));
    else items.push({ label: areaName(id), value: v, hi: id === EGY, color: id === EGY ? "#0d6b62" : (isRegion(id) ? "#a9551a" : "#7d8b96") });
  });
  h += '<section class="card"><h3>' + srcName(st.src) + " · " + yearLabel(st.year) + " · " + unit(st.src, m) + "</h3>";
  h += svgBarsH({ items: items, fmt: function (v) { return fmtM(v, m); }, unit: unit(st.src, m), L: 170, rowH: 28 });
  h += '<div class="cap">' + t("الأعمدة البرتقالية تجميعات إمبر (العالم، أفريقيا، الشرق الأوسط وشمال أفريقيا، الاتحاد الأوروبي)، وليست دولاً.",
    "Orange bars are Ember aggregates (World, Africa, MENA, EU), not countries.") +
    (missing.length ? " " + t("بلا رقم منشور: " + missing.join("، ") + ".", "No published figure: " + missing.join(", ") + ".") : "") + "</div>";
  h += explain(
    ["الحصة تقول نسبة المصدر من توليد الدولة. التوليد يقول الكمية. القدرة تقول ما يمكن تركيبه، لا ما يُنتج فعلاً.",
     "A share says what portion of a country's generation a source supplied. Generation says the quantity. Capacity says what could be installed, not what was actually produced."],
    ["مثل مقارنة سيارات: سعة المحرك شيء، والسرعة الفعلية شيء آخر، واستهلاك البنزين شيء ثالث.",
     "Like comparing cars: engine size is one thing, actual speed another, fuel used a third."],
    ["كل عمود قيمة منشورة لسنة " + st.year + " من ملف إمبر. لا حساب ولا تقدير في هذا الرسم.",
     "Every bar is a published value for " + st.year + " from Ember's file. No calculation and no estimate in this chart."],
    prov([st.src], t("الدول والتجميعات", "countries and aggregates"), st.year));
  h += "</section>";

  var all = [];
  countries().forEach(function (a) {
    var v = val(st.src, a.id, st.year, m);
    if (v !== null) all.push({ id: a.id, v: v });
  });
  all.sort(function (x, z) { return z.v - x.v; });
  var rank = 0;
  all.forEach(function (o, i) { if (o.id === EGY) rank = i + 1; });
  var trs = all.map(function (o, i) {
    return "<tr" + (o.id === EGY ? ' class="hi"' : "") + '><td class="num">' + (i + 1) + "</td><td>" + esc(areaName(o.id)) +
      '</td><td class="num" data-k="' + o.id + "." + st.src + "." + m + "." + st.year + '" data-v="' + o.v + '">' + fmtM(o.v, m) + "</td></tr>";
  }).join("");
  h += '<section class="card"><h3>' + t("ترتيب كل الدول التي لها رقم", "Every country with a figure, ranked") + "</h3>";
  h += '<p class="tiny muted">' + t("عدد الدول التي لها رقم منشور في هذه السنة: " + all.length + ". ترتيب مصر: " + (rank || "—") + ".",
    "Countries with a published figure this year: " + all.length + ". Egypt's rank: " + (rank || "—") + ".") + "</p>";
  h += '<div class="scroll" style="max-height:420px"><table><thead><tr><th>#</th><th>' + t("الدولة", "Country") + "</th><th>" + unit(st.src, m) + "</th></tr></thead><tbody>" + trs + "</tbody></table></div>";
  h += '<div class="cap">' + t("الترتيب لا يقول إن الفرق كبير أو صغير. دول صغيرة قد تتصدر حصة مصدر واحد بسبب حجم شبكتها.",
    "A rank does not say whether the gap is big or small. Small countries can top a share ranking because of the size of their grid.") + "</div>";
  h += '<div class="row-btns"><button class="dl" onclick="exportCompare()">' + t("تصدير CSV", "Export CSV") + "</button></div>";
  h += "</section>";
  return h;
}

function cmpChange() {
  state.cmp.src = el("cmpSrc").value;
  state.cmp.metric = el("cmpMetric").value;
  state.cmp.year = +el("cmpYear").value;
  render();
}
function exportCompare() {
  var st = state.cmp, m = st.metric || "s";
  var rows = [[t("الدولة", "Area"), t("النوع", "Type"), t("المؤشر", "Indicator"), t("السنة", "Year"), t("القياس", "Measure"), t("القيمة", "Value")]];
  AREAS.forEach(function (a) {
    var v = val(st.src, a.id, st.year, m);
    if (v !== null) rows.push([areaName(a.id), a.type, srcName(st.src), st.year, unit(st.src, m), v]);
  });
  dlCsv("ember-compare-" + st.src + "-" + m + "-" + st.year + ".csv", rows);
}

/* ------------------------------ simulation ------------------------------ */
function simCalc(o) {
  var base = o.base, tgt = o.target;
  var dem0 = val("demand", o.area, base, "g");
  var gen0 = val("total", o.area, base, "g");
  var em0 = val("total", o.area, base, "e");
  var it0 = val("total", o.area, base, "i");
  var gasI = val("gas", o.area, base, "i"), oilI = val("oil", o.area, base, "i"), coalI = val("coal", o.area, base, "i");
  if (dem0 === null || gen0 === null) return { ok: false };
  var n = tgt - base;
  var rows = [], dem = dem0;
  var fs = o.gas + o.oil + o.coal;
  var gs = fs > 0 ? o.gas / fs : 0, os = fs > 0 ? o.oil / fs : 0, cs = fs > 0 ? o.coal / fs : 0;
  var clean0 = val("clean", o.area, base, "s");
  for (var y = base; y <= tgt; y++) {
    if (y > base) dem = dem * (1 + o.growth / 100);
    var k = n > 0 ? (y - base) / n : 0;
    var cs2 = clean0 === null ? o.clean : clean0 + (o.clean - clean0) * k;
    var clean = dem * cs2 / 100, fossil = dem - clean;
    var gasT = fossil * gs, oilT = fossil * os, coalT = fossil * cs;
    var em = (gasT * (gasI || 0) + oilT * (oilI || 0) + coalT * (coalI || 0)) / 1000;
    rows.push({ year: y, demand: dem, clean: clean, fossil: fossil, cleanShare: cs2, emis: em, intensity: dem > 0 ? em * 1000 / dem : null,
      gas: gasT, oil: oilT, coal: coalT });
  }
  var last = rows[rows.length - 1];
  /* Reverse calculation: from a target back to what the same model would need.
     Base figures are measured; everything derived here is a projection. */
  var fsW = fs > 0 ? fs : 1;
  var avgI = (o.gas * (gasI || 0) + o.oil * (oilI || 0) + o.coal * (coalI || 0)) / fsW;
  var cleanBase = val("clean", o.area, base, "g");
  var revFossil = (avgI > 0 && o.revEmis > 0) ? o.revEmis * 1000 / avgI : null;
  var revClean = revFossil !== null ? last.demand - revFossil : null;
  var revShare = (revClean !== null && last.demand > 0) ? revClean / last.demand * 100 : null;
  var revAdd = (revClean !== null && cleanBase !== null && n > 0) ? (revClean - cleanBase) / n : null;
  var revDemandCagr = needCagr(dem0, o.revDemand, n);
  var revDemandYear = yearsTo(dem0, o.revDemand, o.growth);
  return { ok: true, rows: rows, dem0: dem0, gen0: gen0, em0: em0, it0: it0, last: last, gasI: gasI, oilI: oilI, coalI: coalI,
    clean0: clean0, avgI: avgI, cleanBase: cleanBase, revFossil: revFossil, revClean: revClean, revShare: revShare,
    revAdd: revAdd, revDemandCagr: revDemandCagr, revDemandYear: revDemandYear };
}

function viewSim() {
  var o = state.sim;
  var h = "<h2>" + t("المحاكاة: إلى الأمام وإلى الخلف", "Simulation: forward and reverse") + "</h2>";
  h += '<p class="lede">' + t("حساب حسابي بحت: طلب يكبر بمعدل تختاره، ونسبة نظيفة في سنة الهدف تختارها، ووقود أحفوري مقسوم بين الغاز والوقود السائل والفحم. ثم حساب عكسي: من سقف انبعاثات أو طلب مستهدف إلى ما يتطلبه. كل ناتج هنا موسوم «تقدير»، وكل نقطة بداية موسومة «مقاس».",
    "Pure arithmetic: demand growing at a rate you choose, a clean share in the target year you choose, and fossil fuel split between gas, oil and coal. Then the reverse: from an emissions ceiling or a demand target back to what it takes. Every output here is marked a projection, and every starting point is marked measured.") + "</p>";
  h += explain(
    ["المحاكاة تجيب سؤال «لو»: لو نما الطلب بهذا المعدل، ووصلت الحصة النظيفة إلى هذا الرقم، كم تصبح الانبعاثات؟",
     "The simulation answers a “what if”: if demand grew at this rate and the clean share reached this level, what would emissions be?"],
    ["مثل حساب رصيد حساب التوفير بعد عشر سنين بمعدل إيداع تختاره: الحساب صحيح، والنتيجة تتغير بتغيّر افتراضك، وليست وعداً من البنك.",
     "Like projecting a savings balance ten years out at a deposit rate you choose: the arithmetic is right, the result moves with your assumption, and it is not the bank's promise."],
    ["نقطة البداية رقم مقاس من إمبر في سنة " + o.base + " (الطلب، والحصة النظيفة، وكثافة كل وقود). الافتراضات كلها مكتوبة تحت النتائج، وأي رقم في جدول الإسقاط هو حساب من هذه الافتراضات.",
     "The starting point is a measured Ember figure for " + o.base + " (demand, clean share, and each fuel's intensity). Every assumption is printed under the results, and every figure in the projection table is computed from them."],
    prov(["Demand", "Clean share", "Emissions intensity by fuel"], o.area, o.base));
  var sim = simCalc(o);
  if (!sim.ok) {
    return h + '<div class="note">' + t("لا توجد بيانات كافية لهذه المنطقة في سنة الأساس.", "Not enough data for this area in the base year.") + "</div>";
  }
  h += '<div class="controls">';
  h += '<div class="fld"><label>' + t("المنطقة", "Area") + '</label><select id="simArea" onchange="simChange()">' +
    opts(countries().map(function (a) { return a.id; }), o.area, areaName) + "</select></div>";
  h += '<div class="fld"><label>' + t("سنة الأساس", "Base year") + '</label><select id="simBase" onchange="simChange()">' +
    opts(YEARS.filter(function (y) { return y <= LATEST && y >= 2000; }), o.base, yearLabel) + "</select></div>";
  h += '<div class="fld"><label>' + t("سنة الهدف", "Target year") + '</label><select id="simTarget" onchange="simChange()">' +
    opts([2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035, 2040, 2045, 2050], o.target, String) + "</select></div>";
  h += '<div class="fld"><label>' + t("نمو الطلب % سنوياً", "Demand growth % a year") + '</label><input type="number" id="simGrowth" step="0.1" min="-5" max="15" value="' + o.growth + '" onchange="simChange()"></div>';
  h += '<div class="fld"><label>' + t("الحصة النظيفة في سنة الهدف %", "Clean share in the target year %") + '</label><input type="number" id="simClean" step="1" min="0" max="100" value="' + o.clean + '" onchange="simChange()"></div>';
  h += '<div class="fld"><label>' + t("تقسيم الوقود الأحفوري: غاز %", "Fossil split: gas %") + '</label><input type="number" id="simGas" step="1" min="0" max="100" value="' + o.gas + '" onchange="simChange()"></div>';
  h += '<div class="fld"><label>' + t("سائل %", "oil %") + '</label><input type="number" id="simOil" step="1" min="0" max="100" value="' + o.oil + '" onchange="simChange()"></div>';
  h += '<div class="fld"><label>' + t("فحم %", "coal %") + '</label><input type="number" id="simCoal" step="1" min="0" max="100" value="' + o.coal + '" onchange="simChange()"></div>';
  h += '<div class="fld"><label>' + t("سقف الانبعاثات في سنة الهدف (مليون طن)", "Emissions ceiling in the target year (MtCO₂e)") + '</label><input type="number" id="simRevEmis" step="5" min="1" max="1000" value="' + o.revEmis + '" onchange="simChange()"></div>';
  h += '<div class="fld"><label>' + t("طلب مستهدف (تيراواط ساعة)", "Demand target (TWh)") + '</label><input type="number" id="simRevDemand" step="10" min="1" max="20000" value="' + o.revDemand + '" onchange="simChange()"></div>';
  h += '<button class="dl ghost" onclick="simPreset()">' + t("إعادة الضبط من بيانات سنة الأساس", "Reset from the base year") + "</button></div>";

  var L = sim.last;
  h += '<div class="grid g4">';
  h += kpiCard({ label: t("الطلب في " + L.year, "Demand in " + L.year), v: L.demand, unit: unit("demand", "g"), note: '<span class="badge proj">' + t("تقدير", "projection") + "</span>",
    prov: t("من طلب " + o.base + " بمعدل " + fmt(o.growth, 1) + "% سنوياً", "from " + o.base + " demand at " + fmt(o.growth, 1) + "% a year") });
  h += kpiCard({ label: t("التوليد النظيف في " + L.year, "Clean generation in " + L.year), v: L.clean, unit: "TWh", note: '<span class="badge proj">' + t("تقدير", "projection") + "</span>",
    prov: t("حصة نظيفة " + fmt(L.cleanShare, 1) + "%", "clean share " + fmt(L.cleanShare, 1) + "%") });
  h += kpiCard({ label: t("التوليد الأحفوري في " + L.year, "Fossil generation in " + L.year), v: L.fossil, unit: "TWh", note: '<span class="badge proj">' + t("تقدير", "projection") + "</span>",
    prov: t("الباقي بعد النظيف", "the remainder after clean") });
  h += kpiCard({ label: t("انبعاثات قطاع الكهرباء في " + L.year, "Power emissions in " + L.year), v: L.emis, unit: "MtCO₂e", note: '<span class="badge proj">' + t("تقدير", "projection") + "</span>",
    prov: t("من كثافة كل وقود في " + o.base, "from each fuel's intensity in " + o.base) });
  h += kpiCard({ label: t("الكثافة في " + L.year, "Intensity in " + L.year), v: L.intensity, unit: "gCO₂e/kWh", note: '<span class="badge proj">' + t("تقدير", "projection") + "</span>",
    prov: t("الانبعاثات ÷ الطلب", "emissions ÷ demand") });
  h += kpiCard({ label: t("التغير في الانبعاثات عن " + o.base, "Emissions change against " + o.base), v: L.emis - sim.em0, unit: "MtCO₂e",
    note: sim.em0 === null ? "" : t("من " + fmt(sim.em0, 1) + " إلى " + fmt(L.emis, 1), "from " + fmt(sim.em0, 1) + " to " + fmt(L.emis, 1)),
    prov: t("تقدير مقابل رقم مقاس", "projection against a measured figure") });
  h += "</div>";

  var hist = YEARS.filter(function (y) { return y <= o.base; });
  var histPts = hist.map(function (y) { return [y, val("total", o.area, y, "g")]; });
  var projPts = sim.rows.map(function (r) { return [r.year, r.demand]; });
  h += '<section class="card"><h3>' + t("التوليد: مقاس ثم مقدَّر", "Generation: measured, then projected") + "</h3>";
  h += legend([{ name: t("مقاس (إجمالي التوليد)", "measured (total generation)"), color: "#12212b" },
    { name: t("تقدير (الطلب في المحاكاة)", "projection (simulated demand)"), color: "#a9551a" }]);
  h += svgLine({ series: [
      { color: "#12212b", pts: histPts },
      { color: "#a9551a", dash: true, pts: [[o.base, val("total", o.area, o.base, "g")]].concat(projPts.slice(1)) }
    ], x0: FIRST, x1: o.target, yLabel: t("تيراواط ساعة", "TWh"), markYear: o.base, height: 300 });
  h += '<div class="cap">' + t("الخط المتصل بيانات مقاسة. الخط المتقطع حساب من الافتراضات المكتوبة، ويبدأ من سنة الأساس " + o.base + ".",
    "The solid line is measured data. The dashed line is computed from the assumptions printed here, starting at the base year " + o.base + ".") + "</div>";
  h += "</section>";

  var f = t("الطلب(س) = الطلب(" + o.base + ") × (1 + " + fmt(o.growth / 100, 4) + ")^(س − " + o.base + ")\n" +
    "النظيف(س) = الطلب(س) × الحصة النظيفة(س) ÷ 100\n" +
    "الأحفوري(س) = الطلب(س) − النظيف(س)\n" +
    "الانبعاثات(س) = [غاز(س) × " + fmt(sim.gasI || 0, 1) + " + سائل(س) × " + fmt(sim.oilI || 0, 1) + " + فحم(س) × " + fmt(sim.coalI || 0, 1) + "] ÷ 1000",
    "Demand(t) = Demand(" + o.base + ") × (1 + " + fmt(o.growth / 100, 4) + ")^(t − " + o.base + ")\n" +
    "Clean(t) = Demand(t) × cleanShare(t) ÷ 100\n" +
    "Fossil(t) = Demand(t) − Clean(t)\n" +
    "Emissions(t) = [gas(t) × " + fmt(sim.gasI || 0, 1) + " + oil(t) × " + fmt(sim.oilI || 0, 1) + " + coal(t) × " + fmt(sim.coalI || 0, 1) + "] ÷ 1000");
  h += '<section class="card"><h3>' + t("المعادلة والافتراضات", "The formula and the assumptions") + "</h3>";
  h += '<div class="formula">' + esc(bidiLines(f)) + "</div>";
  h += '<ul class="assump">';
  h += '<li><span class="k">' + t("الحصة النظيفة تتغير خطياً", "Clean share moves in a straight line") + '</span><span class="val">' + fmt(sim.clean0 === null ? o.clean : sim.clean0, 1) + "% → " + fmt(o.clean, 1) + "%</span></li>";
  h += '<li><span class="k">' + t("كثافة كل وقود مثبتة على سنة الأساس", "Each fuel intensity held at the base year") + '</span><span class="val">' + o.base + "</span></li>";
  h += '<li><span class="k">' + t("تقسيم الوقود الأحفوري مثبت", "Fossil split held fixed") + '</span><span class="val">' + fmt(o.gas, 0) + "/" + fmt(o.oil, 0) + "/" + fmt(o.coal, 0) + "</span></li>";
  h += '<li><span class="k">' + t("الطلب = التوليد (بدون صافي واردات)", "Demand = generation (net imports ignored)") + '</span><span class="val">' + fmt(val("imports", o.area, o.base, "g") || 0, 2) + " TWh " + t("في سنة الأساس", "in the base year") + "</span></li>";
  h += "</ul>";
  h += '<div class="note proj">' + t("هذه ليست توقعات إمبر ولا توقعات أحد. هي حساب من افتراضاتك: لو تغيّر افتراض واحد تغيّرت النتيجة. لا تعرف المحاكاة أزمات ولا سياسات ولا موجات حرارة ولا أسعار وقود.",
    "These are not Ember's projections, nor anyone's. They are arithmetic on your assumptions: change one and the result changes. The simulation knows nothing of crises, policy, heatwaves or fuel prices.") + "</div>";
  h += "</section>";

  /* ---------- reverse calculation: from a target back to what it needs ---------- */
  h += '<section class="card" id="sim-rev"><h3>' + t("الحساب العكسي: من الهدف إلى ما يتطلبه", "Reverse calculation: from the target back to what it takes") + "</h3>";
  h += '<p class="tiny muted">' + t("نفس النموذج مقروءاً من الطرف الآخر: تختار سقف انبعاثات في سنة الهدف فيحسب البرنامج الحصة النظيفة التي يفرضها، أو تختار طلباً مستهدفاً فيحسب المعدل الذي يوصله. نقاط البداية مقاسة من سنة الأساس، وكل ما بعدها حساب.",
    "The same model read from the other end: pick an emissions ceiling in the target year and the app computes the clean share it forces, or pick a demand target and it computes the growth that reaches it. The starting points are measured at the base year; everything after them is arithmetic.") + "</p>";
  h += figsHtml([
    F(t("سقف الانبعاثات " + o.target, "Emissions ceiling " + o.target), o.revEmis, "MtCO₂e", "", t("مدخلاتك", "your input")),
    F(t("كثافة الوقود الأحفوري " + o.base, "Fossil intensity " + o.base), sim.avgI, "gCO₂e/kWh", "", t("مقاسة", "measured")),
    F(t("الأحفوري المسموح " + o.target, "Fossil allowed " + o.target), sim.revFossil, "TWh", "", t("تقدير", "projection")),
    F(t("النظيف المطلوب " + o.target, "Clean needed " + o.target), sim.revClean, "TWh", "", t("تقدير", "projection")),
    F(t("الحصة النظيفة المطلوبة", "Required clean share"), sim.revShare, "%", "", t("تقدير", "projection")),
    F(t("الحصة النظيفة " + o.base, "Clean share " + o.base), sim.clean0, "%", "", t("مقاسة", "measured")),
    F(t("الفارق عن سنة الأساس", "Gap to the base year"), (sim.revShare === null || sim.clean0 === null) ? null : sim.revShare - sim.clean0, "pp"),
    F(t("إضافة النظيف المطلوبة سنوياً", "Clean addition needed a year"), sim.revAdd, "TWh", "", t("تقدير", "projection")),
    F(t("الطلب المستهدف", "Demand target"), o.revDemand, "TWh", "", t("مدخلاتك", "your input")),
    F(t("المعدل المطلوب لبلوغه", "Growth needed to reach it"), sim.revDemandCagr, "%", "", t("حساب عكسي", "reverse calculation")),
    F(t("سنة بلوغه بالمعدل الحالي", "Year it is reached at the current rate"), sim.revDemandYear === null ? null : Math.round(o.base + sim.revDemandYear), "", "", t("تقدير", "projection"))
  ]);
  var rf = t("الأحفوري المسموح = السقف × 1000 ÷ الكثافة = " + fmt(o.revEmis, 0) + " × 1000 ÷ " + fmt(sim.avgI, 1) + " = " + fmt(sim.revFossil, 1) + " تيراواط ساعة\n" +
      "النظيف المطلوب = الطلب(" + o.target + ") − الأحفوري المسموح = " + fmt(sim.last.demand, 1) + " − " + fmt(sim.revFossil, 1) + " = " + fmt(sim.revClean, 1) + "\n" +
      "الحصة المطلوبة = النظيف المطلوب ÷ الطلب × 100 = " + fmt(sim.revShare, 1) + "%\n" +
      "الإضافة السنوية = (النظيف المطلوب − النظيف(" + o.base + ")) ÷ " + (o.target - o.base) + " = " + fmt(sim.revAdd, 2) + " تيراواط ساعة\n" +
      "المعدل المطلوب للطلب المستهدف = (" + fmt(o.revDemand, 0) + " ÷ " + fmt(sim.dem0, 1) + ")^(1 ÷ " + (o.target - o.base) + ") − 1 = " + pct(sim.revDemandCagr, 2),
    "Fossil allowed = ceiling × 1000 ÷ intensity = " + fmt(o.revEmis, 0) + " × 1000 ÷ " + fmt(sim.avgI, 1) + " = " + fmt(sim.revFossil, 1) + " TWh\n" +
      "Clean needed = demand(" + o.target + ") − fossil allowed = " + fmt(sim.last.demand, 1) + " − " + fmt(sim.revFossil, 1) + " = " + fmt(sim.revClean, 1) + "\n" +
      "Required share = clean needed ÷ demand × 100 = " + fmt(sim.revShare, 1) + "%\n" +
      "Annual addition = (clean needed − clean(" + o.base + ")) ÷ " + (o.target - o.base) + " = " + fmt(sim.revAdd, 2) + " TWh\n" +
      "Growth needed for the demand target = (" + fmt(o.revDemand, 0) + " ÷ " + fmt(sim.dem0, 1) + ")^(1 ÷ " + (o.target - o.base) + ") − 1 = " + pct(sim.revDemandCagr, 2));
  h += '<div class="formula">' + esc(bidiLines(rf)) + "</div>";
  h += '<div class="cap">' + t("الحساب العكسي يستخدم الكثافة والتقسيم المثبتين أعلاه؛ تغيير التقسيم يغيّر السقف المطلوب. ولو كان الوقود الأحفوري صفراً في سنة الأساس لا يُحسب السقف ويظهر «—».",
    "The reverse calculation uses the intensity and split fixed above; changing the split changes the ceiling required. Where the base year has no fossil output the ceiling is not computed and shows “—”.") + "</div>";
  h += '<div class="note proj">' + t("هذا ليس هدفاً مقترحاً ولا نصيحة سياسة: هو الجواب الحسابي لسؤال «لو أردنا هذا السقف، ماذا يلزم؟». النموذج لا يعرف قيود الشبكة ولا التكلفة ولا توفر الأرض ولا السياسات.",
    "This is not a proposed target or policy advice: it is the arithmetic answer to “if this ceiling were wanted, what would it take?”. The model knows nothing of grid limits, cost, land availability or policy.") + "</div>";
  h += "</section>";

  var rows = sim.rows.map(function (r) {
    return '<tr><td class="num">' + r.year + '</td><td class="num">' + fmt(r.demand, 1) + '</td><td class="num">' + fmt(r.clean, 1) +
      '</td><td class="num">' + fmt(r.fossil, 1) + '</td><td class="num">' + fmt(r.cleanShare, 1) + '</td><td class="num">' + fmt(r.emis, 1) +
      '</td><td class="num">' + fmt(r.intensity, 0) + "</td></tr>";
  }).join("");
  h += '<section class="card"><h3>' + t("جدول الإسقاط سنة بسنة", "The projection year by year") + "</h3>";
  h += '<div class="scroll"><table><thead><tr><th>' + t("السنة", "Year") + "</th><th>" + t("الطلب (تيراواط ساعة)", "Demand (TWh)") + "</th><th>" + t("نظيف (تيراواط ساعة)", "Clean (TWh)") +
    "</th><th>" + t("أحفوري (تيراواط ساعة)", "Fossil (TWh)") + "</th><th>" + t("حصة نظيفة %", "Clean share %") + "</th><th>" + t("انبعاثات (مليون طن)", "Emissions (MtCO2e)") +
    "</th><th>" + t("كثافة (جم/كيلوواط ساعة)", "Intensity (gCO2e/kWh)") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
  h += '<div class="cap">' + t("كل صف في هذا الجدول تقدير محسوب، ما عدا صف سنة الأساس " + o.base + " الذي يبدأ من رقم مقاس.",
    "Every row in this table is a computed projection, except the base-year row " + o.base + ", which starts from a measured figure.") + "</div>";
  h += '<div class="row-btns"><button class="dl" onclick="exportSim()">' + t("تصدير CSV", "Export CSV") + "</button></div>";
  h += "</section>";
  return h;
}

function simChange() {
  var o = state.sim;
  o.area = el("simArea").value; o.base = +el("simBase").value; o.target = +el("simTarget").value;
  o.growth = +el("simGrowth").value; o.clean = +el("simClean").value;
  o.gas = +el("simGas").value; o.oil = +el("simOil").value; o.coal = +el("simCoal").value;
  if (el("simRevEmis")) o.revEmis = +el("simRevEmis").value;
  if (el("simRevDemand")) o.revDemand = +el("simRevDemand").value;
  if (o.target <= o.base) o.target = o.base + 1;
  render();
}
function simPreset() {
  var o = state.sim;
  o.gas = Math.round(val("gas", o.area, o.base, "s") || 0);
  o.oil = Math.round(val("oil", o.area, o.base, "s") || 0);
  o.coal = Math.max(0, 100 - o.gas - o.oil);
  o.clean = Math.round((val("clean", o.area, o.base, "s") || 0));
  render();
}
function exportSim() {
  var sim = simCalc(state.sim);
  if (!sim.ok) return;
  var rows = [[t("السنة", "Year"), t("الطلب (تيراواط ساعة)", "Demand (TWh)"), t("نظيف (تيراواط ساعة)", "Clean (TWh)"),
    t("أحفوري (تيراواط ساعة)", "Fossil (TWh)"), t("حصة نظيفة %", "Clean share %"), t("انبعاثات (مليون طن)", "Emissions (MtCO2e)"),
    t("كثافة (جم/كيلوواط ساعة)", "Intensity (gCO2e/kWh)"), t("غاز (تيراواط ساعة)", "Gas (TWh)"), t("سائل (تيراواط ساعة)", "Oil (TWh)"), t("فحم (تيراواط ساعة)", "Coal (TWh)")]];
  function r3(v) { return v === null || v === undefined ? v : Math.round(v * 1000) / 1000; }
  sim.rows.forEach(function (r) {
    rows.push([r.year, r3(r.demand), r3(r.clean), r3(r.fossil), r3(r.cleanShare), r3(r.emis), r3(r.intensity), r3(r.gas), r3(r.oil), r3(r.coal)]);
  });
  dlCsv("ember-simulation-" + state.sim.area + "-" + state.sim.target + ".csv", rows);
}

/* ------------------------------ sources ------------------------------ */
function viewSources() {
  var h = "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>";
  h += '<p class="lede">' + t("من أين جاءت البيانات، تحت أي ترخيص، ماذا تعني كل كلمة، وما الذي لا تقوله هذه البيانات.",
    "Where the data came from, under which licence, what each term means, and what this data does not say.") + "</p>";
  h += '<section class="card"><h3>' + t("المصدر", "The source") + "</h3>";
  h += '<table><tbody>';
  h += '<tr><td>' + t("الناشر", "Publisher") + "</td><td>" + t(META.publisher_ar, META.publisher_en) + "</td></tr>";
  h += '<tr><td>' + t("المجموعة", "Dataset") + "</td><td>" + t(META.title_ar, META.title_en) + "</td></tr>";
  h += '<tr><td>' + t("الترخيص", "Licence") + '</td><td>CC BY 4.0</td></tr>';
  h += '<tr><td>' + t("صفحة البيانات", "Dataset page") + '</td><td><a href="' + META.url + '" target="_blank" rel="noopener">' + META.url + "</a></td></tr>";
  h += '<tr><td>' + t("ملف CSV", "CSV file") + '</td><td><code>' + META.csv_url.split("/").pop() + "</code></td></tr>";
  h += '<tr><td>' + t("منهجية إمبر", "Ember methodology") + '</td><td><a href="' + META.method_url + '" target="_blank" rel="noopener">ember_electricity_data_methodology.pdf</a></td></tr>';
  h += '<tr><td>' + t("آخر تحديث عند إمبر", "Source last updated") + "</td><td>" + META.source_last_updated + "</td></tr>";
  h += '<tr><td>' + t("تاريخ السحب", "Retrieved") + "</td><td>" + META.retrieved_utc + "</td></tr>";
  h += '<tr><td>' + t("بصمة الملف", "File fingerprint (SHA-256)") + '</td><td><code class="tiny">' + META.csv_sha256.slice(0, 32) + "…</code></td></tr>";
  h += '<tr><td>' + t("السنوات", "Years") + '</td><td><span dir="ltr">' + FIRST + "–" + YEARS[YEARS.length - 1] + "</span></td></tr>";
  h += '<tr><td>' + t("المناطق", "Areas") + "</td><td>" + t(countries().length + " دولة و15 تجميعاً منشوراً من إمبر", countries().length + " countries and 15 Ember aggregates") + "</td></tr>";
  h += "</tbody></table>";
  h += explain(
    ["هذه الشاشة توثق المصدر: من نشره، تحت أي ترخيص، وأي ملف بالضبط، وبصمته، وتاريخ سحبه.",
     "This screen documents the source: who published it, under which licence, exactly which file, its fingerprint, and when it was retrieved."],
    ["مثل الملصق على عبوة دواء: الاسم والشركة وتاريخ الإنتاج. الملصق لا يجعل الدواء آمناً، لكنه يجعلك تعرف ما في يدك.",
     "Like the label on a medicine box: name, maker, production date. The label does not make the medicine safe, but it tells you what you are holding."],
    ["كل ما في هذه الشاشة من ملف إمبر نفسه أو من بيانات الملف: الترخيص مذكور على صفحة البيانات، والبصمة محسوبة من الملف الذي سُحبت منه اللقطة.",
     "Everything on this screen comes from Ember's own page or from the file itself: the licence is stated on the dataset page, and the fingerprint is computed from the file the snapshot was built from."],
    prov(["كل المؤشرات"], t("كل المناطق", "all areas"), FIRST + "–" + YEARS[YEARS.length - 1]));
  h += "</section>";

  h += '<section class="card"><h3>' + t("ما تعنيه كل كلمة", "What each term means") + "</h3><table><thead><tr><th>" + t("المصطلح", "Term") + "</th><th>" + t("المعنى", "Meaning") + "</th></tr></thead><tbody>";
  var defs = [
    ["total", t("إجمالي الكهرباء المولّدة، بما فيها ما يُصدَّر. إمبر تجمع التوليد الإجمالي حيث أمكن.", "Total electricity generated, including what is exported. Ember reports gross generation where possible.")],
    ["demand", t("التوليد زائد صافي الواردات. ليس الاستهلاك النهائي عند المستخدم.", "Generation plus net imports. Not final consumption at the meter.")],
    ["fossil", t("فحم + غاز + وقود سائل وأخرى أحفورية. تجميع منشور من إمبر.", "Coal + gas + oil and other fossil. A published Ember aggregate.")],
    ["clean", t("متجددة + نووي. تجميع منشور من إمبر.", "Renewables + nuclear. A published Ember aggregate.")],
    ["renewables", t("مائية + كتلة حيوية + شمسية + رياح + متجددة أخرى.", "Hydro + bioenergy + solar + wind + other renewables.")],
    ["windsolar", t("الرياح والشمسية معاً، تجميع منشور.", "Wind and solar together, a published aggregate.")],
    ["imports", t("صافي الواردات: الواردات ناقص الصادرات. الرقم السالب يعني تصديراً بالصافي.", "Net imports: imports minus exports. A negative figure means net exports.")],
    ["s", t("حصة المصدر من التوليد، لا من الاستهلاك. المجموع 100% لكل سنة.", "The source's share of generation, not of consumption. Sums to 100% within a year.")],
    ["c", t("القدرة المركّبة: ما يمكن أن تولّده المحطات لو عملت بكامل طاقتها، لا ما تولّده فعلاً.", "Installed capacity: what plants could produce at full output, not what they did produce.")],
    ["e", t("انبعاثات قطاع الكهرباء بدورة حياة كاملة حسب إمبر (تشمل الميثان والتصنيع)، بمكافئ CO₂ لـ100 سنة.", "Power-sector emissions on a full lifecycle basis per Ember (including methane and manufacturing), CO₂-equivalent over 100 years.")],
    ["i", t("الانبعاثات لكل كيلوواط ساعة مولّد.", "Emissions per kWh generated.")]
  ];
  defs.forEach(function (d) {
    var label = d[0].length <= 2 ? t({ s: "الحصة %", c: "القدرة", e: "الانبعاثات", i: "الكثافة" }[d[0]] || d[0], { s: "Share %", c: "Capacity", e: "Emissions", i: "Intensity" }[d[0]] || d[0]) : srcName(d[0]);
    h += "<tr><td><b>" + esc(label) + "</b></td><td>" + d[1] + "</td></tr>";
  });
  h += "</tbody></table></section>";

  h += '<section class="card"><h3>' + t("المعادلات المستخدمة في البرنامج", "The formulas this app uses") + "</h3>";
  h += '<div class="formula">' + esc(t(
    "نسبة التغيّر % = (القيمة₂ ÷ القيمة₁ − 1) × 100\n" +
    "معدل النمو السنوي المركب % = (القيمة₂ ÷ القيمة₁)^(1 ÷ عدد السنوات) − 1\n" +
    "زمن التضاعف = ln(2) ÷ ln(1 + المعدل)\n" +
    "الفرق بالنقاط المئوية = الحصة₂ − الحصة₁\n" +
    "الاستفادة من القدرة % = التوليد (تيراواط ساعة) ÷ (القدرة (جيجاواط) × 8.76)\n" +
    "الانبعاثات من التوليد (مليون طن) = التوليد (تيراواط ساعة) × الكثافة (جم/كيلوواط ساعة) ÷ 1000\n" +
    "الترتيب = ترتيب الدول التي لها رقم منشور، من الأعلى إلى الأدنى",
    "Change % = (value₂ ÷ value₁ − 1) × 100\n" +
    "CAGR % = (value₂ ÷ value₁)^(1 ÷ years) − 1\n" +
    "Doubling time = ln(2) ÷ ln(1 + rate)\n" +
    "Percentage-point change = share₂ − share₁\n" +
    "Implied capacity factor % = generation (TWh) ÷ (capacity (GW) × 8.76)\n" +
    "Emissions from generation (MtCO2e) = generation (TWh) × intensity (gCO2e/kWh) ÷ 1000\n" +
    "Rank = order of the countries with a published figure, highest first")) + "</div>";
  h += '<div class="cap">' + t("8.76 = عدد الساعات في السنة (8760) مقسوماً على 1000، لتحويل جيجاواط-سنة إلى تيراواط ساعة.",
    "8.76 = hours in a year (8760) divided by 1000, converting GW-years to TWh.") + "</div>";
  h += "</section>";

  h += '<section class="card"><h3>' + t("حدود لازم تعرفها", "Limits you should know") + "</h3><ul class=\"plain\">";
  var limits = [
    t("أحدث سنة في الملف (" + YEARS[YEARS.length - 1] + ") تغطيتها جزئية: " + META.coverage[YEARS[YEARS.length - 1]] + " دولة فقط من " + MAXCOV + ". لذلك سنة الأساس في البرنامج هي " + LATEST + ".",
      "The newest year in the file (" + YEARS[YEARS.length - 1] + ") has partial coverage: only " + META.coverage[YEARS[YEARS.length - 1]] + " of " + MAXCOV + " countries. That is why the app's base year is " + LATEST + "."),
    t("إمبر تقول إن أحدث سنة تُقدَّر غالباً من بيانات شهرية، وإن أرقام المناطق والعالم للسنوات الناقصة تُقدَّر باتجاهات تاريخية. هذه تقديرات إمبر، لا تقديرات هذا البرنامج.",
      "Ember states that the latest year is often estimated from monthly data, and that regional and world figures for missing countries are estimated from historical trends. Those are Ember's estimates, not this app's."),
    t("الحصة تُحسب على أساس التوليد لا الاستهلاك. لا تخلط بين حصة الغاز في التوليد وحصته في الاستهلاك.",
      "Shares are of generation, not consumption. Do not mix a gas share of generation with a share of consumption."),
    t("الانبعاثات بدورة حياة كاملة وبمعاملات انبعاث من دراسات مختلفة، وإمبر نفسها تقول إنها قد تكون محافظة، وإن الغموض حول الميثان كبير. الأرقام للمقارنة الاتجاهية لا للمحاسبة الدقيقة.",
      "Emissions use full-lifecycle factors from several studies, and Ember itself says the figures may be conservative and that methane uncertainty is large. The numbers are for directional comparison, not exact accounting."),
    t("الكتلة الحيوية محسوبة «متجددة» حسب تعريف إمبر، مع تحفظ إمبر نفسه على أثرها المناخي.",
      "Bioenergy counts as “renewable” under Ember's definition, with Ember's own caveat about its climate impact."),
    t("القدرة قد تكون تقديرية التقسيم: إمبر تقول إن تقسيم قدرة الغاز والوقود السائل في مصر قد يكون غير دقيق بسبب المحطات المشتركة.",
      "Capacity splits can be estimates: Ember says Egypt's gas and oil capacity split may be imprecise because plants co-fire both."),
    t("الصفر يعني «لا توليد»، والفراغ يعني «لا رقم منشور». البرنامج لا يستكمل أي فراغ ولا يستنتج صفراً من فراغ.",
      "Zero means “no generation”; a blank means “no published figure”. The app fills no blank and never reads a blank as zero."),
    t("البرنامج لا يقول سبب أي تغير. يصف ما حدث بالأرقام ويسكت عن السبب.",
      "The app does not explain why anything changed. It describes what the numbers did and stops there.")
  ];
  limits.forEach(function (x) { h += "<li>" + x + "</li>"; });
  h += "</ul>";
  h += explain(
    ["الحدود هي ما لا تقوله البيانات: تقديرات في أحدث سنة، وتعريفات خاصة، وغموض في معاملات الانبعاث.",
     "The limits are what the data does not say: estimates in the newest year, specific definitions, and uncertainty in emission factors."],
    ["مثل خريطة قديمة: تعرف الطريق، لكنها لا تعرف إن كان مقطوعاً اليوم. الخريطة صادقة في حدود ما رسمته.",
     "Like an old map: it knows the road, not whether it is closed today. The map is honest within what it drew."],
    ["كل حد هنا مأخوذ من صفحة بيانات إمبر أو من ملف المنهجية الذي تنشره، وليس من تقدير هذا البرنامج.",
     "Every limit here comes from Ember's dataset page or the methodology file Ember publishes, not from this app's own guess."],
    prov(["المنهجية"], t("كل المناطق", "all areas"), "—"));
  h += "</section>";

  if (typeof VERIFY !== "undefined" && VERIFY.length) {
    var vrows = VERIFY.map(function (v) {
      return "<tr><td>" + esc(isAr() ? v.ar : v.en) + "</td><td>" + esc(areaName(v.area)) + '</td><td class="num">' + v.year +
        '</td><td class="num">' + fmtAuto(v.csv) + '</td><td class="num" data-k="' + v.key + '" data-v="' + (v.app === null ? "" : v.app) + '">' + fmtAuto(v.app) +
        "</td><td>" + (v.ok ? '<span class="badge">' + t("مطابق", "matches") + "</span>" : '<span class="badge missing">' + t("مختلف", "differs") + "</span>") + "</td></tr>";
    }).join("");
    h += '<section class="card" id="verify-card"><h3>' + t("التحقق: " + VERIFY.length + " قيمة قورنت بالملف الخام", VERIFY.length + " figures checked against the raw file") + "</h3>";
    h += '<p class="tiny muted">' + t("سكربت مستقل (build/verify.py) قرأ ملف CSV الخام مرة أخرى، وحسب القيمة من جديد، وقارنها بما يعرضه البرنامج. الفروق المسموحة تقريب عرض الخانات فقط.",
      "An independent script (build/verify.py) re-read the raw CSV, recomputed each value, and compared it with what the app shows. Allowed differences are display rounding only.") + "</p>";
    h += '<div class="scroll" style="max-height:420px"><table><thead><tr><th>' + t("المؤشر", "Indicator") + "</th><th>" + t("المنطقة", "Area") + "</th><th>" + t("السنة", "Year") +
      "</th><th>" + t("من الملف", "From the file") + "</th><th>" + t("في البرنامج", "In the app") + "</th><th>" + t("النتيجة", "Result") + "</th></tr></thead><tbody>" + vrows + "</tbody></table></div>";
    h += "</section>";
  }
  h += '<section class="card"><h3>' + t("ما لم يُتحقق منه", "What is not verified") + "</h3><ul class=\"plain\">";
  h += "<li>" + t("لم يُفتح الملف بدوسة مزدوجة على ويندوز فعلي أثناء البناء؛ التجربة تمت على Chrome في لينكس. الملف لا يستخدم أي شيء خاص ببيئة معينة.",
    "The file was not opened by double click on a real Windows machine during the build; testing ran in Chrome on Linux. It uses nothing environment-specific.") + "</li>";
  h += "<li>" + t("نصوص «شرح مبسط» كتبها البرنامج ولم يراجعها صاحب المشروع بعد.",
    "The “Plain explanation” texts were written for this app and have not yet been reviewed by the project owner.") + "</li>";
  h += "<li>" + t("لم يُقارن أي رقم بأي مصدر ثانٍ غير إمبر. البرنامج يعرض بيانات إمبر كما هي.",
    "No figure was checked against a second source other than Ember. The app shows Ember's data as published.") + "</li>";
  h += "</ul></section>";
  return h;
}

/* ------------------------------ shell ------------------------------ */
var TABS = [
  { id: "dash", ar: "نظرة عامة", en: "Overview" },
  { id: "ana", ar: "التحليلات", en: "Analyses" },
  { id: "series", ar: "السلاسل الزمنية", en: "Time series" },
  { id: "cmp", ar: "المقارنة", en: "Comparison" },
  { id: "sim", ar: "المحاكاة", en: "Simulation" },
  { id: "src", ar: "المصادر والمنهج", en: "Sources and method" }
];

function renderTabs() {
  el("tabs").innerHTML = TABS.map(function (x) {
    return '<button role="tab" aria-selected="' + (state.tab === x.id) + '" onclick="go(\'' + x.id + '\')">' + t(x.ar, x.en) + "</button>";
  }).join("");
}
function go(id) { state.tab = id; render(); window.scrollTo(0, 0); }

function render() {
  document.documentElement.lang = isAr() ? "ar" : "en";
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  el("appTitle").textContent = t("إمبر: كهرباء العالم بالأرقام", "Ember: the world's electricity in numbers");
  el("appSub").textContent = t("بيانات إمبر السنوية للكهرباء · " + FIRST + "–" + YEARS[YEARS.length - 1] + " · يعمل بدون إنترنت",
    "Ember yearly electricity data · " + FIRST + "–" + YEARS[YEARS.length - 1] + " · works offline");
  el("lblDefault").textContent = t("اللغة الافتراضية", "Default language");
  el("langAr").setAttribute("aria-pressed", isAr());
  el("langEn").setAttribute("aria-pressed", !isAr());
  renderTabs();
  var view = el("view");
  if (state.tab === "dash") view.innerHTML = viewDash();
  else if (state.tab === "ana") view.innerHTML = viewAna();
  else if (state.tab === "series") view.innerHTML = viewSeries();
  else if (state.tab === "cmp") view.innerHTML = viewCompare();
  else if (state.tab === "sim") view.innerHTML = viewSim();
  else view.innerHTML = viewSources();
  el("foot").innerHTML = t(
    "المصدر: إمبر، البيانات السنوية للكهرباء، ترخيص CC BY 4.0. لقطة محفوظة داخل الملف بتاريخ " + META.retrieved_utc.slice(0, 10) + ". هذا البرنامج أداة عرض وحساب، وليس جهة إحصاء.",
    "Source: Ember, Yearly Electricity Data, CC BY 4.0. Snapshot embedded in this file on " + META.retrieved_utc.slice(0, 10) + ". This app is a viewer and calculator, not a statistical authority.");
}

function setLang(l) {
  state.lang = l;
  render();
}
function setDefault(l) {
  try { localStorage.setItem("ember.defaultLang", l); } catch (e) {}
}
function boot() {
  var d = "ar";
  try { d = localStorage.getItem("ember.defaultLang") || "ar"; } catch (e) {}
  state.lang = d === "en" ? "en" : "ar";
  var sel = el("defaultLang");
  if (sel) sel.value = state.lang;
  render();
}
