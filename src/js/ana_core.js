/* =========================================================================
   Analyses engine: registry, controls, rendering, export.
   Every analysis is computed from the embedded snapshot when the screen opens.
   ========================================================================= */
var ANA = [], SECS = [];

function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function A(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function F(l, v, u, k, n, dv) { return { l: l, v: v, u: u || "", k: k || "", n: n || "", dv: dv || "" }; }

function unitLabel(u) {
  if (!u) return "";
  var m = { "TWh": t("تيراواط ساعة", "TWh"), "GW": t("جيجاواط", "GW"), "MtCO₂e": t("مليون طن", "MtCO₂e"),
    "gCO₂e/kWh": t("جم/كيلوواط ساعة", "gCO₂e/kWh"), "tCO₂e/TWh": t("طن/تيراواط ساعة", "tCO₂e/TWh"),
    "pp": t("نقطة مئوية", "pp"), "years": t("سنة", "years") };
  return m[u] || u;
}
function figDec(u) {
  if (u === "%" || u === "pp" || u === "TWh" || u === "MtCO₂e" || u === "×" || u === "tCO₂e/TWh") return 1;
  if (u === "GW") return 2;
  if (u === "gCO₂e/kWh") return 0;
  return null;
}
function figsHtml(list) {
  return '<div class="figs">' + list.map(function (f) {
    var d = figDec(f.u);
    var valTxt = f.v === null ? "—" : (typeof f.v === "number" ? (d === null ? (Number.isInteger(f.v) ? String(f.v) : fmtAuto(f.v)) : fmt(f.v, d)) : f.v);
    return '<div class="fig"' + (f.k ? ' data-k="' + f.k + '" data-v="' + (f.v === null ? "" : f.v) + '"' : "") +
      (f.dv ? ' data-dv="' + f.dv + '" data-vv="' + (f.v === null ? "" : f.v) + '"' : "") + '><div class="fl">' + f.l +
      '</div><div class="fv">' + valTxt + (f.u ? '<span class="fu">' + unitLabel(f.u) + "</span>" : "") +
      "</div>" + (f.n ? '<div class="fn">' + f.n + "</div>" : "") + "</div>";
  }).join("") + "</div>";
}
function tblHtml(head, rows, cap) {
  var h = '<div class="scroll" style="max-height:380px"><table><thead><tr>' +
    head.map(function (x) { return "<th>" + x + "</th>"; }).join("") + "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr>" + r.map(function (c) {
      if (c && c.miss) return '<td class="miss">—</td>';
      if (c && c.num !== undefined) return '<td class="num">' + c.num + "</td>";
      if (c && c.raw !== undefined) return "<td>" + c.raw + "</td>";
      return "<td>" + c + "</td>";
    }).join("") + "</tr>";
  });
  h += "</tbody></table></div>";
  if (cap) h += '<div class="cap">' + cap + "</div>";
  return h;
}
function noData(ar, en) {
  return { html: '<div class="note">' + t(ar, en) + "</div>",
    cn: t("لا تُعرض خلاصة: البيانات المنشورة لهذا المؤشر لا تكفي لبناء حكم.",
          "No conclusion: the published data for this indicator cannot carry one.") };
}

/* ---------- shared analysis helpers (Egypt unless an area is passed) ---------- */
function V(src, y, m, area) {
  /* Accepts V(src, year, metric, area) and V(src, area, year, metric). */
  if (typeof y === "string" && !/^\d+$/.test(y)) return val(src, y, m, area || "g");
  return val(src, area || EGY, y, m || "g");
}
function N(src) { return srcName(src); }
function U(m) { return unit("total", m); }
function show(src, y, m, area) {
  var v = V(src, y, m, area);
  return v === null ? "—" : fmtM(v, m || "g") + " " + unit(src, m || "g");
}
function growthRate(src, y0, y1, area, m) {
  var a = V(src, y0, m, area), b = V(src, y1, m, area);
  return (a === null || b === null || a === 0) ? null : (b / a - 1) * 100;
}
/* Peaks, troughs and year-on-year moves are taken over the years with broad
   coverage (up to LATEST). The partial latest year is shown in tables and on the
   charts, labelled, but it is not used to crown a peak. */
var BROAD = YEARS.filter(function (y) { return y <= LATEST; });
function maxYear(src, area, m) {
  var best = null;
  BROAD.forEach(function (y) { var v = V(src, y, m, area); if (v !== null && (best === null || v > best.v)) best = { y: y, v: v }; });
  return best;
}
function minYear(src, area, m) {
  var best = null;
  BROAD.forEach(function (y) { var v = V(src, y, m, area); if (v !== null && (best === null || v < best.v)) best = { y: y, v: v }; });
  return best;
}
function firstAbove(src, area, thr, m) {
  for (var i = 0; i < BROAD.length; i++) {
    var v = V(src, BROAD[i], m, area);
    if (v !== null && v > thr) return { y: BROAD[i], v: v };
  }
  return null;
}
function yoySeries(src, area, m) {
  var out = [];
  for (var i = 1; i < BROAD.length; i++) {
    var a = V(src, BROAD[i - 1], m, area), b = V(src, BROAD[i], m, area);
    if (a !== null && b !== null && a !== 0) out.push({ y: BROAD[i], pct: (b / a - 1) * 100 });
  }
  return out;
}
function cf(src, area, y) {
  var g = V(src, area, y, "g"), c = V(src, area, y, "c");
  if (g === null || c === null || c <= 0) return null;
  return g / (c * 8.76) * 100;
}

/* ---------- controls ---------- */
function anaVals(a) {
  var store = state.anaV || (state.anaV = {});
  if (!store[a.n]) {
    store[a.n] = {};
    (a.ctl || []).forEach(function (k) { store[a.n][k.id] = k.def; });
  }
  return store[a.n];
}
function ctlHtml(a) {
  if (!a.ctl) return "";
  var vals = anaVals(a), h = '<div class="controls">';
  a.ctl.forEach(function (k) {
    h += '<div class="fld"><label>' + esc(t(k.la, k.le)) + "</label>";
    if (k.opts) {
      h += '<select data-ana="' + a.n + '" data-key="' + k.id + '" onchange="anaSet(this)">' + k.opts.map(function (o) {
        return '<option value="' + esc(o.v) + '"' + (String(o.v) === String(vals[k.id]) ? " selected" : "") + ">" + esc(t(o.l[0], o.l[1])) + "</option>";
      }).join("") + "</select>";
    } else {
      h += '<input type="number" data-ana="' + a.n + '" data-key="' + k.id + '" step="' + (k.step || 1) +
        '" min="' + (k.min !== undefined ? k.min : "") + '" max="' + (k.max !== undefined ? k.max : "") +
        '" value="' + vals[k.id] + '" onchange="anaSet(this)">';
    }
    h += "</div>";
  });
  if (a.presets) {
    h += '<div class="fld"><label>' + t("سيناريوهات جاهزة", "Presets") + '</label><div class="chips">' + a.presets.map(function (p, i) {
      return '<button type="button" class="chip" onclick="anaPre(' + a.n + "," + i + ')">' + esc(t(p.la, p.le)) + "</button>";
    }).join("") + "</div></div>";
  }
  h += "</div>";
  return h;
}
function anaSet(elm) {
  var n = +elm.getAttribute("data-ana"), k = elm.getAttribute("data-key");
  var v = elm.value;
  if (elm.type === "number") v = +v;
  state.anaV[n][k] = v;
  anaRefresh(n);
}
function anaPre(n, i) {
  var a = ANA[n - 1], p = a.presets[i];
  state.anaV[n] = state.anaV[n] || {};
  Object.keys(p.v).forEach(function (k) { state.anaV[n][k] = p.v[k]; });
  anaRefresh(n);
}
function anaRefresh(n) {
  var a = ANA[n - 1], box = el("ana-body-" + n);
  if (box) box.innerHTML = anaBody(a);
}
/* A formula line with no Arabic letter has no strong character to set its
   direction, so an RTL paragraph reorders its numbers ("0.48% = 100 × ...").
   Such lines get a left-to-right mark; lines with Arabic keep plaintext bidi. */
function bidiLines(s) {
  return String(s).split("\n").map(function (line) {
    return /[\u0600-\u06FF]/.test(line) ? line : "\u200E" + line;
  }).join("\n");
}
function anaBody(a) {
  var r = a.run(anaVals(a));
  var h = ctlHtml(a) + (r.figs ? figsHtml(r.figs) : "") + (r.html || "");
  if (r.f) h += '<div class="formula">' + esc(bidiLines(r.f)) + "</div>";
  if (r.as) h += '<div class="cap">' + t("الافتراض", "Assumption") + ": " + r.as + "</div>";
  if (r.cn) h += '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + r.cn + "</div>";
  return h;
}
function anaExplain(a) {
  var w = a.ex ? a.ex.what : CONC[a.c || "growth"].what;
  var an = a.ex ? a.ex.ana : CONC[a.c || "growth"].ana;
  var wy = a.ex ? a.ex.why : CONC[a.c || "growth"].why;
  var pr = a.ex && a.ex.prov ? a.ex.prov : prov(a.inds || ["Total generation"], a.area || EGY, a.years || LATEST);
  var h = '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body">';
  h += '<p><span class="ex-l">' + t("ما الذي يقيسه", "What it measures") + "</span>" + t(w[0], w[1]) + "</p>";
  h += '<p><span class="ex-l">' + t("مثال من الحياة", "An everyday analogy") + "</span>" + t(an[0], an[1]) + "</p>";
  h += '<p><span class="ex-l">' + t("من أين تأتي الأرقام", "Where the numbers come from") + '</span><span class="ex-prov">' + pr + "</span></p>";
  h += '<p><span class="ex-l">' + t("لماذا يهم", "Why it matters") + "</span>" + t(wy[0], wy[1]) + "</p>";
  h += "</div></details>";
  return h;
}

/* ---------- the screen ---------- */
function viewAna() {
  var h = "<h2>" + t("التحليلات", "Analyses") + "</h2>";
  h += '<p class="lede">' + t(ANA.length + " تحليلاً مرقّماً، كل واحد محسوب من اللقطة المحفوظة عند فتح الشاشة، بمعه أرقامه ومعادلته وافتراضه وخلاصة مكتوبة.",
    ANA.length + " numbered analyses, each computed from the embedded snapshot when the screen opens, with its figures, formula, assumption and a written conclusion.") + "</p>";
  h += explain(
    ["كل تحليل سؤال واحد، وإجابته أرقام من البيانات المنشورة. التحليل لا يخمّن سبب أي تغيّر، ولا يستنتج من ارتباط سبباً.",
     "Each analysis is one question, answered with figures from the published data. It does not guess why anything changed, and never turns co-movement into cause."],
    ["مثل فحص دم: كل سطر يقيس شيئاً واحداً، والطبيب يقرأ السطور مع بعضها ولا يقرأ سطراً واحداً كتشخيص.",
     "Like a blood panel: each line measures one thing, and the doctor reads the lines together rather than one line as a diagnosis."],
    ["كل رقم في أي تحليل مكتوب تحته اسم المؤشر والسنة والمنطقة، وكل خلاصة تعيد ذكر المؤشر والسنة. السنة التي بلا رقم تظهر «—» ولا تُستكمل.",
     "Every figure in every analysis names its indicator, year and area, and every conclusion repeats the indicator and year. A year with no figure shows “—” and is never filled in."],
    prov(["كل المؤشرات"], EGY, FIRST + "–" + YEARS[YEARS.length - 1]));
  h += '<div class="toc">';
  SECS.forEach(function (s) {
    var items = ANA.filter(function (a) { return a.sec === s.id; });
    h += '<div class="toc-s"><div class="toc-h">' + t(s.ar, s.en) + "</div><div class=\"toc-l\">" + items.map(function (a) {
      return '<a href="#ana-' + a.n + '" onclick="jumpAna(' + a.n + ')">' + a.n + ". " + esc(t(a.ta, a.te)) + "</a>";
    }).join("") + "</div></div>";
  });
  h += "</div>";
  h += '<div class="row-btns"><button class="dl" onclick="exportAnalyses()">' + t("تصدير كل التحليلات CSV", "Export all analyses as CSV") + "</button></div>";
  SECS.forEach(function (s) {
    var items = ANA.filter(function (a) { return a.sec === s.id; });
    if (!items.length) return;
    h += '<div class="sec-h" id="sec-' + s.id + '"><h3>' + t(s.ar, s.en) + "</h3><span dir=\"ltr\">" + items[0].n + "–" + items[items.length - 1].n + "</span></div>";
    items.forEach(function (a) {
      h += '<section class="ana" id="ana-' + a.n + '"><div class="ana-h"><span class="ana-n">' + a.n + '</span><h4 class="ana-t">' +
        esc(t(a.ta, a.te)) + "</h4></div><div class=\"ana-body\" id=\"ana-body-" + a.n + '">' + anaBody(a) + "</div>" + anaExplain(a) + "</section>";
    });
  });
  return h;
}
function jumpAna(n) {
  var e = el("ana-" + n);
  if (e) e.scrollIntoView({ behavior: "smooth", block: "start" });
}
function exportAnalyses() {
  var rows = [[t("رقم", "#"), t("القسم", "Section"), t("التحليل", "Analysis"), t("الرقم", "Figure"), t("القيمة", "Value"), t("الوحدة", "Unit"), t("السنة", "Year"), t("المؤشر", "Indicator")]];
  ANA.forEach(function (a) {
    var r = a.run(anaVals(a));
    (r.figs || []).forEach(function (f) {
      var parts = (f.k || "").split(".");
      rows.push([a.n, t(SECS.filter(function (s) { return s.id === a.sec; })[0].ar, SECS.filter(function (s) { return s.id === a.sec; })[0].en),
        t(a.ta, a.te), f.l, f.v, f.u, parts.length === 4 ? parts[3] : "", parts.length === 4 ? parts[1] : ""]);
    });
  });
  dlCsv("ember-analyses.csv", rows);
}

/* ---------- concept library for the plain explanation ---------- */
var CONC = {
  growth: { what: ["نسبة التغيّر بين سنتين: كم ارتفع الرقم أو انخفض، معبراً عنه بنسبة مئوية.",
                   "The change between two years: how much a figure rose or fell, as a percentage."],
            ana: ["مثل ميزان حرارة تقرأه مرتين: قراءة واحدة لا تقول إن كنت تصعد أم تهبط، والقراءتان تقولان.",
                  "Like a thermometer read twice: one reading says nothing about direction, two readings do."],
            why: ["النسبة تسمح بمقارنة أحجام مختلفة، لأنها تزيل أثر حجم الرقم الأول.",
                  "A percentage lets you compare different sizes, because it removes the effect of the starting number."] },
  doubling: { what: ["الزمن اللازم ليتضاعف الرقم إذا استمر المعدل نفسه دون تغيير.",
                     "How long a figure takes to double if the same rate continued unchanged."],
              ana: ["مثل حساب كم سنة يحتاج حساب التوفير ليتضاعف بفائدة ثابتة.",
                    "Like working out how many years a savings account needs to double at a fixed rate."],
              why: ["يجعل معدلاً صغيراً مفهوماً: 5% في السنة تعني تضاعفاً في نحو 14 سنة.",
                    "It makes a small rate concrete: 5% a year means a doubling in about 14 years."] },
  share: { what: ["نسبة نوع واحد من إجمالي الكهرباء المولّدة في السنة. الحصة ليست كمية.",
                  "One kind's portion of the year's total generation. A share is not a quantity."],
           ana: ["مثل تقسيم كعكة: نصيب الطفل قد يكبر بالجرام وينقص من الكعكة إذا كبرت الكعكة أسرع.",
                 "Like sharing a cake: a child's slice can grow in grams while shrinking as a share if the cake grew faster."],
           why: ["الحصة تكشف التحول في المزيج، والكمية تكشف النمو. قراءة واحدة منهما لا تكفي.",
                 "The share reveals the shift in the mix, the quantity reveals growth. One alone is not enough."] },
  index: { what: ["إعادة كل سلسلة إلى سنة أساس = 100، لمقارنة ما ارتفع وما انخفض على مقياس واحد.",
                  "Rebasing every series so the base year reads 100, to compare what rose and what fell on one scale."],
           ana: ["مثل تعليم طول الطفل على الحائط كل سنة بدل حفظ الطول بالسنتيمتر.",
                 "Like marking a child's height on a wall each year instead of memorising centimetres."],
           why: ["يجعل سلاسل بأحجام مختلفة قابلة للمقارنة على رسم واحد.",
                 "It makes series of different sizes comparable on one chart."] },
  gap: { what: ["الفرق بين رقمين: بين مصر ومنطقة أخرى، أو بين سنة وأخرى.",
                "The difference between two figures: Egypt and another area, or one year and another."],
         ana: ["مثل المسافة بين سيارتين: المهم ليس موقع كل واحدة، بل هل تقترب المسافة أم تبتعد.",
               "Like the distance between two cars: not each position, but whether the gap is closing or opening."],
         why: ["الفرق يقول هل اقتربت مصر أم ابتعدت، وهو أنفع من رقم منفرد.",
               "The gap says whether Egypt moved closer or further, which is more useful than a lone number."] },
  decade: { what: ["تجميع السلسلة في عقود لمقارنة سرعة التغيّر بين مراحل مختلفة.",
                   "Grouping the series into decades to compare how fast things changed in different periods."],
            ana: ["مثل تقسيم رحلة طويلة إلى محطات لتعرف في أي جزء كنت تسير أسرع.",
                  "Like splitting a long trip into legs to see on which leg you moved faster."],
            why: ["يُظهر أن المعدل لم يكن ثابتاً، وأن العقد الأخير قد يختلف عن الذي قبله.",
                  "It shows the rate was not constant, and that the last decade can differ from the one before."] },
  rank: { what: ["ترتيب المناطق من الأعلى إلى الأدنى في سنة واحدة.",
                 "Ordering areas from highest to lowest in a single year."],
          ana: ["مثل ترتيب الفصل في مادة واحدة: الرقم يقول كم حصلت، والترتيب يقول أين أنت بين الآخرين.",
                "Like a class ranking in one subject: the mark says what you scored, the rank says where you stand."],
          why: ["الترتيب يوضح الموقع النسبي، ولا يقول إن الفرق كبير أو صغير؛ لهذا يُقرأ مع الأرقام.",
                "Rank shows relative position, not whether the gap is big or small; that is why it is read with the numbers."] },
  missing: { what: ["الخلايا التي لا ينشر فيها المصدر رقماً لسنة معينة. البرنامج يعرضها «—» ولا يستكملها.",
                    "Cells where the source publishes no figure for a year. The app shows “—” and never fills them."],
             ana: ["مثل صف حضور مكتوب فيه «غائب» بدل علامة نجاح: الفراغ ليس صفراً.",
                   "Like an attendance row marked “absent” instead of a grade: a blank is not a zero."],
             why: ["الفراغ يؤثر على أي اتجاه محسوب؛ اعتباره صفراً يجعل الرسم يبدو كأن الرقم انهار.",
                   "A blank affects any trend computed over it; treating it as zero would make the chart look like a collapse."] },
  corr: { what: ["هل يتحرك الرقمان معاً أم في اتجاهين متعاكسين؟ هذا وصف للحركة المشتركة، وليس سبباً.",
                 "Do the two figures move together or in opposite directions? This describes shared movement, not cause."],
          ana: ["مثل المظلات المبيعة وأيام المطر: يتحركان معاً، لكن المظلة لا تُنزل المطر.",
                "Like umbrellas sold and rainy days: they move together, but the umbrella does not cause the rain."],
          why: ["الخلط بين التزامن والسببية أشهر خطأ في قراءة الأرقام؛ هذا البرنامج يكتفي بوصف التزامن.",
                "Confusing co-movement with cause is the most common error in reading numbers; this app stops at describing it."] },
  capacity: { what: ["القدرة المركّبة: أقصى ما يمكن أن تولّده المحطات لو عملت بكامل طاقتها طول السنة.",
                    "Installed capacity: the most plants could generate if they ran at full output all year."],
              ana: ["مثل عدد المقاعد في مطعم: يقول كم شخصاً يمكن أن يجلس، لا كم شخصاً جلس فعلاً.",
                    "Like the number of seats in a restaurant: it says how many could sit, not how many did."],
              why: ["الفارق بين القدرة والتوليد يكشف كم تُستخدم المحطات فعلاً، وهو فارق كبير بين الغاز والشمسية.",
                    "The gap between capacity and generation reveals how much plants are actually used, and it differs widely between gas and solar."] },
  intensity: { what: ["كم انبعاثاً يصاحب كل كيلوواط ساعة مولّد. يقيس نظافة المزيج لا حجمه.",
                      "How much emission comes with each kWh generated. It measures the mix's cleanliness, not its size."],
               ana: ["مثل استهلاك البنزين لكل كيلومتر: سيارة كبيرة قد تستهلك أكثر لكل كيلومتر، ولو كانت رحلتها أقصر.",
                     "Like fuel per kilometre: a big car can use more per kilometre even on a shorter trip."],
               why: ["الكثافة تسمح بمقارنة مصر بغيرها دون تأثير حجم الشبكة.",
                     "Intensity lets Egypt be compared with others without the effect of grid size."] },
  scenario: { what: ["حساب نتيجة مستقبلية من رقم مقاس اليوم مضروباً في افتراض تختاره أنت.",
                     "Computing a future result from a figure measured today multiplied by an assumption you choose."],
              ana: ["مثل حساب رصيد الحساب بعد عشر سنوات بمعدل إيداع تختاره: الحساب حساب، والنتيجة تتغير بتغيّر الافتراض.",
                    "Like projecting a balance ten years out at a deposit rate you pick: the arithmetic is arithmetic, and the result moves with the assumption."],
              why: ["المحاكاة توضح أثر الافتراض ولا تتنبأ بالمستقبل؛ كل رقم فيها موسوم بأنه تقدير.",
                    "A simulation shows what the assumption does; it does not predict. Every figure in it is marked a projection."] },
  sens: { what: ["كم تتغير النتيجة عندما يتغير افتراض واحد قليلاً مع تثبيت الباقي.",
                 "How much the result moves when one assumption shifts a little while the rest are held."],
          ana: ["مثل تجربة وصفة بملح أقل أو أكثر لتعرف هل الطعم حساس له.",
                "Like testing a recipe with a little more or less salt to see whether the taste is sensitive to it."],
          why: ["يُظهر أي افتراض يستحق التحقق وأيها لا يغيّر النتيجة كثيراً.",
                "It shows which assumption is worth checking and which barely changes the answer."] },
  identity: { what: ["علاقة حسابية يجب أن تتوافق دائماً، مثل التوليد + صافي الواردات = الطلب.",
                     "An arithmetic relation that must always reconcile, such as generation + net imports = demand."],
              ana: ["مثل مجموع الفاتورة: مجموع البنود يجب أن يساوي الإجمالي المكتوب في الأسفل.",
                    "Like a receipt: the line items must add up to the total printed at the bottom."],
              why: ["التحقق من المتطابقة يكشف خطأ النسخ أو الوحدات قبل أن يُبنى عليه استنتاج.",
                    "Checking the identity catches copying or unit errors before a conclusion rests on them."] },
  limit: { what: ["ما يقيسه المؤشر فعلاً وما لا يقيسه، وحدود المقارنة به.",
                  "What the indicator actually measures and what it leaves out, and the limits of comparing with it."],
           ana: ["مثل وزن الحقيبة لمعرفة ما داخلها: الوزن يقول شيئاً، ولا يقول ما الذي يثقلها.",
                 "Like weighing a bag to know what is in it: the weight says something, not what is inside."],
           why: ["معرفة الحدود تمنع استنتاجاً أكبر من البيانات؛ بعض الأسئلة لا يجيبها هذا المؤشر.",
                 "Knowing the limits stops a conclusion outrunning the data; some questions this indicator cannot answer."] }
};

/* ---------- helpers used by the analyses added in the 104-analysis build ----------
   Kept here so every section file can use them and so their definitions live in
   one place. None of them fills a gap: a null in, a null out. */
function sumSeries(srcs, area, y, m) {
  var s = 0, any = false;
  (srcs || []).forEach(function (k) { var v = V(k, y, m, area); if (v !== null) { s += v; any = true; } });
  return any ? s : null;
}
function pctOf(a, b) { return (a === null || b === null || !b) ? null : a / b * 100; }
function linfit(pts) {
  var n = pts.length;
  if (n < 2) return null;
  var sx = 0, sy = 0, sxx = 0, sxy = 0;
  pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
  var d = n * sxx - sx * sx;
  if (!d) return null;
  var b = (n * sxy - sx * sy) / d;
  return { slope: b, intercept: (sy - b * sx) / n, n: n };
}
function trendOf(src, area, m, y0, y1) {
  var pts = [];
  BROAD.forEach(function (y) {
    if (y >= (y0 || FIRST) && y <= (y1 || LATEST)) {
      var v = V(src, y, m, area);
      if (v !== null) pts.push([y, v]);
    }
  });
  return linfit(pts);
}
function yearsTo(cur, target, ratePct) {
  if (cur === null || target === null || cur <= 0 || target <= 0 || !ratePct) return null;
  if (ratePct > 0 && target <= cur) return 0;
  if (ratePct < 0 && target >= cur) return 0;
  return Math.log(target / cur) / Math.log(1 + ratePct / 100);
}
function needCagr(cur, target, n) {
  return (cur > 0 && target > 0 && n > 0) ? (Math.pow(target / cur, 1 / n) - 1) * 100 : null;
}
function avgOf(list) {
  var s = 0, n = 0;
  list.forEach(function (v) { if (v !== null && v !== undefined && !isNaN(v)) { s += v; n++; } });
  return n ? s / n : null;
}
function medianOf(list) {
  var a = list.filter(function (v) { return v !== null && v !== undefined && !isNaN(v); }).slice().sort(function (x, z) { return x - z; });
  if (!a.length) return null;
  var m = a.length >> 1;
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function countC(pred) {
  var out = [];
  countries().forEach(function (a) { if (pred(a.id)) out.push(a.id); });
  return out;
}
function worldOf(src, y, m) { return V(src, "RG:World", y, m); }
function regionOf(id, src, y, m) { return V(src, id, y, m); }
