/* Section C: renewables (21-30) */
sec("C", "الكهرباء المتجددة", "Renewable electricity");

A({
  sec: "C", c: "share", inds: ["hydro", "total"], years: [FIRST, LATEST],
  ta: "المائية: كمية ثابتة وحصة هابطة",
  te: "Hydro: a steady quantity, a falling share",
  run: function () {
    var a = V("hydro", FIRST), b = V("hydro", LATEST);
    var sa = V("hydro", FIRST, "s"), sb = V("hydro", LATEST, "s");
    var mx = maxYear("hydro", EGY, "g"), mn = minYear("hydro", EGY, "g");
    return {
      figs: [F(t("مائية " + FIRST, "Hydro " + FIRST), a, "TWh", EGY + ".hydro.g." + FIRST),
             F(t("مائية " + LATEST, "Hydro " + LATEST), b, "TWh", EGY + ".hydro.g." + LATEST),
             F(t("الحصة " + FIRST, "Share " + FIRST), sa, "%", EGY + ".hydro.s." + FIRST),
             F(t("الحصة " + LATEST, "Share " + LATEST), sb, "%", EGY + ".hydro.s." + LATEST),
             F(t("الفرق بالنقاط", "Change in points"), sb - sa, t("نقطة", "pp"))],
      f: t("الفرق في الحصة = الحصة(" + LATEST + ") − الحصة(" + FIRST + "). الفرق في الكمية = القيمة(" + LATEST + ") − القيمة(" + FIRST + ").",
           "Share change = share(" + LATEST + ") − share(" + FIRST + "). Quantity change = value(" + LATEST + ") − value(" + FIRST + ")."),
      as: t("المائية تتأثر بالمياه المتاحة، والبرنامج لا يفسر سبب أي تغير سنوي.", "Hydro depends on available water; the app does not explain any single year's change."),
      cn: t("توليد المائية تحرك من " + fmtM(a, "g") + " تيراواط ساعة في " + FIRST + " إلى " + fmtM(b, "g") + " في " + LATEST + "، أي تغيّر " + fmtM(b - a, "g") + " تيراواط ساعة، لكن حصته من المزيج هبطت من " + pct(sa, 1) + " إلى " + pct(sb, 1) + " لأن الشبكة كبرت أسرع (مؤشر Hydro).",
            "Hydro generation moved from " + fmtM(a, "g") + " TWh in " + FIRST + " to " + fmtM(b, "g") + " in " + LATEST + ", a change of " + fmtM(b - a, "g") + " TWh, but its share of the mix fell from " + pct(sa, 1) + " to " + pct(sb, 1) + " because the grid grew faster (indicator Hydro).")
    };
  }
});

A({
  sec: "C", c: "growth", inds: ["solar"], years: [FIRST, LATEST],
  ta: "الشمسية: من أول كيلوواط إلى اليوم",
  te: "Solar: from the first kilowatt-hour to today",
  run: function () {
    var first = firstAbove("solar", EGY, 0, "g");
    var b = V("solar", LATEST), s15 = V("solar", 2015);
    var sb = V("solar", LATEST, "s");
    return {
      figs: [F(t("أول سنة بتوليد شمسي", "First year with solar"), first ? first.y : null, "", "", first ? t(fmtM(first.v, "g") + " تيراواط ساعة", fmtM(first.v, "g") + " TWh") : ""),
             F(t("شمسية " + LATEST, "Solar " + LATEST), b, "TWh", EGY + ".solar.g." + LATEST),
             F(t("شمسية 2015", "Solar 2015"), s15, "TWh", EGY + ".solar.g.2015"),
             F(t("الحصة " + LATEST, "Share " + LATEST), sb, "%", EGY + ".solar.s." + LATEST),
             F(t("مضاعفات النمو منذ 2015", "Growth multiple since 2015"), (s15 && b) ? b / s15 : null, "×")],
      f: t("مضاعفات النمو = قيمة " + LATEST + " ÷ قيمة 2015.", "Growth multiple = " + LATEST + " value ÷ 2015 value."),
      as: t("الشمسية تشمل الخلايا على الأسطح حيث تتوفر في بيانات إمبر.", "Solar includes rooftop generation where Ember's data covers it."),
      cn: t("أول سنة ظهر فيها توليد شمسي منشور لمصر هي " + (first ? first.y : "—") + "، وبلغ التوليد " + fmtM(b, "g") + " تيراواط ساعة في " + LATEST + " بحصة " + pct(sb, 1) + "، أي " + fmtM((s15 && b) ? b / s15 : null, 1) + " ضعف قيمة 2015 (مؤشر Solar).",
            "The first year with published solar generation for Egypt is " + (first ? first.y : "—") + "; generation reached " + fmtM(b, "g") + " TWh in " + LATEST + " at a " + pct(sb, 1) + " share, " + fmtM((s15 && b) ? b / s15 : null, 1) + " times the 2015 value (indicator Solar).")
    };
  }
});

A({
  sec: "C", c: "growth", inds: ["wind"], years: [FIRST, LATEST],
  ta: "الرياح: من " + FIRST + " إلى " + LATEST,
  te: "Wind: from " + FIRST + " to " + LATEST,
  run: function () {
    var a = V("wind", FIRST), b = V("wind", LATEST), sb = V("wind", LATEST, "s");
    var one = firstAbove("wind", EGY, 1, "g");
    return {
      figs: [F(t("رياح " + FIRST, "Wind " + FIRST), a, "TWh", EGY + ".wind.g." + FIRST),
             F(t("رياح " + LATEST, "Wind " + LATEST), b, "TWh", EGY + ".wind.g." + LATEST),
             F(t("الحصة " + LATEST, "Share " + LATEST), sb, "%", EGY + ".wind.s." + LATEST),
             F(t("أول سنة تجاوزت 1 تيراواط ساعة", "First year above 1 TWh"), one ? one.y : null, "", "", one ? t(fmtM(one.v, "g") + " تيراواط ساعة", fmtM(one.v, "g") + " TWh") : ""),
             F(t("مضاعفات النمو", "Growth multiple"), a ? b / a : null, "×")],
      f: t("مضاعفات النمو = قيمة " + LATEST + " ÷ قيمة " + FIRST + ".", "Growth multiple = " + LATEST + " value ÷ " + FIRST + " value."),
      as: t("لا يفصل البرنامج بين رياح برية وبحرية؛ إمبر تجمعهما في سلسلة واحدة.", "The app does not split onshore from offshore; Ember publishes one wind series."),
      cn: t("ارتفع توليد الرياح من " + fmtM(a, "g") + " تيراواط ساعة في " + FIRST + " إلى " + fmtM(b, "g") + " في " + LATEST + "، أي " + fmtM(a ? b / a : null, 0) + " ضعف، وبحصة " + pct(sb, 1) + " من التوليد (مؤشر Wind).",
            "Wind generation rose from " + fmtM(a, "g") + " TWh in " + FIRST + " to " + fmtM(b, "g") + " in " + LATEST + ", " + fmtM(a ? b / a : null, 0) + " times as much, at a " + pct(sb, 1) + " share of generation (indicator Wind).")
    };
  }
});

A({
  sec: "C", c: "share", inds: ["windsolar"], years: [FIRST, LATEST],
  ta: "الرياح والشمسية معاً: متى تجاوزتا 1% و5%؟",
  te: "Wind and solar together: when did they pass 1% and 5%?",
  run: function () {
    var one = firstAbove("windsolar", EGY, 1, "s"), five = firstAbove("windsolar", EGY, 5, "s");
    var b = V("windsolar", LATEST, "s"), g = V("windsolar", LATEST, "g");
    return {
      figs: [F(t("الحصة " + LATEST, "Share " + LATEST), b, "%", EGY + ".windsolar.s." + LATEST),
             F(t("التوليد " + LATEST, "Generation " + LATEST), g, "TWh", EGY + ".windsolar.g." + LATEST),
             F(t("تجاوزت 1%", "Passed 1%"), one ? one.y : null, "", "", one ? t("بحصة " + fmtM(one.v, "s") + "%", "at " + fmtM(one.v, "s") + "%") : ""),
             F(t("تجاوزت 5%", "Passed 5%"), five ? five.y : null, "", "", five ? t("بحصة " + fmtM(five.v, "s") + "%", "at " + fmtM(five.v, "s") + "%") : "")],
      f: t("أول سنة تتجاوز فيها الحصة العتبة المذكورة، بترتيب السنوات.", "The first year whose share passes each threshold, in year order."),
      as: t("الحصة هنا من التوليد، لا من الاستهلاك.", "The share is of generation, not consumption."),
      cn: t("بلغت الرياح والشمسية معاً حصة " + pct(b, 1) + " من توليد مصر في " + LATEST + " (" + fmtM(g, "g") + " تيراواط ساعة). تجاوزت 1% أول مرة في " + (one ? one.y : "—") + " و5% في " + (five ? five.y : "لم تتجاوزها داخل اللقطة") + " (مؤشر Wind and solar).",
            "Wind and solar together reached a " + pct(b, 1) + " share of Egypt's generation in " + LATEST + " (" + fmtM(g, "g") + " TWh). They passed 1% first in " + (one ? one.y : "—") + " and 5% in " + (five ? five.y : "not within the snapshot") + " (indicator Wind and solar).")
    };
  }
});

A({
  sec: "C", c: "share", inds: ["renewables"], years: [FIRST, LATEST],
  ta: "أعلى حصة للمتجددة: هل كانت في الماضي؟",
  te: "The highest renewables share: was it in the past?",
  run: function () {
    var mx = maxYear("renewables", EGY, "s"), last = V("renewables", LATEST, "s");
    var y2000 = V("renewables", FIRST, "s");
    return {
      figs: [F(t("أعلى حصة", "Highest share"), mx.v, "%", EGY + ".renewables.s." + mx.y, t("سنة " + mx.y, "year " + mx.y)),
             F(t("الحصة " + LATEST, "Share " + LATEST), last, "%", EGY + ".renewables.s." + LATEST),
             F(t("الحصة " + FIRST, "Share " + FIRST), y2000, "%", EGY + ".renewables.s." + FIRST),
             F(t("الفرق عن القمة", "Gap to the peak"), last - mx.v, t("نقطة", "pp"))],
      f: t("أعلى قيمة في سلسلة حصة المتجددة بين " + FIRST + " و" + YEARS[YEARS.length - 1] + ".", "The highest value in the renewables share series from " + FIRST + " to " + YEARS[YEARS.length - 1] + "."),
      as: t("المتجددة هنا تشمل المائية والكتلة الحيوية، لا الشمسية والرياح فقط.", "Renewables here include hydro and bioenergy, not just solar and wind."),
      cn: t("أعلى حصة للمتجددة في توليد مصر هي " + pct(mx.v, 1) + " في " + mx.y + "، والحصة في " + LATEST + " هي " + pct(last, 1) + " (مؤشر Renewables). " + (last < mx.v ? "أي أن الحصة اليوم أقل من قمتها السابقة." : "أي أن الحصة اليوم عند قمتها."),
            "The highest renewables share in Egypt's generation is " + pct(mx.v, 1) + " in " + mx.y + "; the " + LATEST + " share is " + pct(last, 1) + " (indicator Renewables). " + (last < mx.v ? "Today's share is below its earlier peak." : "Today's share is at its peak."))
    };
  }
});

A({
  sec: "C", c: "growth", inds: ["renewables", "demand"], years: [2015, LATEST],
  ta: "نمو المتجددة مقابل نمو الطلب منذ 2015",
  te: "Renewables growth against demand growth since 2015",
  run: function () {
    var r0 = V("renewables", 2015), r1 = V("renewables", LATEST);
    var d0 = V("demand", 2015), d1 = V("demand", LATEST);
    var gr = cagrOf(r0, r1, LATEST - 2015), gd = cagrOf(d0, d1, LATEST - 2015);
    return {
      figs: [F(t("نمو المتجددة سنوياً", "Renewables a year"), gr, "%"),
             F(t("نمو الطلب سنوياً", "Demand a year"), gd, "%"),
             F(t("الفرق", "Difference"), gr - gd, t("نقطة", "pp")),
             F(t("متجددة " + LATEST, "Renewables " + LATEST), r1, "TWh", EGY + ".renewables.g." + LATEST),
             F(t("طلب " + LATEST, "Demand " + LATEST), d1, "TWh", EGY + ".demand.g." + LATEST)],
      f: t("المعدل السنوي المركب = (قيمة " + LATEST + " ÷ قيمة 2015)^(1 ÷ " + (LATEST - 2015) + ") − 1", "CAGR = (" + LATEST + " value ÷ 2015 value)^(1 ÷ " + (LATEST - 2015) + ") − 1"),
      as: t("الفترة تبدأ من 2015 لأنها السنة التي تسبق ظهور الشمسية بحجم ملحوظ في المزيج المصري.", "The window starts in 2015, the year before solar appears at scale in Egypt's mix."),
      cn: t("من 2015 إلى " + LATEST + " نمت المتجددة بمعدل " + pct(gr, 1) + " سنوياً والطلب بمعدل " + pct(gd, 1) + "، أي أن المتجددة " + (gr > gd ? "أسرع" : "أبطأ") + " من الطلب بـ " + fmtM(Math.abs(gr - gd), 1) + " نقطة (مؤشرا Renewables وDemand).",
            "From 2015 to " + LATEST + " renewables grew " + pct(gr, 1) + " a year and demand " + pct(gd, 1) + ", so renewables grew " + (gr > gd ? "faster" : "slower") + " than demand by " + fmtM(Math.abs(gr - gd), 1) + " points (indicators Renewables and Demand).")
    };
  }
});

A({
  sec: "C", c: "growth", inds: ["windsolar", "fossil"], years: [2015, LATEST],
  ta: "منذ 2015: كم أضافت الرياح والشمسية وكم أضاف الأحفوري؟",
  te: "Since 2015: how much did wind and solar add, and how much did fossil?",
  run: function () {
    var w0 = V("windsolar", 2015), w1 = V("windsolar", LATEST);
    var f0 = V("fossil", 2015), f1 = V("fossil", LATEST);
    var dw = w1 - w0, df = f1 - f0, tot = dw + df;
    return {
      figs: [F(t("أضافت الرياح والشمسية", "Wind and solar added"), dw, "TWh"),
             F(t("أضاف الأحفوري", "Fossil added"), df, "TWh"),
             F(t("نصيب الرياح والشمسية من الإضافة", "Wind and solar share of the addition"), tot ? dw / tot * 100 : null, "%"),
             F(t("نصيب الأحفوري", "Fossil share"), tot ? df / tot * 100 : null, "%")],
      f: t("الإضافة = قيمة " + LATEST + " − قيمة 2015، لكل مصدر. النصيب = إضافة المصدر ÷ مجموع الإضافتين × 100.",
           "Addition = " + LATEST + " value − 2015 value, per source. Share = that addition ÷ the two additions × 100."),
      as: t("الحساب يقارن سنتين ولا يوزع السنوات بينهما؛ قد تكون الإضافات غير متساوية عبر الفترة.", "A two-year comparison, not a year-by-year split; the additions may be uneven across the period."),
      cn: t("بين 2015 و" + LATEST + " أضافت الرياح والشمسية " + fmtM(dw, "g") + " تيراواط ساعة، وأضاف الوقود الأحفوري " + fmtM(df, "g") + " تيراواط ساعة. أي أن نصيب الرياح والشمسية من الإضافة " + pct(tot ? dw / tot * 100 : null, 1) + " (مؤشرا Wind and solar وFossil).",
            "Between 2015 and " + LATEST + " wind and solar added " + fmtM(dw, "g") + " TWh while fossil added " + fmtM(df, "g") + " TWh, so wind and solar took " + pct(tot ? dw / tot * 100 : null, 1) + " of the addition (indicators Wind and solar and Fossil).")
    };
  }
});

A({
  sec: "C", c: "gap", inds: ["windsolar"], years: [LATEST],
  ta: "مصر والمغرب: الرياح والشمسية في " + LATEST,
  te: "Egypt and Morocco: wind and solar in " + LATEST,
  run: function () {
    var e = V("windsolar", EGY, LATEST, "s"), m = V("windsolar", "MAR", LATEST, "s");
    var eg = V("windsolar", EGY, LATEST, "g"), mg = V("windsolar", "MAR", LATEST, "g");
    var egTot = V("total", EGY, LATEST);
    var need = (m - e) / 100 * egTot;
    return {
      figs: [F(t("مصر %", "Egypt %"), e, "%", EGY + ".windsolar.s." + LATEST),
             F(t("المغرب %", "Morocco %"), m, "%", "MAR.windsolar.s." + LATEST),
             F(t("الفرق", "Difference"), e - m, t("نقطة", "pp")),
             F(t("مصر تيراواط ساعة", "Egypt TWh"), eg, "TWh", EGY + ".windsolar.g." + LATEST),
             F(t("المغرب تيراواط ساعة", "Morocco TWh"), mg, "TWh", "MAR.windsolar.g." + LATEST),
             F(t("ما يحتاجه مصر ليصل لحصة المغرب", "TWh Egypt would need to match Morocco's share"), need, "TWh")],
      f: t("ما يحتاجه مصر = (حصة المغرب − حصة مصر) ÷ 100 × إجمالي توليد مصر في " + LATEST + ".", "What Egypt would need = (Morocco's share − Egypt's share) ÷ 100 × Egypt's total generation in " + LATEST + "."),
      as: t("المقارنة بالحصة لا بالكمية، لأن حجم الشبكتين مختلف. الرقم الأخير حسابي وليس توصية.", "The comparison is by share, not quantity, because the grids differ in size. The last figure is arithmetic, not a recommendation."),
      cn: t("في " + LATEST + " كانت حصة الرياح والشمسية " + pct(e, 1) + " في مصر و" + pct(m, 1) + " في المغرب، أي فرق " + fmtM(Math.abs(e - m), 1) + " نقطة. ولو أرادت مصر نفس حصة المغرب لاحتاجت نحو " + fmtM(need, "g") + " تيراواط ساعة إضافية من الرياح والشمسية عند إجمالي توليد " + fmtM(egTot, "g") + " (مؤشر Wind and solar، " + LATEST + ").",
            "In " + LATEST + " the wind and solar share was " + pct(e, 1) + " in Egypt and " + pct(m, 1) + " in Morocco, a gap of " + fmtM(Math.abs(e - m), 1) + " points. Matching Morocco's share at Egypt's total generation of " + fmtM(egTot, "g") + " TWh would take about " + fmtM(need, "g") + " more TWh of wind and solar (indicator Wind and solar, " + LATEST + ").")
    };
  }
});

A({
  sec: "C", c: "gap", inds: ["clean", "nuclear"], years: [LATEST],
  ta: "مصر والإمارات والأردن: الحصة النظيفة",
  te: "Egypt, the UAE and Jordan: the clean share",
  run: function () {
    var e = V("clean", EGY, LATEST, "s"), u = V("clean", "ARE", LATEST, "s"), j = V("clean", "JOR", LATEST, "s");
    var nuc = V("nuclear", "ARE", LATEST, "s");
    return {
      figs: [F(t("مصر", "Egypt"), e, "%", EGY + ".clean.s." + LATEST),
             F(t("الإمارات", "UAE"), u, "%", "ARE.clean.s." + LATEST),
             F(t("الأردن", "Jordan"), j, "%", "JOR.clean.s." + LATEST),
             F(t("نووي الإمارات", "UAE nuclear"), nuc, "%", "ARE.nuclear.s." + LATEST),
             F(t("فرق مصر عن الإمارات", "Egypt minus UAE"), e - u, t("نقطة", "pp"))],
      f: t("الحصة النظيفة = (متجددة + نووي) ÷ إجمالي التوليد × 100، وهي تجميع منشور من إمبر.", "Clean share = (renewables + nuclear) ÷ total generation × 100, a published Ember aggregate."),
      as: t("مصر لا تملك توليداً نووياً منشوراً في هذه السنة، فحصة الإمارات النظيفة تشمل النووي بينما حصة مصر متجددة فقط.", "Egypt has no published nuclear generation this year, so the UAE's clean share includes nuclear while Egypt's is renewables only."),
      cn: t("الحصة النظيفة في " + LATEST + ": مصر " + pct(e, 1) + "، الإمارات " + pct(u, 1) + "، الأردن " + pct(j, 1) + ". النووي وحده يشكل " + pct(nuc, 1) + " من توليد الإمارات، وهو ما يفسر جزءاً من الفرق (مؤشرا Clean وNuclear).",
            "The clean share in " + LATEST + ": Egypt " + pct(e, 1) + ", the UAE " + pct(u, 1) + ", Jordan " + pct(j, 1) + ". Nuclear alone is " + pct(nuc, 1) + " of UAE generation, which explains part of the gap (indicators Clean and Nuclear).")
    };
  }
});

A({
  sec: "C", c: "gap", inds: ["clean"], years: [LATEST],
  ta: "مصر وأفريقيا والعالم: الحصة النظيفة",
  te: "Egypt, Africa and the world: the clean share",
  run: function () {
    var e = V("clean", EGY, LATEST, "s"), a = V("clean", "RG:Africa", LATEST, "s"), w = V("clean", "RG:World", LATEST, "s");
    return {
      figs: [F(t("مصر", "Egypt"), e, "%", EGY + ".clean.s." + LATEST),
             F(t("أفريقيا", "Africa"), a, "%", "RG:Africa.clean.s." + LATEST),
             F(t("العالم", "World"), w, "%", "RG:World.clean.s." + LATEST),
             F(t("فرق مصر عن أفريقيا", "Egypt minus Africa"), e - a, t("نقطة", "pp")),
             F(t("فرق مصر عن العالم", "Egypt minus world"), e - w, t("نقطة", "pp"))],
      f: t("الفرق بالنقاط المئوية بين حصة مصر وحصة المقارنة في نفس السنة.", "The difference in percentage points between Egypt's share and the comparator's in the same year."),
      as: t("تجميعات إمبر تشمل تقديرات للدول التي لا تنشر، كما تقول منهجيتها.", "Ember's aggregates include estimates for countries that do not report, as its methodology states."),
      cn: t("حصة الكهرباء النظيفة في مصر " + LATEST + " هي " + pct(e, 1) + "، مقابل " + pct(a, 1) + " لأفريقيا و" + pct(w, 1) + " للعالم. مصر أقل من القارتين بـ " + fmtM(Math.abs(e - a), 1) + " و" + fmtM(Math.abs(e - w), 1) + " نقطة على الترتيب (مؤشر Clean، حصة من التوليد).",
            "Egypt's clean electricity share in " + LATEST + " is " + pct(e, 1) + ", against " + pct(a, 1) + " for Africa and " + pct(w, 1) + " for the world. Egypt is " + fmtM(Math.abs(e - a), 1) + " and " + fmtM(Math.abs(e - w), 1) + " points below them respectively (indicator Clean, share of generation).")
    };
  }
});
