/* Section B: fossil fuels and gas (11-20) */
sec("B", "الوقود الأحفوري والغاز", "Fossil fuels and gas");

A({
  sec: "B", c: "growth", inds: ["gas", "total"], years: [FIRST, LATEST],
  ta: "الغاز: من " + FIRST + " إلى " + LATEST,
  te: "Gas: from " + FIRST + " to " + LATEST,
  run: function () {
    var a = V("gas", FIRST), b = V("gas", LATEST), mx = maxYear("gas", EGY, "g");
    var sa = V("gas", FIRST, "s"), sb = V("gas", LATEST, "s");
    return {
      figs: [F(t("غاز " + FIRST, "Gas " + FIRST), a, "TWh", EGY + ".gas.g." + FIRST),
             F(t("غاز " + LATEST, "Gas " + LATEST), b, "TWh", EGY + ".gas.g." + LATEST),
             F(t("حصة الغاز " + FIRST, "Gas share " + FIRST), sa, "%", EGY + ".gas.s." + FIRST),
             F(t("حصة الغاز " + LATEST, "Gas share " + LATEST), sb, "%", EGY + ".gas.s." + LATEST),
             F(t("أعلى سنة غاز", "Peak gas year"), mx.v, "TWh", EGY + ".gas.g." + mx.y, t("سنة " + mx.y, "year " + mx.y))],
      f: t("الفرق = قيمة " + LATEST + " − قيمة " + FIRST + "، والحصة من عمود Share of generation.", "Change = " + LATEST + " value − " + FIRST + " value; shares come from the Share of generation column."),
      as: t("لا يفصل البرنامج بين غاز الشبكة والغاز المصاحب؛ الرقم كما تنشره إمبر.", "The app does not separate pipeline gas from associated gas; the figure is Ember's as published."),
      cn: t("ارتفع توليد الغاز من " + fmtM(a, "g") + " تيراواط ساعة في " + FIRST + " إلى " + fmtM(b, "g") + " في " + LATEST + "، وحصته من " + pct(sa, 1) + " إلى " + pct(sb, 1) + ". أعلى سنة غاز منشورة هي " + mx.y + " بـ " + fmtM(mx.v, "g") + " تيراواط ساعة (مؤشر Gas).",
            "Gas generation rose from " + fmtM(a, "g") + " TWh in " + FIRST + " to " + fmtM(b, "g") + " in " + LATEST + ", and its share from " + pct(sa, 1) + " to " + pct(sb, 1) + ". The highest published gas year is " + mx.y + " at " + fmtM(mx.v, "g") + " TWh (indicator Gas).")
    };
  }
});

A({
  sec: "B", c: "growth", inds: ["oil"], years: [FIRST, LATEST],
  ta: "الوقود السائل: المسار والتقلب",
  te: "Oil: the path and the swings",
  run: function () {
    var a = V("oil", FIRST), b = V("oil", LATEST), mx = maxYear("oil", EGY, "g"), mn = minYear("oil", EGY, "g");
    var s = yoySeries("oil", EGY, "g");
    var biggest = s[0];
    s.forEach(function (x) { if (Math.abs(x.pct) > Math.abs(biggest.pct)) biggest = x; });
    return {
      figs: [F(t("سائل " + FIRST, "Oil " + FIRST), a, "TWh", EGY + ".oil.g." + FIRST),
             F(t("سائل " + LATEST, "Oil " + LATEST), b, "TWh", EGY + ".oil.g." + LATEST),
             F(t("أعلى سنة", "Highest year"), mx.v, "TWh", EGY + ".oil.g." + mx.y, t("سنة " + mx.y, "year " + mx.y)),
             F(t("أدنى سنة", "Lowest year"), mn.v, "TWh", EGY + ".oil.g." + mn.y, t("سنة " + mn.y, "year " + mn.y)),
             F(t("أكبر تغيّر سنوي", "Largest annual move"), biggest.pct, "%", "", t("سنة " + biggest.y, "year " + biggest.y))],
      f: t("أكبر تغيّر سنوي = التغيّر بالنسبة المئوية ذو أعلى قيمة مطلقة بين سنة وأخرى.", "Largest annual move = the year-on-year percentage change with the highest absolute value."),
      as: t("الوقود السائل هنا هو «Other fossil» عند إمبر: زيت ووقود مصنّع ومخلفات.", "Oil here is Ember's “Other fossil”: oil, manufactured gas and waste."),
      cn: t("تحرك توليد الوقود السائل من " + fmtM(a, "g") + " تيراواط ساعة في " + FIRST + " إلى " + fmtM(b, "g") + " في " + LATEST + "، وسجّل أعلى قيمة " + fmtM(mx.v, "g") + " في " + mx.y + " وأدنى قيمة " + fmtM(mn.v, "g") + " في " + mn.y + ". أكبر تحرك سنوي " + pct(biggest.pct, 0) + " في " + biggest.y + " (مؤشر Other fossil). الأرقام تصف التقلب ولا تذكر سببه.",
            "Oil generation moved from " + fmtM(a, "g") + " TWh in " + FIRST + " to " + fmtM(b, "g") + " in " + LATEST + ", peaking at " + fmtM(mx.v, "g") + " in " + mx.y + " and bottoming at " + fmtM(mn.v, "g") + " in " + mn.y + ". The largest annual move was " + pct(biggest.pct, 0) + " in " + biggest.y + " (indicator Other fossil). The figures describe the swings; they do not give a reason.")
    };
  }
});

A({
  sec: "B", c: "missing", inds: ["coal"], years: [FIRST, LATEST],
  ta: "الفحم: هل يوجد توليد فحم منشور لمصر؟",
  te: "Coal: is there any published coal generation for Egypt?",
  run: function () {
    var pos = [], zeros = 0, none = 0;
    YEARS.forEach(function (y) {
      var v = V("coal", y, "g");
      if (v === null) none++; else if (v > 0) pos.push({ y: y, v: v }); else zeros++;
    });
    return {
      figs: [F(t("سنوات بتوليد فحم", "Years with coal generation"), pos.length, ""),
             F(t("سنوات بقيمة صفر", "Years published as zero"), zeros, ""),
             F(t("سنوات بلا رقم", "Years with no figure"), none, ""),
             F(t("أقصى قيمة منشورة", "Highest published value"), pos.length ? pos.sort(function (a, b) { return b.v - a.v; })[0].v : 0, "TWh")],
      f: t("العدّ على سلسلة Coal (توليد، تيراواط ساعة) من " + FIRST + " إلى " + YEARS[YEARS.length - 1] + ".", "A count over the Coal series (generation, TWh) from " + FIRST + " to " + YEARS[YEARS.length - 1] + "."),
      as: t("صفر منشور يعني «لا توليد فحم في بيانات إمبر»، وليس «لا استخدام للفحم في الاقتصاد».", "A published zero means “no coal generation in Ember's data”, not “no coal use in the economy”."),
      cn: pos.length
        ? t("نشرت إمبر توليداً بالفحم في مصر في " + pos.length + " سنة، أقصاها " + fmtM(pos.sort(function (a, b) { return b.v - a.v; })[0].v, "g") + " تيراواط ساعة (مؤشر Coal).", "Ember published coal generation for Egypt in " + pos.length + " years, the highest being " + fmtM(pos.sort(function (a, b) { return b.v - a.v; })[0].v, "g") + " TWh (indicator Coal).")
        : t("لا يوجد في بيانات إمبر أي توليد كهرباء بالفحم لمصر في أي سنة بين " + FIRST + " و" + YEARS[YEARS.length - 1] + ": كل السنوات إما صفر منشور أو بلا رقم (مؤشر Coal).",
            "Ember's data shows no coal-fired electricity generation for Egypt in any year from " + FIRST + " to " + YEARS[YEARS.length - 1] + ": every year is either a published zero or has no figure (indicator Coal).")
    };
  }
});

A({
  sec: "B", c: "growth", inds: ["total", "fossil"], years: [FIRST, LATEST],
  ta: "كم من الزيادة الكلية جاءت من الوقود الأحفوري",
  te: "How much of the total increase came from fossil fuels",
  run: function () {
    var t0 = V("total", FIRST), t1 = V("total", LATEST), f0 = V("fossil", FIRST), f1 = V("fossil", LATEST);
    var dt = t1 - t0, df = f1 - f0, share = dt ? df / dt * 100 : null;
    return {
      figs: [F(t("زيادة التوليد الكلي", "Increase in total generation"), dt, "TWh"),
             F(t("زيادة توليد الأحفوري", "Increase in fossil generation"), df, "TWh"),
             F(t("نصيب الأحفوري من الزيادة", "Fossil share of the increase"), share, "%"),
             F(t("زيادة النظيف", "Increase in clean"), V("clean", LATEST) - V("clean", FIRST), "TWh")],
      f: t("نصيب الأحفوري = (أحفوري(" + LATEST + ") − أحفوري(" + FIRST + ")) ÷ (إجمالي(" + LATEST + ") − إجمالي(" + FIRST + ")) × 100",
           "Fossil share = (fossil(" + LATEST + ") − fossil(" + FIRST + ")) ÷ (total(" + LATEST + ") − total(" + FIRST + ")) × 100"),
      as: t("المقارنة بين سنتين فقط؛ المسار بينهما قد يكون مختلفاً، وهو معروض في رسم النظرة العامة.", "A two-year comparison only; the path between them can differ, and the overview chart shows it."),
      cn: t("من زيادة قدرها " + fmtM(dt, "g") + " تيراواط ساعة في التوليد بين " + FIRST + " و" + LATEST + "، جاء " + fmtM(df, "g") + " تيراواط ساعة من الوقود الأحفوري، أي " + pct(share, 1) + " من الزيادة (مؤشرا Total generation وFossil).",
            "Of a " + fmtM(dt, "g") + " TWh increase in generation between " + FIRST + " and " + LATEST + ", " + fmtM(df, "g") + " TWh came from fossil fuels, " + pct(share, 1) + " of the increase (indicators Total generation and Fossil).")
    };
  }
});

A({
  sec: "B", c: "growth", inds: ["total", "fossil"], years: [FIRST, LATEST],
  ta: "تفكيك زيادة الأحفوري: حجم أكبر أم حصة أكبر؟",
  te: "Breaking down the fossil increase: more demand, or a bigger share?",
  run: function () {
    var t0 = V("total", FIRST), t1 = V("total", LATEST);
    var s0 = V("fossil", FIRST, "s") / 100, s1 = V("fossil", LATEST, "s") / 100;
    var f0 = V("fossil", FIRST), f1 = V("fossil", LATEST);
    var sizeEffect = (t1 - t0) * s0;
    var shareEffect = (s1 - s0) * t1;
    return {
      figs: [F(t("زيادة الأحفوري الفعلية", "Actual fossil increase"), f1 - f0, "TWh"),
             F(t("أثر كبر الشبكة", "Effect of a bigger grid"), sizeEffect, "TWh"),
             F(t("أثر تغيّر الحصة", "Effect of the share change"), shareEffect, "TWh"),
             F(t("حصة الأحفوري " + FIRST, "Fossil share " + FIRST), V("fossil", FIRST, "s"), "%", EGY + ".fossil.s." + FIRST),
             F(t("حصة الأحفوري " + LATEST, "Fossil share " + LATEST), V("fossil", LATEST, "s"), "%", EGY + ".fossil.s." + LATEST)],
      f: t("زيادة الأحفوري ≈ (الإجمالي₂ − الإجمالي₁) × الحصة₁ + (الحصة₂ − الحصة₁) × الإجمالي₂\nالحد الأول: الشبكة كبرت. الثاني: حصة الأحفوري تغيّرت.",
           "Fossil increase ≈ (total₂ − total₁) × share₁ + (share₂ − share₁) × total₂\nThe first term: the grid grew. The second: the fossil share moved."),
      as: t("تفكيك تقريبي: مجموع الحدين لا يساوي الزيادة الفعلية تماماً لأن الحصص مقرّبة، والفرق يُذكر أعلاه.", "An approximate decomposition: the two terms do not sum exactly to the actual increase because the shares are rounded; the gap is visible above."),
      cn: t("زيادة توليد الأحفوري بين " + FIRST + " و" + LATEST + " (" + fmtM(f1 - f0, "g") + " تيراواط ساعة) سببها الأكبر كبر الشبكة: " + fmtM(sizeEffect, "g") + " تيراواط ساعة من نمو الطلب عند حصة " + FIRST + "، مقابل " + fmtM(shareEffect, "g") + " من تغيّر الحصة نفسها (مؤشرا Total generation وFossil).",
            "The fossil increase between " + FIRST + " and " + LATEST + " (" + fmtM(f1 - f0, "g") + " TWh) came mostly from a bigger grid: " + fmtM(sizeEffect, "g") + " TWh from demand growth at the " + FIRST + " share, against " + fmtM(shareEffect, "g") + " from the share change itself (indicators Total generation and Fossil).")
    };
  }
});

A({
  sec: "B", c: "gap", inds: ["fossil"], years: [LATEST],
  ta: "حصة مصر الأحفورية مقابل المنطقة والعالم",
  te: "Egypt's fossil share against the region and the world",
  run: function () {
    var e = V("fossil", LATEST, "s"), m = V("fossil", "RG:MENA", LATEST, "s"), w = V("fossil", "RG:World", LATEST, "s"), a = V("fossil", "RG:Africa", LATEST, "s");
    return {
      figs: [F(t("مصر", "Egypt"), e, "%", EGY + ".fossil.s." + LATEST),
             F(t("الشرق الأوسط وشمال أفريقيا", "MENA"), m, "%", "RG:MENA.fossil.s." + LATEST),
             F(t("أفريقيا", "Africa"), a, "%", "RG:Africa.fossil.s." + LATEST),
             F(t("العالم", "World"), w, "%", "RG:World.fossil.s." + LATEST),
             F(t("فرق مصر عن المنطقة", "Egypt minus MENA"), (e !== null && m !== null) ? e - m : null, t("نقطة", "pp"))],
      f: t("الفرق = حصة مصر − حصة المقارنة، بالنقاط المئوية.", "Difference = Egypt's share − the comparator's, in percentage points."),
      as: t("تجميعات إمبر منشورة كما هي، وليست حساباً من الدول.", "Ember's aggregates are published figures, not computed from the country rows."),
      cn: t("حصة الوقود الأحفوري في مصر " + LATEST + " هي " + pct(e, 1) + "، مقابل " + pct(m, 1) + " للشرق الأوسط وشمال أفريقيا و" + pct(w, 1) + " للعالم و" + pct(a, 1) + " لأفريقيا (مؤشر Fossil، حصة من التوليد). مصر " + ((e - m) >= 0 ? "أعلى" : "أقل") + " من منطقتها بـ " + fmtM(Math.abs(e - m), 1) + " نقطة.",
            "Egypt's fossil share in " + LATEST + " is " + pct(e, 1) + ", against " + pct(m, 1) + " for MENA, " + pct(w, 1) + " for the world and " + pct(a, 1) + " for Africa (indicator Fossil, share of generation). Egypt is " + ((e - m) >= 0 ? "above" : "below") + " its region by " + fmtM(Math.abs(e - m), 1) + " points.")
    };
  }
});

A({
  sec: "B", c: "rank", inds: ["fossil"], years: [LATEST],
  ta: "ترتيب مصر بين الدول في حصة الوقود الأحفوري",
  te: "Egypt's rank among countries on the fossil share",
  run: function () {
    var r = rankOf("fossil", EGY, LATEST, "s");
    var top = rankAt("fossil", LATEST, "s").slice(0, 5);
    var bot = rankAt("fossil", LATEST, "s").slice(-3);
    return {
      figs: [F(t("ترتيب مصر", "Egypt's rank"), r ? r.rank : null, t("من " + (r ? r.of : 0), "of " + (r ? r.of : 0))),
             F(t("حصة مصر", "Egypt's share"), V("fossil", LATEST, "s"), "%", EGY + ".fossil.s." + LATEST),
             F(t("أعلى دولة", "Highest country"), top[0] ? V("fossil", top[0].id, LATEST, "s") : null, "%", top[0] ? top[0].id + ".fossil.s." + LATEST : "", top[0] ? areaName(top[0].id) : "")],
      html: tblHtml([t("الدولة", "Country"), t("الحصة %", "Share %")],
        top.concat(bot).map(function (o) { return [areaName(o.id), { num: fmtM(o.v, "s") }]; }),
        t("أعلى خمس دول وأدنى ثلاث في " + LATEST + " بين الدول التي لها رقم منشور.", "The top five and bottom three countries in " + LATEST + " among those with a published figure.")),
      f: t("الترتيب = موقع مصر في قائمة الدول المنشورة، من الأعلى حصة إلى الأدنى.", "Rank = Egypt's position among countries with a published figure, highest share first."),
      as: t("الترتيب بين الدول لا يقول شيئاً عن حجم الشبكة، ودول صغيرة قد تتصدر.", "A country rank says nothing about grid size, and small countries can top it."),
      cn: t("حصة الوقود الأحفوري في مصر (" + pct(V("fossil", LATEST, "s"), 1) + " في " + LATEST + ") تضعها في المرتبة " + (r ? r.rank : "—") + " من " + (r ? r.of : "—") + " دولة لها رقم منشور (مؤشر Fossil، حصة من التوليد).",
            "Egypt's fossil share (" + pct(V("fossil", LATEST, "s"), 1) + " in " + LATEST + ") puts it " + (r ? r.rank : "—") + " of " + (r ? r.of : "—") + " countries with a published figure (indicator Fossil, share of generation).")
    };
  }
});

A({
  sec: "B", c: "share", inds: ["fossil"], years: [FIRST, LATEST],
  ta: "سنوات انخفضت فيها حصة الأحفوري",
  te: "Years when the fossil share fell",
  run: function () {
    var downs = [], ups = 0;
    for (var i = 1; i < YEARS.length; i++) {
      var a = V("fossil", YEARS[i - 1], "s"), b = V("fossil", YEARS[i], "s");
      if (a === null || b === null) continue;
      if (b < a) downs.push({ y: YEARS[i], d: b - a }); else if (b > a) ups++;
    }
    var big = downs.slice().sort(function (x, z) { return x.d - z.d; })[0];
    return {
      figs: [F(t("سنوات هبوط الحصة", "Years the share fell"), downs.length, ""),
             F(t("سنوات صعود الحصة", "Years it rose"), ups, ""),
             F(t("أكبر هبوط", "Largest fall"), big ? big.d : null, t("نقطة", "pp"), "", big ? t("سنة " + big.y, "year " + big.y) : ""),
             F(t("الحصة " + LATEST, "Share " + LATEST), V("fossil", LATEST, "s"), "%", EGY + ".fossil.s." + LATEST)],
      f: t("لكل سنة: هل الحصة أقل من السنة السابقة؟ والفرق بالنقاط المئوية.", "For each year: is the share lower than the year before, and by how many points."),
      as: t("الانخفاض في سنة واحدة لا يعني اتجاهاً؛ العدد الكلي هو ما يُقرأ.", "A one-year fall is not a trend; the count is what matters."),
      cn: t("انخفضت حصة الوقود الأحفوري في " + downs.length + " سنة من أصل " + (downs.length + ups) + " سنة مقاسة، وارتفعت في " + ups + " سنة. أكبر هبوط " + (big ? fmtM(big.d, 1) + " نقطة في " + big.y : "—") + " (مؤشر Fossil، حصة من التوليد).",
            "The fossil share fell in " + downs.length + " of " + (downs.length + ups) + " measured years and rose in " + ups + ". The largest fall was " + (big ? fmtM(big.d, 1) + " points in " + big.y : "—") + " (indicator Fossil, share of generation).")
    };
  }
});

A({
  sec: "B", c: "growth", inds: ["fossil"], years: [FIRST, LATEST],
  ta: "أعلى سنة توليد أحفوري",
  te: "The highest fossil generation year",
  run: function () {
    var mx = maxYear("fossil", EGY, "g");
    var last = V("fossil", LATEST);
    return {
      figs: [F(t("أعلى قيمة", "Highest value"), mx.v, "TWh", EGY + ".fossil.g." + mx.y, t("سنة " + mx.y, "year " + mx.y)),
             F(t("قيمة " + LATEST, "Value " + LATEST), last, "TWh", EGY + ".fossil.g." + LATEST),
             F(t("الفرق", "Difference"), last - mx.v, "TWh")],
      f: t("أعلى قيمة في سلسلة Fossil (توليد، تيراواط ساعة).", "The highest value in the Fossil series (generation, TWh)."),
      as: t("لا استنتاج عن الاتجاه من سنة واحدة.", "No trend is inferred from a single year."),
      cn: mx.y === LATEST
        ? t("أعلى توليد أحفوري منشور لمصر هو " + fmtM(mx.v, "g") + " تيراواط ساعة، وهو أيضاً قيمة سنة الأساس " + LATEST + " نفسها (مؤشر Fossil).",
            "Egypt's highest published fossil generation is " + fmtM(mx.v, "g") + " TWh, which is also the " + LATEST + " base-year value itself (indicator Fossil).")
        : t("أعلى توليد أحفوري منشور لمصر " + fmtM(mx.v, "g") + " تيراواط ساعة في " + mx.y + "، و" + LATEST + " عند " + fmtM(last, "g") + " تيراواط ساعة، أي " + (last >= mx.v ? "أعلى" : "أقل") + " بـ " + fmtM(Math.abs(last - mx.v), "g") + " (مؤشر Fossil).",
            "Egypt's highest published fossil generation is " + fmtM(mx.v, "g") + " TWh in " + mx.y + "; " + LATEST + " stands at " + fmtM(last, "g") + " TWh, " + (last >= mx.v ? "higher" : "lower") + " by " + fmtM(Math.abs(last - mx.v), "g") + " (indicator Fossil).")
    };
  }
});

A({
  sec: "B", c: "identity", inds: ["imports", "demand"], years: [FIRST, LATEST],
  ta: "صافي الواردات: هل مصر تشتري كهرباء أم تبيعها؟",
  te: "Net imports: does Egypt buy electricity or sell it?",
  run: function () {
    var im = V("imports", LATEST), dm = V("demand", LATEST), im0 = V("imports", FIRST);
    var mx = maxYear("imports", EGY, "g"), mn = minYear("imports", EGY, "g");
    return {
      figs: [F(t("صافي الواردات " + LATEST, "Net imports " + LATEST), im, "TWh", EGY + ".imports.g." + LATEST),
             F(t("كنسبة من الطلب", "As a share of demand"), dm ? im / dm * 100 : null, "%"),
             F(t("صافي الواردات " + FIRST, "Net imports " + FIRST), im0, "TWh", EGY + ".imports.g." + FIRST),
             F(t("أعلى سنة واردات", "Highest import year"), mx.v, "TWh", EGY + ".imports.g." + mx.y, t("سنة " + mx.y, "year " + mx.y)),
             F(t("أعلى سنة تصدير", "Highest export year"), mn.v, "TWh", EGY + ".imports.g." + mn.y, t("سنة " + mn.y, "year " + mn.y))],
      f: t("صافي الواردات = الواردات − الصادرات. القيمة السالبة تعني تصديراً بالصافي.\nالنسبة من الطلب = صافي الواردات ÷ الطلب × 100",
           "Net imports = imports − exports. A negative value means net exports.\nShare of demand = net imports ÷ demand × 100"),
      as: t("إمبر تنشر صافي الواردات فقط، لا الواردات والصادرات منفصلتين.", "Ember publishes net imports only, not imports and exports separately."),
      cn: t("في " + LATEST + " كان صافي الواردات " + fmtM(im, "g") + " تيراواط ساعة، أي " + pct(dm ? im / dm * 100 : null, 2) + " من الطلب، وهو " + (im < 0 ? "تصدير بالصافي" : "استيراد بالصافي") + ". أقصى تصدير صافٍ في السلسلة " + fmtM(mn.v, "g") + " في " + mn.y + " (مؤشر Net imports).",
            "In " + LATEST + " net imports were " + fmtM(im, "g") + " TWh, " + pct(dm ? im / dm * 100 : null, 2) + " of demand, a " + (im < 0 ? "net export" : "net import") + ". The largest net export in the series is " + fmtM(mn.v, "g") + " in " + mn.y + " (indicator Net imports).")
    };
  }
});
