/* Section A: Egypt, the foundation (1-10) */
sec("A", "مصر: الأساس", "Egypt: the foundation");

A({
  sec: "A", c: "growth", inds: ["total"], years: [FIRST, LATEST],
  ta: "إجمالي التوليد من " + FIRST + " إلى " + LATEST,
  te: "Total generation from " + FIRST + " to " + LATEST,
  run: function () {
    var a = V("total", FIRST), b = V("total", LATEST);
    if (a === null || b === null) return noData("لا يوجد رقم منشور لإجمالي التوليد في إحدى السنتين.", "No published total generation for one of the two years.");
    var ch = b - a, rel = (b / a - 1) * 100, g = cagrOf(a, b, LATEST - FIRST);
    return {
      figs: [F(t("إجمالي التوليد " + FIRST, "Total generation " + FIRST), a, "TWh", EGY + ".total.g." + FIRST),
             F(t("إجمالي التوليد " + LATEST, "Total generation " + LATEST), b, "TWh", EGY + ".total.g." + LATEST),
             F(t("الزيادة", "Increase"), ch, "TWh"),
             F(t("نسبة الزيادة", "Increase %"), rel, "%"),
             F(t("معدل سنوي مركب", "CAGR"), g, "%")],
      f: t("نسبة الزيادة = (" + fmtM(b, "g") + " ÷ " + fmtM(a, "g") + " − 1) × 100\nالمعدل السنوي المركب = (" + fmtM(b, "g") + " ÷ " + fmtM(a, "g") + ")^(1 ÷ " + (LATEST - FIRST) + ") − 1",
           "Increase % = (" + fmtM(b, "g") + " ÷ " + fmtM(a, "g") + " − 1) × 100\nCAGR = (" + fmtM(b, "g") + " ÷ " + fmtM(a, "g") + ")^(1 ÷ " + (LATEST - FIRST) + ") − 1"),
      as: t("السنتان كما هما في اللقطة، دون تعديل لعدد السكان أو الأسعار.", "Both years as published, with no adjustment for population or prices."),
      cn: t("ارتفع إجمالي التوليد في مصر من " + fmtM(a, "g") + " تيراواط ساعة في " + FIRST + " إلى " + fmtM(b, "g") + " في " + LATEST + "، أي بزيادة " + pct(rel, 0) + " ومعدل سنوي مركب " + pct(g, 1) + " (مؤشر Total generation، " + FIRST + " و" + LATEST + ").",
            "Egypt's total generation rose from " + fmtM(a, "g") + " TWh in " + FIRST + " to " + fmtM(b, "g") + " in " + LATEST + ", an increase of " + pct(rel, 0) + " and a compound rate of " + pct(g, 1) + " a year (indicator Total generation, " + FIRST + " and " + LATEST + ").")
    };
  }
});

A({
  sec: "A", c: "identity", inds: ["total", "demand", "imports"], years: LATEST,
  ta: "الطلب مقابل التوليد: من أين يُغلق الفرق",
  te: "Demand against generation: where the gap goes",
  run: function () {
    var g = V("total", LATEST), d = V("demand", LATEST), im = V("imports", LATEST);
    if (g === null || d === null) return noData("لا يوجد رقم منشور للتوليد أو الطلب في هذه السنة.", "No published generation or demand for this year.");
    var diff = d - g, share = d ? diff / d * 100 : null;
    return {
      figs: [F(t("التوليد " + LATEST, "Generation " + LATEST), g, "TWh", EGY + ".total.g." + LATEST),
             F(t("الطلب " + LATEST, "Demand " + LATEST), d, "TWh", EGY + ".demand.g." + LATEST),
             F(t("صافي الواردات " + LATEST, "Net imports " + LATEST), im, "TWh", EGY + ".imports.g." + LATEST),
             F(t("الطلب ناقص التوليد", "Demand minus generation"), diff, "TWh"),
             F(t("الفرق كنسبة من الطلب", "Gap as a share of demand"), share, "%")],
      f: t("الطلب = التوليد + صافي الواردات\nصافي الواردات = الواردات − الصادرات", "Demand = generation + net imports\nNet imports = imports − exports"),
      as: t("صافي الواردات المنشور هو ما يُستخدم في المتطابقة، لا حساب منفصل.", "The published net-imports figure is used, not a separate calculation."),
      cn: t("في " + LATEST + " بلغ الطلب " + fmtM(d, "g") + " تيراواط ساعة مقابل توليد " + fmtM(g, "g") + "، أي أن الطلب " + (diff < 0 ? "أقل" : "أعلى") + " من التوليد بـ " + fmtM(Math.abs(diff), "g") + " تيراواط ساعة (" + pct(Math.abs(share), 2) + " من الطلب)، وهو ما يعني " + (diff < 0 ? "تصديراً" : "استيراداً") + " صافياً في تلك السنة (مؤشرا Demand وNet imports، " + LATEST + ").",
            "In " + LATEST + " demand was " + fmtM(d, "g") + " TWh against generation of " + fmtM(g, "g") + ", so demand was " + fmtM(Math.abs(diff), "g") + " TWh " + (diff < 0 ? "below" : "above") + " generation (" + pct(Math.abs(share), 2) + " of demand), a net " + (diff < 0 ? "export" : "import") + " that year (indicators Demand and Net imports, " + LATEST + ").")
    };
  }
});

A({
  sec: "A", c: "share", inds: ["total", "gas", "oil", "hydro"], years: [FIRST, LATEST],
  ta: "أكبر مصدر في المزيج: " + FIRST + " و" + LATEST,
  te: "The largest source in the mix: " + FIRST + " and " + LATEST,
  run: function () {
    var m1 = mixOf(EGY, FIRST), m2 = mixOf(EGY, LATEST);
    if (!m1.length || !m2.length) return noData("لا يوجد مزيج منشور في إحدى السنتين.", "No published mix in one of the two years.");
    var top1 = m1[0], top2 = m2[0];
    var s1 = V(top1.src, FIRST, "s"), s2 = V(top2.src, LATEST, "s");
    return {
      figs: [F(t("أكبر مصدر " + FIRST, "Largest source " + FIRST), N(top1.src), "", "", t(fmtM(top1.v, "g") + " تيراواط ساعة", fmtM(top1.v, "g") + " TWh")),
             F(t("حصته " + FIRST, "Its share " + FIRST), s1, "%", EGY + "." + top1.src + ".s." + FIRST),
             F(t("أكبر مصدر " + LATEST, "Largest source " + LATEST), N(top2.src), "", "", t(fmtM(top2.v, "g") + " تيراواط ساعة", fmtM(top2.v, "g") + " TWh")),
             F(t("حصته " + LATEST, "Its share " + LATEST), s2, "%", EGY + "." + top2.src + ".s." + LATEST),
             F(t("عدد المصادر الظاهرة " + LATEST, "Sources present " + LATEST), m2.length, "")],
      f: t("أكبر مصدر = المصدر الأعلى في التوليد (تيراواط ساعة) بين مصادر المزيج المنشورة.\nالحصة = توليد المصدر ÷ إجمالي التوليد × 100",
           "Largest source = the source with the highest published generation (TWh).\nShare = source generation ÷ total generation × 100"),
      as: t("المصادر التي توليدها صفر أو غير منشورة لا تدخل في المقارنة.", "Sources with zero or unpublished generation are left out."),
      cn: t("في " + LATEST + " كان " + N(top2.src) + " أكبر مصدر بـ " + fmtM(top2.v, "g") + " تيراواط ساعة وحصة " + pct(s2, 1) + "، وفي " + FIRST + " كان " + N(top1.src) + " الأكبر بحصة " + pct(s1, 1) + " (مؤشرا Total generation وShare of generation، السنتان " + FIRST + " و" + LATEST + ").",
            "In " + LATEST + " " + N(top2.src) + " was the largest source with " + fmtM(top2.v, "g") + " TWh and a " + pct(s2, 1) + " share; in " + FIRST + " " + N(top1.src) + " was largest with " + pct(s1, 1) + " (indicators Total generation and Share of generation, " + FIRST + " and " + LATEST + ").")
    };
  }
});

A({
  sec: "A", c: "share", inds: ["gas", "fossil", "clean"], years: [FIRST, LATEST],
  ta: "تغيّر الحصص: الغاز والأحفوري والنظيف",
  te: "How the shares moved: gas, fossil, clean",
  run: function () {
    var rows = ["gas", "fossil", "clean"].map(function (s) {
      var a = V(s, FIRST, "s"), b = V(s, LATEST, "s");
      return { s: s, a: a, b: b, d: (a === null || b === null) ? null : b - a };
    });
    var g = rows[0];
    return {
      figs: rows.map(function (r) { return F(N(r.s), r.b, "%", EGY + "." + r.s + ".s." + LATEST, t("من " + fmtM(r.a, "s") + "% في " + FIRST, "from " + fmtM(r.a, "s") + "% in " + FIRST)); }),
      html: tblHtml([t("المصدر", "Source"), FIRST + " %", LATEST + " %", t("الفرق بالنقاط", "Change in pp")],
        rows.map(function (r) {
          return [N(r.s), { num: fmtM(r.a, "s") }, { num: fmtM(r.b, "s") }, { num: (r.d >= 0 ? "+" : "") + fmtM(r.d, "s") }];
        })),
      f: t("الفرق بالنقاط المئوية = الحصة(" + LATEST + ") − الحصة(" + FIRST + ")", "Change in percentage points = share(" + LATEST + ") − share(" + FIRST + ")"),
      as: t("الفرق بالنقاط لا بالنسبة: زيادة من 20% إلى 25% هي 5 نقاط وليست 5%.", "Points, not per cent: going from 20% to 25% is 5 points, not 5%."),
      cn: t("تحركت حصة الغاز من " + pct(g.a, 1) + " في " + FIRST + " إلى " + pct(g.b, 1) + " في " + LATEST + " (" + (g.d >= 0 ? "+" : "") + fmtM(g.d, 1) + " نقطة)، وحصة الوقود الأحفوري كله من " + pct(rows[1].a, 1) + " إلى " + pct(rows[1].b, 1) + "، والحصة النظيفة من " + pct(rows[2].a, 1) + " إلى " + pct(rows[2].b, 1) + " (مؤشر Share of generation، السنتان " + FIRST + " و" + LATEST + ").",
            "Gas's share moved from " + pct(g.a, 1) + " in " + FIRST + " to " + pct(g.b, 1) + " in " + LATEST + " (" + (g.d >= 0 ? "+" : "") + fmtM(g.d, 1) + " points), all fossil from " + pct(rows[1].a, 1) + " to " + pct(rows[1].b, 1) + ", and the clean share from " + pct(rows[2].a, 1) + " to " + pct(rows[2].b, 1) + " (indicator Share of generation, " + FIRST + " and " + LATEST + ").")
    };
  }
});

A({
  sec: "A", c: "decade", inds: ["total"], years: [FIRST, LATEST],
  ta: "نمو التوليد عقداً بعقد",
  te: "Generation growth, decade by decade",
  run: function () {
    var cuts = [FIRST, 2010, 2020, LATEST];
    var rows = [];
    for (var i = 1; i < cuts.length; i++) {
      var a = V("total", cuts[i - 1]), b = V("total", cuts[i]);
      rows.push({ y0: cuts[i - 1], y1: cuts[i], a: a, b: b, cagr: (a && b) ? cagrOf(a, b, cuts[i] - cuts[i - 1]) : null, d: (a !== null && b !== null) ? b - a : null });
    }
    return {
      figs: rows.map(function (r) { return F(r.y0 + "–" + r.y1, r.cagr, "%", "", t("نمو سنوي مركب", "CAGR")); }),
      html: tblHtml([t("الفترة", "Period"), t("من (تيراواط ساعة)", "From (TWh)"), t("إلى (تيراواط ساعة)", "To (TWh)"), t("الزيادة", "Increase"), t("معدل سنوي مركب", "CAGR")],
        rows.map(function (r) {
          return [r.y0 + "–" + r.y1, { num: fmtM(r.a, "g") }, { num: fmtM(r.b, "g") }, { num: (r.d >= 0 ? "+" : "") + fmtM(r.d, "g") }, { num: pct(r.cagr, 1) }];
        })),
      f: t("المعدل السنوي المركب للفترة = (قيمة النهاية ÷ قيمة البداية)^(1 ÷ عدد السنوات) − 1", "Period CAGR = (end ÷ start)^(1 ÷ years) − 1"),
      as: t("الفترات " + cuts.join(" و") + " مقطوعة على حدود عقود ميلادية، لا على أحداث.", "The periods are cut on calendar decades, not on events."),
      cn: t("نما التوليد بمعدل سنوي مركب " + pct(rows[0].cagr, 1) + " في " + rows[0].y0 + "–" + rows[0].y1 + "، و" + pct(rows[1].cagr, 1) + " في " + rows[1].y0 + "–" + rows[1].y1 + "، و" + pct(rows[2].cagr, 1) + " في " + rows[2].y0 + "–" + rows[2].y1 + " (مؤشر Total generation). المعدل لم يكن ثابتاً، والفترة الأخيرة أقصر من عقد كامل.",
            "Generation grew at a compound " + pct(rows[0].cagr, 1) + " in " + rows[0].y0 + "–" + rows[0].y1 + ", " + pct(rows[1].cagr, 1) + " in " + rows[1].y0 + "–" + rows[1].y1 + ", and " + pct(rows[2].cagr, 1) + " in " + rows[2].y0 + "–" + rows[2].y1 + " (indicator Total generation). The rate was not constant, and the last period is shorter than a full decade.")
    };
  }
});

A({
  sec: "A", c: "growth", inds: ["total"], years: [FIRST, LATEST],
  ta: "أسرع سنة وأبطأ سنة في نمو التوليد",
  te: "The fastest and slowest year of generation growth",
  run: function () {
    var s = yoySeries("total", EGY, "g");
    if (s.length < 2) return noData("لا توجد سنتان متتاليتان بقيمتين منشورتين.", "No two consecutive years with published values.");
    var hi = s[0], lo = s[0];
    s.forEach(function (x) { if (x.pct > hi.pct) hi = x; if (x.pct < lo.pct) lo = x; });
    return {
      figs: [F(t("أسرع نمو", "Fastest growth"), hi.pct, "%", "", t("سنة " + hi.y, "year " + hi.y)),
             F(t("أبطأ نمو", "Slowest growth"), lo.pct, "%", "", t("سنة " + lo.y, "year " + lo.y)),
             F(t("عدد السنوات المقاسة", "Years measured"), s.length, "")],
      html: tblHtml([t("السنة", "Year"), t("نمو التوليد %", "Generation growth %")],
        s.slice().sort(function (a, b) { return b.pct - a.pct; }).slice(0, 5).map(function (x) { return [x.y, { num: fmtM(x.pct, "g") + "%" }]; }),
        t("أعلى خمس سنوات نمواً. القائمة كاملة في ملف CSV.", "The five fastest years. The full list is in the CSV export.")),
      f: t("نمو السنة = (توليد السنة ÷ توليد السنة السابقة − 1) × 100", "Year growth = (this year ÷ previous year − 1) × 100"),
      as: t("تُحسب فقط السنوات التي لها رقمان منشوران متتاليان؛ السنة التي بلا رقم تُترك ولا تُقدر.", "Only years with two published consecutive figures are computed; a year without a figure is left out, not estimated."),
      cn: t("أسرع نمو سنوي كان " + pct(hi.pct, 1) + " في " + hi.y + "، وأبطأ نمو " + pct(lo.pct, 1) + " في " + lo.y + " (مؤشر Total generation). الأرقام تصف ما حدث ولا تشرح سببه.",
            "The fastest annual growth was " + pct(hi.pct, 1) + " in " + hi.y + ", the slowest " + pct(lo.pct, 1) + " in " + lo.y + " (indicator Total generation). The figures describe what happened; they do not explain why.")
    };
  }
});

A({
  sec: "A", c: "growth", inds: ["total"], years: [FIRST, LATEST],
  ta: "سنة الذروة وأكبر هبوط",
  te: "The peak year and the largest fall",
  run: function () {
    var mx = maxYear("total", EGY, "g");
    var s = yoySeries("total", EGY, "g");
    var lo = s[0];
    s.forEach(function (x) { if (x.pct < lo.pct) lo = x; });
    var last = V("total", LATEST);
    return {
      figs: [F(t("أعلى توليد", "Highest generation"), mx.v, "TWh", EGY + ".total.g." + mx.y, t("سنة " + mx.y, "year " + mx.y)),
             F(t("توليد " + LATEST, "Generation " + LATEST), last, "TWh", EGY + ".total.g." + LATEST),
             F(t("أكبر هبوط سنوي", "Largest annual fall"), lo.pct, "%", "", t("سنة " + lo.y, "year " + lo.y))],
      f: t("أعلى قيمة في السلسلة المنشورة، وأكبر تغيّر سنوي سالب.", "The highest value in the published series, and the largest negative annual change."),
      as: t("الذروة تعني أعلى رقم منشور، ولا تعني أن ما بعدها انخفاض دائم.", "A peak means the highest published figure; it does not mean everything after it falls."),
      cn: t("أعلى توليد منشور لمصر هو " + fmtM(mx.v, "g") + " تيراواط ساعة في " + mx.y + (mx.y === LATEST ? "، وهي سنة الأساس نفسها" : "") + "، وأكبر هبوط سنوي " + pct(lo.pct, 1) + " في " + lo.y + " (مؤشر Total generation).",
            "Egypt's highest published generation is " + fmtM(mx.v, "g") + " TWh in " + mx.y + (mx.y === LATEST ? ", which is the base year itself" : "") + ", and the largest annual fall is " + pct(lo.pct, 1) + " in " + lo.y + " (indicator Total generation).")
    };
  }
});

A({
  sec: "A", c: "doubling", inds: ["total"], years: [FIRST, LATEST],
  ta: "زمن التضاعف: كم احتاج التوليد أن يتضاعف",
  te: "Doubling time: how long generation took to double",
  run: function () {
    var a = V("total", FIRST), b = V("total", LATEST);
    var g = cagrOf(a, b, LATEST - FIRST), d = dbl(g);
    var hit = null;
    for (var i = 0; i < YEARS.length; i++) {
      var v = V("total", YEARS[i]);
      if (v !== null && a !== null && v >= 2 * a) { hit = { y: YEARS[i], v: v }; break; }
    }
    return {
      figs: [F(t("المعدل السنوي المركب", "CAGR"), g, "%"),
             F(t("زمن التضاعف عند هذا المعدل", "Doubling time at that rate"), d, t("سنة", "years")),
             F(t("أول سنة بلغت ضعف " + FIRST, "First year at twice " + FIRST), hit ? hit.y : null, "", hit ? EGY + ".total.g." + hit.y : "", hit ? t(fmtM(hit.v, "g") + " تيراواط ساعة", fmtM(hit.v, "g") + " TWh") : t("لم تحدث داخل اللقطة", "not reached in the snapshot")),
             F(t("السنوات الفعلية", "Years actually taken"), hit ? hit.y - FIRST : null, t("سنة", "years"))],
      f: t("زمن التضاعف = ln(2) ÷ ln(1 + المعدل)\nالسنة الفعلية = أول سنة يكون فيها التوليد ≥ ضعف قيمة " + FIRST,
           "Doubling time = ln(2) ÷ ln(1 + rate)\nActual year = first year whose generation is at least twice the " + FIRST + " value"),
      as: t("زمن التضاعف يفترض استمرار المعدل نفسه، وهو افتراض حسابي لا توقع.", "Doubling time assumes the same rate continues; that is an arithmetic assumption, not a forecast."),
      cn: t("بمعدل " + pct(g, 1) + " سنوياً يصبح زمن التضاعف " + fmtM(d, 1) + " سنة، والتوليد فعلاً " + (hit ? "بلغ ضعف قيمة " + FIRST + " في " + hit.y + "، أي بعد " + (hit.y - FIRST) + " سنة" : "لم يبلغ ضعف قيمة " + FIRST + " داخل اللقطة") + " (مؤشر Total generation).",
            "At " + pct(g, 1) + " a year the doubling time is " + fmtM(d, 1) + " years, and generation actually " + (hit ? "reached twice the " + FIRST + " value in " + hit.y + ", after " + (hit.y - FIRST) + " years" : "did not reach twice the " + FIRST + " value within the snapshot") + " (indicator Total generation).")
    };
  }
});

A({
  sec: "A", c: "index", inds: ["total", "gas", "clean", "windsolar"], years: [FIRST, LATEST],
  ta: "مقياس " + FIRST + " = 100: ماذا كبر وماذا لم يكبر",
  te: "Index " + FIRST + " = 100: what grew and what did not",
  run: function () {
    var srcs = ["total", "gas", "clean", "hydro", "windsolar"];
    var rows = srcs.map(function (s) {
      var a = V(s, FIRST), b = V(s, LATEST);
      return { s: s, a: a, b: b, idx: (a && b !== null) ? b / a * 100 : null };
    });
    return {
      figs: rows.map(function (r) { return F(N(r.s), r.idx, "", "", t("من " + fmtM(r.a, "g") + " إلى " + fmtM(r.b, "g") + " تيراواط ساعة", "from " + fmtM(r.a, "g") + " to " + fmtM(r.b, "g") + " TWh")); }),
      html: tblHtml([t("المصدر", "Source"), FIRST + " (TWh)", LATEST + " (TWh)", t("المقياس (" + FIRST + " = 100)", "Index (" + FIRST + " = 100)")],
        rows.map(function (r) { return [N(r.s), { num: fmtM(r.a, "g") }, { num: fmtM(r.b, "g") }, { num: fmtM(r.idx, 0) }]; })),
      f: t("المقياس = قيمة " + LATEST + " ÷ قيمة " + FIRST + " × 100", "Index = " + LATEST + " value ÷ " + FIRST + " value × 100"),
      as: t("السنة الأساس " + FIRST + "، وكل مصدر على حدة، دون تعديل للتضخم أو السكان.", "Base year " + FIRST + ", each source on its own, with no inflation or population adjustment."),
      cn: t("بين " + FIRST + " و" + LATEST + " صار إجمالي التوليد " + fmtM(rows[0].idx, 0) + " مقابل " + fmtM(rows[1].idx, 0) + " للغاز و" + fmtM(rows[2].idx, 0) + " للنظيف و" + fmtM(rows[4].idx, 0) + " للرياح والشمسية، على أساس " + FIRST + " = 100 (مؤشر Total generation لكل مصدر).",
            "Between " + FIRST + " and " + LATEST + " total generation stood at " + fmtM(rows[0].idx, 0) + ", gas at " + fmtM(rows[1].idx, 0) + ", clean at " + fmtM(rows[2].idx, 0) + " and wind plus solar at " + fmtM(rows[4].idx, 0) + ", on a " + FIRST + " = 100 base (indicator Total generation per source).")
    };
  }
});

A({
  sec: "A", c: "share", inds: ["total", "gas", "oil", "hydro", "solar", "wind"], years: [FIRST, LATEST],
  ta: "المزيج كاملاً: " + FIRST + " مقابل " + LATEST,
  te: "The whole mix: " + FIRST + " against " + LATEST,
  run: function () {
    var srcs = ["gas", "oil", "coal", "hydro", "solar", "wind", "bio", "nuclear"];
    var rows = srcs.map(function (s) {
      var a = V(s, FIRST, "g"), b = V(s, LATEST, "g");
      var sa = V(s, FIRST, "s"), sb = V(s, LATEST, "s");
      return { s: s, a: a, b: b, sa: sa, sb: sb, d: (a !== null && b !== null) ? b - a : null };
    });
    var shown = rows.filter(function (r) { return (r.a !== null && r.a > 0) || (r.b !== null && r.b > 0); });
    return {
      figs: [F(t("عدد المصادر " + FIRST, "Sources in " + FIRST), shown.filter(function (r) { return r.a > 0; }).length, ""),
             F(t("عدد المصادر " + LATEST, "Sources in " + LATEST), shown.filter(function (r) { return r.b > 0; }).length, ""),
             F(t("إجمالي " + LATEST, "Total " + LATEST), V("total", LATEST), "TWh", EGY + ".total.g." + LATEST)],
      html: tblHtml([t("المصدر", "Source"), FIRST + " TWh", FIRST + " %", LATEST + " TWh", LATEST + " %", t("الفرق TWh", "Change TWh")],
        shown.map(function (r) {
          return [N(r.s), r.a === null ? { miss: 1 } : { num: fmtM(r.a, "g") }, r.sa === null ? { miss: 1 } : { num: fmtM(r.sa, "s") },
            r.b === null ? { miss: 1 } : { num: fmtM(r.b, "g") }, r.sb === null ? { miss: 1 } : { num: fmtM(r.sb, "s") },
            r.d === null ? { miss: 1 } : { num: (r.d >= 0 ? "+" : "") + fmtM(r.d, "g") }];
        })),
      f: t("لكل مصدر: التوليد (تيراواط ساعة) والحصة (%)، والفرق = قيمة " + LATEST + " − قيمة " + FIRST + ".", "Per source: generation (TWh) and share (%), with the change = " + LATEST + " value − " + FIRST + " value."),
      as: t("الفحم والنووي لا يظهران إذا كان توليدهما صفراً أو غير منشور في السنتين.", "Coal and nuclear are absent where their generation is zero or unpublished in both years."),
      cn: t("في " + LATEST + " ظهر في المزيج المصري " + shown.filter(function (r) { return r.b > 0; }).length + " مصادر فقط، أكبرها " + N(shown.filter(function (r) { return r.b > 0; }).sort(function (a, b) { return b.b - a.b; })[0].s) + ". الفحم والنووي لم يكونا ضمن المزيج المنشور في أي من السنتين (مؤشرا Total generation وShare of generation).",
            "Egypt's published mix in " + LATEST + " contains only " + shown.filter(function (r) { return r.b > 0; }).length + " sources, the largest being " + N(shown.filter(function (r) { return r.b > 0; }).sort(function (a, b) { return b.b - a.b; })[0].s) + ". Coal and nuclear were not part of the published mix in either year (indicators Total generation and Share of generation).")
    };
  }
});
