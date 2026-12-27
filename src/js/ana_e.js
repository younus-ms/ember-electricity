/* Section E: capacity against generation (41-50) */
sec("E", "القدرة مقابل التوليد", "Capacity against generation");

A({
  sec: "E", c: "capacity", inds: ["total"], years: [FIRST, LATEST],
  ta: "القدرة المركّبة: من " + FIRST + " إلى " + LATEST,
  te: "Installed capacity: " + FIRST + " to " + LATEST,
  run: function () {
    var a = V("total", FIRST, "c"), b = V("total", LATEST, "c");
    return {
      figs: [F(t("القدرة " + FIRST, "Capacity " + FIRST), a, "GW", EGY + ".total.c." + FIRST),
             F(t("القدرة " + LATEST, "Capacity " + LATEST), b, "GW", EGY + ".total.c." + LATEST),
             F(t("الزيادة", "Increase"), b - a, "GW"),
             F(t("مضاعفات النمو", "Growth multiple"), a ? b / a : null, "×")],
      f: t("الفرق = قدرة " + LATEST + " − قدرة " + FIRST + ". المضاعفات = النسبة بينهما.", "Change = " + LATEST + " capacity − " + FIRST + " capacity. Multiple = the ratio between them."),
      as: t("القدرة كما تنشرها إمبر لآخر لحظة في السنة، وليست متوسطاً سنوياً.", "Capacity as Ember publishes it for the year, not an annual average."),
      cn: t("ارتفعت القدرة المركّبة في مصر من " + fmtM(a, "c") + " جيجاواط في " + FIRST + " إلى " + fmtM(b, "c") + " في " + LATEST + "، أي " + fmtM(a ? b / a : null, 1) + " ضعف (مؤشر Capacity).",
            "Egypt's installed capacity rose from " + fmtM(a, "c") + " GW in " + FIRST + " to " + fmtM(b, "c") + " in " + LATEST + ", " + fmtM(a ? b / a : null, 1) + " times as much (indicator Capacity).")
    };
  }
});

A({
  sec: "E", c: "capacity", inds: ["fossil", "clean"], years: [LATEST],
  ta: "القدرة: كم منها أحفوري وكم نظيف؟",
  te: "Capacity: how much is fossil, how much clean?",
  run: function () {
    var tot = V("total", LATEST, "c"), fo = V("fossil", LATEST, "c"), cl = V("clean", LATEST, "c");
    return {
      figs: [F(t("إجمالي القدرة", "Total capacity"), tot, "GW", EGY + ".total.c." + LATEST),
             F(t("قدرة أحفورية", "Fossil capacity"), fo, "GW", EGY + ".fossil.c." + LATEST),
             F(t("حصة الأحفوري من القدرة", "Fossil share of capacity"), tot ? fo / tot * 100 : null, "%"),
             F(t("قدرة نظيفة", "Clean capacity"), cl, "GW", EGY + ".clean.c." + LATEST),
             F(t("حصة النظيف من القدرة", "Clean share of capacity"), tot ? cl / tot * 100 : null, "%")],
      f: t("الحصة = قدرة النوع ÷ إجمالي القدرة × 100.", "Share = that kind's capacity ÷ total capacity × 100."),
      as: t("القدرة النظيفة في مصر متجددة فقط في هذه السنة (لا نووي منشور).", "Clean capacity in Egypt is renewables only this year (no published nuclear)."),
      cn: t("من " + fmtM(tot, "c") + " جيجاواط قدرة في " + LATEST + "، " + pct(tot ? fo / tot * 100 : null, 1) + " أحفورية و" + pct(tot ? cl / tot * 100 : null, 1) + " نظيفة (مؤشر Capacity).",
            "Of " + fmtM(tot, "c") + " GW of capacity in " + LATEST + ", " + pct(tot ? fo / tot * 100 : null, 1) + " is fossil and " + pct(tot ? cl / tot * 100 : null, 1) + " clean (indicator Capacity).")
    };
  }
});

A({
  sec: "E", c: "capacity", inds: ["total"], years: [FIRST, LATEST],
  ta: "الاستفادة الضمنية من القدرة الكلية",
  te: "Implied utilisation of the whole fleet",
  run: function () {
    var c0 = cf("total", EGY, FIRST), c1 = cf("total", EGY, LATEST);
    return {
      figs: [F(t("الاستفادة " + FIRST, "Utilisation " + FIRST), c0, "%"),
             F(t("الاستفادة " + LATEST, "Utilisation " + LATEST), c1, "%"),
             F(t("الفرق", "Change"), c1 - c0, t("نقطة", "pp")),
             F(t("القدرة " + LATEST, "Capacity " + LATEST), V("total", LATEST, "c"), "GW", EGY + ".total.c." + LATEST)],
      f: t("الاستفادة % = التوليد (تيراواط ساعة) ÷ (القدرة (جيجاواط) × 8.76)", "Utilisation % = generation (TWh) ÷ (capacity (GW) × 8.76)"),
      as: t("الحساب يفترض قدرة ثابتة طول السنة، والقدرة المنشورة لآخر السنة؛ فهي استفادة تقريبية لا معدل تشغيل فعلي.", "The calculation assumes constant capacity through the year and uses year-end capacity, so it is an approximate utilisation, not an actual operating rate."),
      cn: t("الاستفادة الضمنية من كل القدرة كانت " + pct(c0, 1) + " في " + FIRST + " و" + pct(c1, 1) + " في " + LATEST + " (مؤشرا Total generation وCapacity). أي أن كل جيجاواط مركّب يعمل الآن " + (c1 < c0 ? "أقل" : "أكثر") + " ساعات مما كان.",
            "Implied utilisation of the whole fleet was " + pct(c0, 1) + " in " + FIRST + " and " + pct(c1, 1) + " in " + LATEST + " (indicators Total generation and Capacity), so each installed GW now works " + (c1 < c0 ? "fewer" : "more") + " hours than before.")
    };
  }
});

A({
  sec: "E", c: "capacity", inds: ["gas"], years: [FIRST, LATEST],
  ta: "الاستفادة من قدرة الغاز",
  te: "Utilisation of gas capacity",
  run: function () {
    var c0 = cf("gas", EGY, FIRST), c1 = cf("gas", EGY, LATEST);
    return {
      figs: [F(t("الاستفادة " + FIRST, "Utilisation " + FIRST), c0, "%"),
             F(t("الاستفادة " + LATEST, "Utilisation " + LATEST), c1, "%"),
             F(t("قدرة الغاز " + LATEST, "Gas capacity " + LATEST), V("gas", LATEST, "c"), "GW", EGY + ".gas.c." + LATEST),
             F(t("توليد الغاز " + LATEST, "Gas generation " + LATEST), V("gas", LATEST, "g"), "TWh", EGY + ".gas.g." + LATEST)],
      f: t("الاستفادة % = توليد الغاز (تيراواط ساعة) ÷ (قدرة الغاز (جيجاواط) × 8.76)", "Utilisation % = gas generation (TWh) ÷ (gas capacity (GW) × 8.76)"),
      as: t("إمبر تنبه أن تقسيم قدرة الغاز والوقود السائل في مصر قد يكون غير دقيق بسبب المحطات المشتركة.", "Ember warns that Egypt's gas and oil capacity split may be imprecise because plants co-fire both."),
      cn: t("الاستفادة الضمنية من قدرة الغاز " + pct(c1, 1) + " في " + LATEST + " مقابل " + pct(c0, 1) + " في " + FIRST + " (مؤشرا Gas وCapacity). الغاز يعمل " + (c1 > 50 ? "نصف الوقت تقريباً أو أكثر" : "جزءاً من الوقت") + "، وهو ما يتسق مع كونه مصدر التحميل الأساسي.",
            "Implied utilisation of gas capacity is " + pct(c1, 1) + " in " + LATEST + " against " + pct(c0, 1) + " in " + FIRST + " (indicators Gas and Capacity). Gas runs " + (c1 > 50 ? "about half the time or more" : "part of the time") + ", consistent with being the main load-following source.")
    };
  }
});

A({
  sec: "E", c: "capacity", inds: ["solar", "wind"], years: [LATEST],
  ta: "الاستفادة من قدرة الشمسية والرياح",
  te: "Utilisation of solar and wind capacity",
  run: function () {
    var s = cf("solar", EGY, LATEST), w = cf("wind", EGY, LATEST);
    return {
      figs: [F(t("شمسية", "Solar"), s, "%"),
             F(t("رياح", "Wind"), w, "%"),
             F(t("قدرة شمسية", "Solar capacity"), V("solar", LATEST, "c"), "GW", EGY + ".solar.c." + LATEST),
             F(t("قدرة رياح", "Wind capacity"), V("wind", LATEST, "c"), "GW", EGY + ".wind.c." + LATEST),
             F(t("توليد شمسي", "Solar generation"), V("solar", LATEST, "g"), "TWh", EGY + ".solar.g." + LATEST),
             F(t("توليد رياح", "Wind generation"), V("wind", LATEST, "g"), "TWh", EGY + ".wind.g." + LATEST)],
      f: t("الاستفادة % = التوليد ÷ (القدرة × 8.76).", "Utilisation % = generation ÷ (capacity × 8.76)."),
      as: t("الشمسية والرياح تعملان عندما تسمح الشمس والرياح، فانخفاض الرقم متوقع وليس عيباً تشغيلياً.", "Solar and wind run when the sun and wind allow, so a low figure is expected, not a fault."),
      cn: t("الاستفادة الضمنية من قدرة الشمسية " + pct(s, 1) + " ومن الرياح " + pct(w, 1) + " في " + LATEST + "، مقابل " + pct(cf("gas", EGY, LATEST), 1) + " للغاز (مؤشرات Solar وWind وGas مع Capacity). الشمس والرياح لا تعملان طول اليوم، والقدرة المنشورة آخر السنة قد تكون أكبر من متوسطها خلالها.",
            "Implied utilisation is " + pct(s, 1) + " for solar capacity and " + pct(w, 1) + " for wind in " + LATEST + ", against " + pct(cf("gas", EGY, LATEST), 1) + " for gas (indicators Solar, Wind and Gas with Capacity). The sun and wind do not work all day, and year-end capacity can exceed the year's average.")
    };
  }
});

A({
  sec: "E", c: "capacity", inds: ["hydro"], years: [FIRST, LATEST],
  ta: "الاستفادة من قدرة المائية",
  te: "Utilisation of hydro capacity",
  run: function () {
    var c0 = cf("hydro", EGY, FIRST), c1 = cf("hydro", EGY, LATEST);
    return {
      figs: [F(t("الاستفادة " + FIRST, "Utilisation " + FIRST), c0, "%"),
             F(t("الاستفادة " + LATEST, "Utilisation " + LATEST), c1, "%"),
             F(t("قدرة مائية " + LATEST, "Hydro capacity " + LATEST), V("hydro", LATEST, "c"), "GW", EGY + ".hydro.c." + LATEST)],
      f: t("الاستفادة % = التوليد المائي ÷ (القدرة المائية × 8.76).", "Utilisation % = hydro generation ÷ (hydro capacity × 8.76)."),
      as: t("المائية في مصر مرتبطة بتصريف السد العالي، والبرنامج لا يقرأ سياسة التصريف.", "Egypt's hydro depends on High Dam releases; the app does not read release policy."),
      cn: t("الاستفادة الضمنية من قدرة المائية " + pct(c1, 1) + " في " + LATEST + " مقابل " + pct(c0, 1) + " في " + FIRST + " (مؤشرا Hydro وCapacity). القدرة شبه ثابتة، والاستفادة تتغير بتغير التوليد.",
            "Implied utilisation of hydro capacity is " + pct(c1, 1) + " in " + LATEST + " against " + pct(c0, 1) + " in " + FIRST + " (indicators Hydro and Capacity). Capacity is nearly flat; utilisation moves with generation.")
    };
  }
});

A({
  sec: "E", c: "capacity", inds: ["gas", "solar", "wind", "hydro"], years: [2015, LATEST],
  ta: "القدرة المضافة منذ 2015، مصدراً بمصدر",
  te: "Capacity added since 2015, source by source",
  run: function () {
    var srcs = ["gas", "oil", "coal", "hydro", "solar", "wind", "bio"];
    var rows = srcs.map(function (s) {
      var a = V(s, 2015, "c"), b = V(s, LATEST, "c");
      return { s: s, a: a, b: b, d: (a !== null && b !== null) ? b - a : null };
    });
    var pos = rows.filter(function (r) { return r.d !== null && r.d > 0; }).sort(function (x, z) { return z.d - x.d; });
    return {
      figs: pos.slice(0, 4).map(function (r) { return F(N(r.s), r.d, "GW", "", t("من " + fmtM(r.a, "c") + " إلى " + fmtM(r.b, "c") + " جيجاواط", "from " + fmtM(r.a, "c") + " to " + fmtM(r.b, "c") + " GW")); }),
      html: tblHtml([t("المصدر", "Source"), "2015 (GW)", LATEST + " (GW)", t("المضاف", "Added")],
        rows.map(function (r) {
          return [N(r.s), r.a === null ? { miss: 1 } : { num: fmtM(r.a, "c") }, r.b === null ? { miss: 1 } : { num: fmtM(r.b, "c") },
            r.d === null ? { miss: 1 } : { num: (r.d >= 0 ? "+" : "") + fmtM(r.d, "c") }];
        })),
      f: t("المضاف = قدرة " + LATEST + " − قدرة 2015، لكل مصدر.", "Added = " + LATEST + " capacity − 2015 capacity, per source."),
      as: t("الزيادة قد تشمل إحلال محطات لا إضافة صافية، والبيانات لا تفصل بينهما.", "An increase can include replacement rather than net addition; the data does not separate the two."),
      cn: t("منذ 2015 أضافت مصر " + fmtM(pos[0].d, "c") + " جيجاواط من " + N(pos[0].s) + (pos[1] ? " و" + fmtM(pos[1].d, "c") + " من " + N(pos[1].s) : "") + (pos[2] ? " و" + fmtM(pos[2].d, "c") + " من " + N(pos[2].s) : "") + " (مؤشر Capacity لكل مصدر).",
            "Since 2015 Egypt added " + fmtM(pos[0].d, "c") + " GW of " + N(pos[0].s) + (pos[1] ? ", " + fmtM(pos[1].d, "c") + " of " + N(pos[1].s) : "") + (pos[2] ? " and " + fmtM(pos[2].d, "c") + " of " + N(pos[2].s) : "") + " (indicator Capacity per source).")
    };
  }
});

A({
  sec: "E", c: "capacity", inds: ["gas"], years: [FIRST, LATEST],
  ta: "الغاز: هل نمت القدرة أسرع من التوليد؟",
  te: "Gas: did capacity grow faster than generation?",
  run: function () {
    var c0 = V("gas", FIRST, "c"), c1 = V("gas", LATEST, "c"), g0 = V("gas", FIRST), g1 = V("gas", LATEST);
    var gc = cagrOf(c0, c1, LATEST - FIRST), gg = cagrOf(g0, g1, LATEST - FIRST);
    return {
      figs: [F(t("نمو قدرة الغاز", "Gas capacity growth"), gc, "%"),
             F(t("نمو توليد الغاز", "Gas generation growth"), gg, "%"),
             F(t("الفرق", "Difference"), gc - gg, t("نقطة", "pp")),
             F(t("قدرة الغاز " + LATEST, "Gas capacity " + LATEST), c1, "GW", EGY + ".gas.c." + LATEST)],
      f: t("المعدل السنوي المركب لكل سلسلة، ثم الفرق بينهما.", "A CAGR for each series, then the difference."),
      as: t("القدرة والتوليد وحدتان مختلفتان، والمقارنة بين معدلي نموهما لا بين قيمتيهما.", "Capacity and generation are different units; the comparison is between their growth rates, not their values."),
      cn: t("نمت قدرة الغاز بمعدل " + pct(gc, 1) + " سنوياً وتوليده بمعدل " + pct(gg, 1) + " بين " + FIRST + " و" + LATEST + ". " + (gc > gg ? "القدرة نمت أسرع، أي أن الاستفادة من كل جيجاواط انخفضت." : "التوليد نما أسرع، أي أن الاستفادة من كل جيجاواط ارتفعت.") + " (مؤشرا Gas وCapacity).",
            "Gas capacity grew " + pct(gc, 1) + " a year and gas generation " + pct(gg, 1) + " between " + FIRST + " and " + LATEST + ". " + (gc > gg ? "Capacity grew faster, so utilisation per GW fell." : "Generation grew faster, so utilisation per GW rose.") + " (indicators Gas and Capacity).")
    };
  }
});

A({
  sec: "E", c: "capacity", inds: ["total"], years: [FIRST, LATEST],
  ta: "أكبر إضافة سنوية للقدرة",
  te: "The largest annual capacity addition",
  run: function () {
    var best = null;
    for (var i = 1; i < YEARS.length; i++) {
      var a = V("total", YEARS[i - 1], "c"), b = V("total", YEARS[i], "c");
      if (a === null || b === null) continue;
      var d = b - a;
      if (!best || d > best.d) best = { y: YEARS[i], d: d, a: a, b: b };
    }
    return {
      figs: [F(t("أكبر إضافة", "Largest addition"), best ? best.d : null, "GW", "", best ? t("سنة " + best.y, "year " + best.y) : ""),
             F(t("القدرة قبلها", "Capacity before"), best ? best.a : null, "GW"),
             F(t("القدرة بعدها", "Capacity after"), best ? best.b : null, "GW"),
             F(t("نسبة الزيادة", "Increase %"), best && best.a ? best.d / best.a * 100 : null, "%")],
      f: t("أكبر فرق بين قدرة سنة والسنة السابقة، في سلسلة القدرة الكلية.", "The largest year-on-year difference in the total capacity series."),
      as: t("سنة واحدة قد تجمع تشغيل محطات بدأت قبلها؛ البرنامج لا يعرف تواريخ الإنشاء.", "A single year can include plants commissioned earlier; the app does not know construction dates."),
      cn: t("أكبر إضافة سنوية للقدرة كانت " + (best ? fmtM(best.d, "c") + " جيجاواط في " + best.y + "، رفعت القدرة من " + fmtM(best.a, "c") + " إلى " + fmtM(best.b, "c") : "—") + " (مؤشر Capacity).",
            "The largest annual capacity addition was " + (best ? fmtM(best.d, "c") + " GW in " + best.y + ", lifting capacity from " + fmtM(best.a, "c") + " to " + fmtM(best.b, "c") : "—") + " (indicator Capacity).")
    };
  }
});

A({
  sec: "E", c: "capacity", inds: ["solar", "total"], years: [LATEST],
  ta: "الشمسية: حصة من القدرة أكبر من حصتها من التوليد",
  te: "Solar: a bigger share of capacity than of generation",
  run: function () {
    var cs = V("solar", LATEST, "c"), ct = V("total", LATEST, "c"), gs = V("solar", LATEST, "g"), gt = V("total", LATEST, "g");
    var sc = ct ? cs / ct * 100 : null, sg = gt ? gs / gt * 100 : null;
    return {
      figs: [F(t("حصة الشمسية من القدرة", "Solar share of capacity"), sc, "%"),
             F(t("حصة الشمسية من التوليد", "Solar share of generation"), sg, "%"),
             F(t("الفجوة", "Gap"), sc - sg, t("نقطة", "pp")),
             F(t("قدرة شمسية", "Solar capacity"), cs, "GW", EGY + ".solar.c." + LATEST),
             F(t("توليد شمسي", "Solar generation"), gs, "TWh", EGY + ".solar.g." + LATEST)],
      f: t("حصة القدرة = قدرة الشمسية ÷ إجمالي القدرة × 100\nحصة التوليد = توليد الشمسية ÷ إجمالي التوليد × 100", "Capacity share = solar capacity ÷ total capacity × 100\nGeneration share = solar generation ÷ total generation × 100"),
      as: t("الفجوة طبيعية لأي مصدر متقطع، ولا تعني خطأً في البيانات.", "The gap is normal for an intermittent source and does not mean the data is wrong."),
      cn: t("الشمسية تمثل " + pct(sc, 1) + " من القدرة و" + pct(sg, 1) + " من التوليد في " + LATEST + "، بفجوة " + fmtM(sc - sg, 1) + " نقطة (مؤشرا Solar وCapacity). الفجوة سببها أن الشمسية لا تولّد طول اليوم.",
            "Solar is " + pct(sc, 1) + " of capacity and " + pct(sg, 1) + " of generation in " + LATEST + ", a gap of " + fmtM(sc - sg, 1) + " points (indicators Solar and Capacity). The gap exists because solar does not generate all day.")
    };
  }
});
