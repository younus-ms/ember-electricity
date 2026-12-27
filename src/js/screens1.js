/* =========================================================================
   Screens 1: overview (dashboard) and time series.
   ========================================================================= */

function kpiCard(o) {
  var v = o.v === null || o.v === undefined ? "—" : (o.fmt ? o.fmt(o.v) : fmtAuto(o.v));
  var k = o.key ? ' data-k="' + o.key + '" data-v="' + (o.v === null ? "" : o.v) + '"' : "";
  return '<div class="card kpi"' + k + '><div class="n">' + esc(o.label) + "</div>" +
    '<div class="v">' + v + (o.unit ? '<span class="u">' + esc(o.unit) + "</span>" : "") + "</div>" +
    (o.note ? '<div class="tiny muted">' + o.note + "</div>" : "") +
    '<div class="prov">' + o.prov + "</div></div>";
}

function card(title, body, extra) {
  return '<section class="card">' + (title ? "<h3>" + title + "</h3>" : "") + body + (extra || "") + "</section>";
}

function viewDash() {
  var A = EGY, Y = LATEST;
  var tot = val("total", A, Y, "g"), dem = val("demand", A, Y, "g");
  var gas = val("gas", A, Y, "s"), fo = val("fossil", A, Y, "s");
  var cl = val("clean", A, Y, "s"), ws = val("windsolar", A, Y, "s");
  var em = val("total", A, Y, "e"), it = val("total", A, Y, "i");
  var h = '<h2>' + t("نظرة عامة: كهرباء مصر", "Overview: Egypt's electricity") + "</h2>";
  h += '<p class="lede">' + t(
    "كل رقم هنا مقاس ومنشور: سنة " + Y + " هي آخر سنة تغطيتها واسعة في بيانات إمبر (" + META.coverage[Y] + " دولة من " + MAXCOV + "). الأرقام بالأبيض من المصدر، والرمادي يعني خلية لم ينشرها المصدر.",
    "Every figure here is measured and published: " + Y + " is the latest year with broad coverage in Ember's data (" + META.coverage[Y] + " of " + MAXCOV + " countries). White figures come from the source; grey means the source published no cell.") + "</p>";
  h += explain(
    ["هذه الشاشة تعرض إجمالي الكهرباء المولّدة في مصر، ومن ولّدها، وكم انبعاث نتج عنها، في آخر سنة تغطيتها واسعة.",
     "This screen shows Egypt's total electricity generation, who generated it, and the emissions that came with it, in the latest broadly covered year."],
    ["مثل فاتورة كهرباء البيت: سطر واحد للإجمالي، وتحته تفصيل كل مصدر. الفاتورة تقول كم استهلكت، والتفصيل يقول من أين جاءت الكهرباء.",
     "Like a household electricity bill: one line for the total, then a breakdown by source. The bill says how much you used; the breakdown says where it came from."],
    ["البيانات لقطة محفوظة داخل الملف من ملف إمبر السنوي (CC BY 4.0)، وتغطي 2000 إلى 2025. الأرقام هنا لسنة " + Y + "، وكل بطاقة مكتوب تحتها المؤشر والسنة.",
     "The data is a snapshot embedded in this file, taken from Ember's yearly file (CC BY 4.0), covering 2000 to 2025. The figures here are for " + Y + ", and every card names its indicator and year."],
    prov(["Total generation", "Demand", "Fossil", "Clean", "Wind and solar", "Emissions", "Emissions intensity"], A, Y));
  h += '<div class="grid g4">';
  h += kpiCard({ label: t("إجمالي التوليد", "Total generation"), v: tot, unit: unit("total", "g"), key: A + ".total.g." + Y,
    note: t("سنة " + Y, "year " + Y), prov: prov(["Total generation"], A, Y) });
  h += kpiCard({ label: t("الطلب", "Demand"), v: dem, unit: unit("demand", "g"), key: A + ".demand.g." + Y,
    note: t("التوليد + صافي الواردات", "generation + net imports"), prov: prov(["Demand"], A, Y) });
  h += kpiCard({ label: t("حصة الغاز", "Gas share"), v: gas, unit: "%", fmt: function (x) { return fmt(x, 1); }, key: A + ".gas.s." + Y,
    note: t("من إجمالي التوليد", "of total generation"), prov: prov(["Gas", "Share of generation"], A, Y) });
  h += kpiCard({ label: t("حصة الوقود الأحفوري", "Fossil share"), v: fo, unit: "%", fmt: function (x) { return fmt(x, 1); }, key: A + ".fossil.s." + Y,
    note: t("غاز + وقود سائل + فحم", "gas + oil + coal"), prov: prov(["Fossil", "Share of generation"], A, Y) });
  h += kpiCard({ label: t("حصة الكهرباء النظيفة", "Clean share"), v: cl, unit: "%", fmt: function (x) { return fmt(x, 1); }, key: A + ".clean.s." + Y,
    note: t("متجددة + نووي", "renewables + nuclear"), prov: prov(["Clean", "Share of generation"], A, Y) });
  h += kpiCard({ label: t("الرياح والشمسية", "Wind and solar"), v: ws, unit: "%", fmt: function (x) { return fmt(x, 1); }, key: A + ".windsolar.s." + Y,
    note: t("من إجمالي التوليد", "of total generation"), prov: prov(["Wind and solar", "Share of generation"], A, Y) });
  h += kpiCard({ label: t("انبعاثات قطاع الكهرباء", "Power sector emissions"), v: em, unit: unit("total", "e"), fmt: function (x) { return fmt(x, 1); }, key: A + ".total.e." + Y,
    note: t("دورة حياة كاملة حسب إمبر", "full lifecycle, per Ember"), prov: prov(["Emissions"], A, Y) });
  h += kpiCard({ label: t("كثافة الانبعاثات", "Emissions intensity"), v: it, unit: unit("total", "i"), fmt: function (x) { return fmt(x, 0); }, key: A + ".total.i." + Y,
    note: t("جم CO₂e لكل كيلوواط ساعة", "grams CO₂e per kWh"), prov: prov(["Emissions intensity"], A, Y) });
  h += "</div>";

  /* mix over time */
  var yrs = YEARS.filter(function (y) { return y <= LATEST; });
  var cols = ["gas", "oil", "coal", "hydro", "solar", "wind", "bio", "otherren"].map(function (s) {
    return { src: s, color: colorOf(s), vals: yrs.map(function (y) { return val(s, A, y, "g"); }) };
  }).filter(function (c) { return c.vals.some(function (v) { return v !== null && v > 0; }); });
  h += '<section class="card"><h3>' + t("من ولّد الكهرباء في مصر، 2000 إلى " + LATEST, "Who generated Egypt's electricity, 2000 to " + LATEST) + "</h3>";
  h += legend(cols);
  h += svgStack({ years: yrs, cols: cols, area: A, metric: "g", height: 320 });
  h += '<div class="cap">' + t("المحور الرأسي: تيراواط ساعة. كل عمود سنة، وكل لون مصدر. المصادر التي لم تنشر لها إمبر قيمة في سنة تظهر فراغاً في ذلك اللون ولا تُقدَّر.",
    "Vertical axis: TWh. Each column is a year, each colour a source. Where Ember published no value for a source in a year, that colour is simply absent; nothing is estimated.") + "</div>";
  h += explain(
    ["الرسم يجمع توليد كل مصدر في كل سنة: غاز، وقود سائل، فحم، مائية، شمسية، رياح، كتلة حيوية. الارتفاع الكلي هو إجمالي الكهرباء المولّدة.",
     "The chart stacks each source's generation in each year: gas, oil, coal, hydro, solar, wind, bioenergy. The total height is total electricity generated."],
    ["مثل أعمدة مبنى: كل طابق مصدر. المبنى يطول مع السنين، وشكل الطوابق يقول هل زاد الطابق الغازي أم الطوابق النظيفة.",
     "Like the floors of a building: each floor is a source. The building grows over the years, and the shape of the floors says whether the gas floor or the clean floors grew."],
    ["توليد كل مصدر بالمؤشر «Generation (TWh)» من ملف إمبر السنوي، مصر، 2000 إلى " + LATEST + ". المصادر التي لا تظهر (الفحم والنووي ومتجددة أخرى) قيمتها صفر أو غير منشورة في بيانات إمبر لمصر.",
     "Generation per source from Ember's yearly file, indicator “Generation (TWh)”, Egypt, 2000 to " + LATEST + ". Sources that do not appear (coal, nuclear, other renewables) are zero or unpublished for Egypt."],
    prov(["Generation (TWh) by source"], A, "2000–" + LATEST));
  h += "</section>";

  /* shares */
  var shCols = [
    { src: "fossil", name: t("وقود أحفوري", "Fossil"), color: PAL.fossil, vals: yrs.map(function (y) { return val("fossil", A, y, "s"); }) },
    { src: "clean", name: t("نظيف", "Clean"), color: PAL.clean, vals: yrs.map(function (y) { return val("clean", A, y, "s"); }) }
  ];
  h += '<section class="card"><h3>' + t("الحصة: أحفوري مقابل نظيف", "Share: fossil against clean") + "</h3>";
  h += legend(shCols) + svgStack({ years: yrs, cols: shCols, area: A, metric: "s", share: true, height: 260 });
  h += '<div class="cap">' + t("النسبة من إجمالي التوليد وليس من الاستهلاك. إمبر تعرّف الحصة على أساس التوليد.",
    "Shares of generation, not of consumption. Ember defines the share against generation.") + "</div>";
  h += explain(
    ["الحصة تقول نسبة كل نوع من إجمالي الكهرباء المولّدة في السنة، لا الكمية. الحصة قد تنخفض والمقدار يزيد إذا كبر الإجمالي أسرع.",
     "A share says what portion of the year's total generation came from each kind, not the quantity. A share can fall while the quantity rises if the total grows faster."],
    ["مثل تقسيم كعكة بين طفلين: نصيب أحدهما قد يكبر بالجرام وينقص من الكعكة إذا كبرت الكعكة أسرع.",
     "Like two children sharing a cake: one child's slice can grow in grams while shrinking as a share if the cake grew faster."],
    ["حصة الوقود الأحفوري والنظيف من المؤشر «Share of generation (%)» لمصر، 2000 إلى " + LATEST + ". المجموع 100% لأن كل التوليد ينتمي إلى أحد النوعين.",
     "Fossil and clean shares from “Share of generation (%)”, Egypt, 2000 to " + LATEST + ". They sum to 100% because every generated unit belongs to one of the two."],
    prov(["Fossil", "Clean", "Share of generation (%)"], A, "2000–" + LATEST));
  h += "</section>";

  /* coverage table */
  var rows = YEARS.map(function (y) {
    var c = META.coverage[y], partial = y > LATEST;
    return "<tr" + (partial ? ' class="part"' : "") + '><td class="num">' + y + '</td><td class="num" data-k="cov.' + y + '" data-v="' + c + '">' + c +
      '</td><td class="num">' + fmt(c / MAXCOV * 100, 1) + "%</td><td>" +
      (partial ? '<span class="badge proj">' + t("تغطية جزئية", "partial coverage") + "</span>" : '<span class="badge">' + t("تغطية واسعة", "broad coverage") + "</span>") + "</td></tr>";
  }).join("");
  h += '<section class="card"><h3>' + t("تغطية البيانات سنة بسنة", "Data coverage year by year") + "</h3>";
  h += '<p class="tiny muted">' + t("عدد الدول التي نشرت لها إمبر رقماً لإجمالي التوليد في السنة. هذا هو سبب اختيار " + LATEST + " سنة أساس.",
    "How many countries have a published total-generation figure in each year. This is why " + LATEST + " is the base year.") + "</p>";
  h += '<div class="scroll" style="max-height:300px"><table><thead><tr><th>' + t("السنة", "Year") + "</th><th>" + t("دول لها رقم", "Countries with a figure") +
    "</th><th>" + t("النسبة من الأقصى", "Share of the maximum") + "</th><th>" + t("الحالة", "Status") + "</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
  h += explain(
    ["الجدول يعدّ الدول التي لها رقم منشور لإجمالي التوليد في كل سنة. سنة تغطيتها أقل من 90% من أفضل سنة تُوسم بأنها جزئية.",
     "The table counts the countries with a published total-generation figure each year. A year covered by less than 90% of the best-covered year is marked partial."],
    ["مثل حضور في محاضرة: العدد الكامل حاضر، والعدد الناقص يعني ناس لسه ما سلموش. الناقص ليس صفراً.",
     "Like attendance at a lecture: a full count means everyone is there, a lower count means some have not reported yet. Missing is not zero."],
    ["العد محسوب من اللقطة المحفوظة: لكل سنة، عدد الدول التي لها قيمة غير فارغة في صف «Total generation». لا يعتمد على أي مصدر آخر.",
     "The count is computed from the embedded snapshot: for each year, the number of countries with a non-empty value on the “Total generation” row. It uses no other source."],
    prov(["Total generation"], t("كل الدول", "all countries"), YEARS));
  h += "</section>";

  /* change table 2000 vs latest */
  var srcs = ["total", "fossil", "gas", "oil", "clean", "hydro", "solar", "wind", "windsolar"];
  var trs = srcs.map(function (s) {
    var a = val(s, A, FIRST, "g"), b = val(s, A, LATEST, "g");
    var d = (a === null || b === null) ? null : b - a;
    return "<tr><td>" + srcName(s) + '</td><td class="num">' + (a === null ? "—" : fmt(a, 1)) + '</td><td class="num" data-k="' + A + "." + s + '.g.' + LATEST + '" data-v="' + (b === null ? "" : b) + '">' + (b === null ? "—" : fmt(b, 1)) +
      '</td><td class="num">' + (d === null ? "—" : (d >= 0 ? "+" : "") + fmt(d, 1)) + "</td></tr>";
  }).join("");
  h += '<section class="card"><h3>' + t("ما تغيّر: " + FIRST + " مقابل " + LATEST, "What changed: " + FIRST + " against " + LATEST) + "</h3>";
  h += '<div class="scroll"><table><thead><tr><th>' + t("المصدر", "Source") + "</th><th>" + FIRST + " (" + t("تيراواط ساعة", "TWh") + ")</th><th>" + LATEST + "</th><th>" + t("الفرق", "Change") + "</th></tr></thead><tbody>" + trs + "</tbody></table></div>";
  h += '<div class="cap">' + t("الفرق = قيمة " + LATEST + " ناقص قيمة " + FIRST + ". لا شيء مقدَّر: السنة التي بلا رقم تظهر «—».",
    "Change = the " + LATEST + " value minus the " + FIRST + " value. Nothing is estimated: a year with no figure shows “—”.") + "</div>";
  h += explain(
    ["مقارنة المصدر نفسه بين أول سنة في اللقطة وآخر سنة واسعة التغطية. الفرق يقول كم زاد أو نقص بالكمية، لا بالنسبة.",
     "Comparing the same source between the first year in the snapshot and the last broadly covered year. The change says how much it rose or fell in quantity, not in percentage."],
    ["مثل مقارنة طول الطفل في أول سنة وآخر سنة: الرقم يقول كم سنتيمتراً زاد، لا هل صار أطول من أقرانه.",
     "Like comparing a child's height in the first year and the last: the number says how many centimetres were added, not whether the child is taller than peers."],
    ["المؤشر «Generation (TWh)» لكل مصدر، مصر، " + FIRST + " و" + LATEST + ". الفرق حساب جمع وطرح فقط.",
     "“Generation (TWh)” per source, Egypt, " + FIRST + " and " + LATEST + ". The change is addition and subtraction only."],
    prov(["Generation (TWh)"], A, [FIRST, LATEST]));
  h += "</section>";
  h += '<div class="row-btns"><button class="dl" onclick="exportDash()">' + t("تصدير الجدول CSV", "Export the table as CSV") + "</button></div>";
  return h;
}

function exportDash() {
  var rows = [[t("السنة", "Year"), t("إجمالي التوليد (تيراواط ساعة)", "Total generation (TWh)"), t("الطلب (تيراواط ساعة)", "Demand (TWh)"),
    t("الغاز %", "Gas %"), t("الوقود الأحفوري %", "Fossil %"), t("النظيف %", "Clean %"), t("الرياح والشمسية %", "Wind and solar %"),
    t("الانبعاثات (مليون طن)", "Emissions (MtCO2e)"), t("الكثافة (جم/كيلوواط ساعة)", "Intensity (gCO2e/kWh)")]];
  YEARS.forEach(function (y) {
    rows.push([y, val("total", EGY, y, "g"), val("demand", EGY, y, "g"), val("gas", EGY, y, "s"), val("fossil", EGY, y, "s"),
      val("clean", EGY, y, "s"), val("windsolar", EGY, y, "s"), val("total", EGY, y, "e"), val("total", EGY, y, "i")]);
  });
  dlCsv("ember-egypt-overview.csv", rows);
}

/* ------------------------------ series ------------------------------ */
function viewSeries() {
  var st = state.series;
  var h = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>";
  h += '<p class="lede">' + t("اختر مؤشراً وأي عدد من المناطق، وشوف كل سنة. الخلية التي لم ينشرها المصدر تظهر «—» والخط يقف عندها ولا يستكملها.",
    "Pick an indicator and any number of areas, and see every year. A cell the source did not publish shows “—” and the line stops there; nothing is filled in.") + "</p>";
  h += explain(
    ["شاشة السلاسل تعرض مؤشراً واحداً على المحور الرأسي لعدة مناطق في وقت واحد، سنة بسنة، مع جدول بكل القيم.",
     "The series screen puts one indicator on the vertical axis for several areas at once, year by year, with a table of every value."],
    ["مثل رسم بياني لدرجات الحرارة في عدة مدن على نفس الورقة: الخط يقول الاتجاه، والجدول يقول الرقم الدقيق لكل يوم.",
     "Like plotting several cities' temperatures on one sheet: the line shows the direction, the table gives the exact figure for each day."],
    ["المؤشر تختاره أنت من قائمة إمبر (توليد، حصة، قدرة، انبعاثات، كثافة). السنة تظهر على المحور الأفقي من " + FIRST + " إلى " + YEARS[YEARS.length - 1] + "، والسنوات الجزئية (" + PARTIAL.join(", ") + ") مكتوب عليها ذلك.",
     "You choose the indicator from Ember's list (generation, share, capacity, emissions, intensity). Years run along the horizontal axis from " + FIRST + " to " + YEARS[YEARS.length - 1] + ", and partial years (" + PARTIAL.join(", ") + ") are labelled as such."],
    prov(["Generation", "Share", "Capacity", "Emissions", "Emissions intensity"], t("حسب اختيارك", "your selection"), FIRST + "–" + YEARS[YEARS.length - 1]));
  h += '<div class="controls">';
  h += '<div class="fld"><label>' + t("المؤشر", "Indicator") + '</label><select id="serSrc" onchange="serChange()">' +
    opts(["total", "demand", "fossil", "clean", "renewables", "gas", "oil", "coal", "nuclear", "hydro", "solar", "wind", "bio", "windsolar", "imports"], st.src, srcName) + "</select></div>";
  h += '<div class="fld"><label>' + t("القياس", "Measure") + '</label><select id="serMetric" onchange="serChange()">' +
    opts(["g", "s", "c", "e", "i"], st.metric || "g", function (m) {
      return { g: t("توليد (تيراواط ساعة)", "Generation (TWh)"), s: t("حصة (%)", "Share (%)"), c: t("قدرة (جيجاواط)", "Capacity (GW)"),
        e: t("انبعاثات (مليون طن)", "Emissions (MtCO2e)"), i: t("كثافة (جم/كيلوواط ساعة)", "Intensity (gCO2e/kWh)") }[m];
    }) + "</select></div>";
  h += '<div class="fld"><label>' + t("أضف منطقة", "Add an area") + '</label><select id="serAdd">' +
    '<optgroup label="' + t("دول", "Countries") + '">' + opts(countries().map(function (a) { return a.id; }), "", areaName) + "</optgroup>" +
    '<optgroup label="' + t("تجميعات إمبر", "Ember aggregates") + '">' + opts(AREAS.filter(function (a) { return a.type === "region"; }).map(function (a) { return a.id; }), "", areaName) + "</optgroup>" +
    "</select></div>";
  h += '<button class="dl ghost" onclick="serAdd()">' + t("إضافة", "Add") + "</button>";
  h += '<div class="fld"><label>' + t("المحور الرأسي", "Vertical axis") + '</label><label class="small"><input type="checkbox" id="serLog"' +
    (st.log ? " checked" : "") + ' onchange="serLogChange()"> ' + t("مقياس لوغاريتمي", "Log scale") + "</label></div></div>";
  h += '<div class="chips" style="margin-bottom:12px">' + st.areas.map(function (id) {
    return '<button class="chip" aria-pressed="true" onclick="serDel(\'' + id + '\')">' + esc(areaName(id)) + " ×</button>";
  }).join("") + "</div>";

  var metric = st.metric || "g";
  var series = st.areas.map(function (id, i) {
    return {
      id: id, color: SERIES_COLORS[i % SERIES_COLORS.length],
      pts: YEARS.map(function (y) { return [y, val(st.src, id, y, metric)]; })
    };
  });
  h += '<section class="card">' + legend(series.map(function (s, i) { return { name: areaName(s.id), color: s.color }; }));
  h += svgLine({ series: series, x0: FIRST, x1: YEARS[YEARS.length - 1], yLabel: unit(st.src, metric), height: 320, log: !!st.log });
  h += '<div class="cap">' + t("المؤشر: " + srcName(st.src) + "، القياس: " + unit(st.src, metric) + ". الخط ينقطع عند السنة التي بلا رقم.",
    "Indicator: " + srcName(st.src) + ", measure: " + unit(st.src, metric) + ". The line breaks at a year with no figure.") + "</div>";
  h += explain(
    ["كل خط منطقة واحدة. النقاط هي السنوات المنشورة فقط، والانقطاع يعني سنة بلا رقم منشور.",
     "Each line is one area. The points are published years only; a break means a year with no published figure."],
    ["مثل رسم نبض القلب: الفراغ في الشريط يعني أن الجهاز لم يسجل، لا أن النبض توقف.",
     "Like a heart-rate trace: a gap in the strip means the monitor did not record, not that the heart stopped."],
    ["القيم من صفوف إمبر للمؤشر المختار. الحصة (%) والقدرة (GW) والانبعاثات تأتي من أعمدة منفصلة في الملف، لا محسوبة هنا.",
     "Values come from Ember's rows for the chosen indicator. Share (%), capacity (GW) and emissions come from separate columns in the file, not computed here."],
    prov([st.src], st.areas.map(areaName).join(", "), FIRST + "–" + YEARS[YEARS.length - 1]));
  h += "</section>";

  var head = "<tr><th>" + t("السنة", "Year") + "</th>" + st.areas.map(function (id) { return "<th>" + esc(areaName(id)) + "</th>"; }).join("") + "</tr>";
  var rows = YEARS.map(function (y) {
    return "<tr" + (y > LATEST ? ' class="part"' : "") + '><td class="num">' + y + "</td>" + st.areas.map(function (id) {
      var v = val(st.src, id, y, metric);
      return v === null ? '<td class="miss">—</td>' : '<td class="num" data-k="' + id + "." + st.src + "." + metric + "." + y + '" data-v="' + v + '">' + fmtM(v, metric) + "</td>";
    }).join("") + "</tr>";
  }).join("");
  h += '<section class="card"><h3>' + t("الجدول: كل سنة بسنة", "Table: every year") + "</h3>" +
    '<div class="scroll"><table><thead>' + head + "</thead><tbody>" + rows + "</tbody></table></div>" +
    '<div class="cap">' + t("«—» خلية لم ينشرها المصدر. الصفوف الملوّنة سنوات تغطيتها جزئية.", "“—” is a cell the source did not publish. Tinted rows are partial-coverage years.") + "</div>";
  h += '<div class="row-btns"><button class="dl" onclick="exportSeries()">' + t("تصدير CSV", "Export CSV") + "</button></div>";
  h += "</section>";
  return h;
}

function serChange() {
  state.series.src = el("serSrc").value;
  state.series.metric = el("serMetric").value;
  render();
}
function serLogChange() {
  state.series.log = el("serLog").checked;
  render();
}
function serAdd() {
  var v = el("serAdd").value;
  if (v && state.series.areas.indexOf(v) < 0 && state.series.areas.length < 8) state.series.areas.push(v);
  render();
}
function serDel(id) {
  state.series.areas = state.series.areas.filter(function (x) { return x !== id; });
  render();
}
function exportSeries() {
  var st = state.series, metric = st.metric || "g";
  var rows = [[t("السنة", "Year")].concat(st.areas.map(areaName))];
  YEARS.forEach(function (y) { rows.push([y].concat(st.areas.map(function (id) { return val(st.src, id, y, metric); }))); });
  dlCsv("ember-series-" + st.src + "-" + metric + ".csv", rows);
}
