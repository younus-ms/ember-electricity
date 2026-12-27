/* Section G: Egypt among neighbours and the world (61-71) */
sec("G", "مصر بين الجيران والعالم", "Egypt among neighbours and the world");

A({
  sec: "G", c: "gap", inds: ["total"], years: [FIRST, LATEST],
  ta: "حصة مصر من كهرباء العالم: " + FIRST + " و" + LATEST,
  te: "Egypt's share of world generation: " + FIRST + " and " + LATEST,
  run: function () {
    var e0 = V("total", FIRST), e1 = V("total", LATEST);
    var w0 = worldOf("total", FIRST, "g"), w1 = worldOf("total", LATEST, "g");
    if (e0 === null || e1 === null || w0 === null || w1 === null) return noData("لا يوجد رقم منشور لتوليد مصر أو العالم في إحدى السنتين.", "No published generation for Egypt or the world in one of the two years.");
    var s0 = pctOf(e0, w0), s1 = pctOf(e1, w1);
    var eg = (e1 / e0 - 1) * 100, wg = (w1 / w0 - 1) * 100;
    return {
      figs: [F(t("توليد مصر " + FIRST, "Egypt " + FIRST), e0, "TWh", EGY + ".total.g." + FIRST),
             F(t("توليد العالم " + FIRST, "World " + FIRST), w0, "TWh", "RG:World.total.g." + FIRST),
             F(t("حصة مصر " + FIRST, "Egypt's share " + FIRST), s0, "%", "", "", "EGY_SHARE_WORLD_" + FIRST),
             F(t("حصة مصر " + LATEST, "Egypt's share " + LATEST), s1, "%", "", "", "EGY_SHARE_WORLD_" + LATEST),
             F(t("تغيّر الحصة", "Change in share"), s1 - s0, "pp"),
             F(t("نمو مصر", "Egypt's growth"), eg, "%"),
             F(t("نمو العالم", "World growth"), wg, "%")],
      f: t("الحصة = توليد مصر ÷ توليد العالم × 100\n" + FIRST + ": " + fmtM(e0, "g") + " ÷ " + fmtM(w0, "g") + " × 100 = " + pct(s0, 2) +
           "\n" + LATEST + ": " + fmtM(e1, "g") + " ÷ " + fmtM(w1, "g") + " × 100 = " + pct(s1, 2),
           "Share = Egypt ÷ world × 100\n" + FIRST + ": " + fmtM(e0, "g") + " ÷ " + fmtM(w0, "g") + " × 100 = " + pct(s0, 2) +
           "\n" + LATEST + ": " + fmtM(e1, "g") + " ÷ " + fmtM(w1, "g") + " × 100 = " + pct(s1, 2)),
      as: t("توليد العالم رقم منشور من إمبر كتجميع، وليس مجموعاً حسبه هذا البرنامج. لا تعديل لعدد السكان ولا لأسعار الصرف.", "World generation is Ember's published aggregate, not a sum computed here. No adjustment for population or exchange rates."),
      cn: t("نما توليد مصر " + pct(eg, 1) + " بين " + FIRST + " و" + LATEST + "، لكن حصتها من كهرباء العالم " + (s1 < s0 ? "انخفضت" : "ارتفعت") + " من " + pct(s0, 2) + " إلى " + pct(s1, 2) + "، لأن توليد العالم نما " + pct(wg, 1) + " في الفترة نفسها (مؤشر Total generation، السنتان " + FIRST + " و" + LATEST + "). الحصة تتحرك بالفرق بين المعدلين، لا بالرقم وحده.",
           "Egypt's generation grew " + pct(eg, 1) + " between " + FIRST + " and " + LATEST + ", but its share of world electricity " + (s1 < s0 ? "fell" : "rose") + " from " + pct(s0, 2) + " to " + pct(s1, 2) + ", because world generation grew " + pct(wg, 1) + " over the same years (indicator Total generation, " + FIRST + " and " + LATEST + "). A share moves with the gap between the two rates, not with one number alone.")
    };
  }
});

A({
  sec: "G", c: "gap", inds: ["total"], years: [FIRST, LATEST],
  ta: "مصر وأفريقيا: الحصة ونمو الطرفين",
  te: "Egypt and Africa: the share and how each side grew",
  run: function () {
    var e0 = V("total", FIRST), e1 = V("total", LATEST);
    var a0 = regionOf("RG:Africa", "total", FIRST, "g"), a1 = regionOf("RG:Africa", "total", LATEST, "g");
    if (e0 === null || e1 === null || a0 === null || a1 === null) return noData("لا يوجد رقم منشور لأفريقيا في إحدى السنتين.", "No published Africa figure for one of the two years.");
    var s0 = pctOf(e0, a0), s1 = pctOf(e1, a1);
    var rest0 = a0 - e0, rest1 = a1 - e1;
    var rg = (rest1 / rest0 - 1) * 100, eg = (e1 / e0 - 1) * 100;
    return {
      figs: [F(t("توليد مصر " + LATEST, "Egypt " + LATEST), e1, "TWh", EGY + ".total.g." + LATEST),
             F(t("توليد أفريقيا " + LATEST, "Africa " + LATEST), a1, "TWh", "RG:Africa.total.g." + LATEST),
             F(t("حصة مصر " + LATEST, "Egypt's share " + LATEST), s1, "%", "", "", "EGY_SHARE_AFRICA_" + LATEST),
             F(t("حصة مصر " + FIRST, "Egypt's share " + FIRST), s0, "%", "", "", "EGY_SHARE_AFRICA_" + FIRST),
             F(t("تغيّر الحصة", "Change in share"), s1 - s0, "pp"),
             F(t("نمو بقية أفريقيا", "Rest of Africa growth"), rg, "%"),
             F(t("نمو مصر", "Egypt growth"), eg, "%")],
      html: tblHtml([t("البند", "Item"), FIRST, LATEST, t("التغيّر", "Change")],
        [[t("مصر (تيراواط ساعة)", "Egypt (TWh)"), { num: fmtM(e0, "g") }, { num: fmtM(e1, "g") }, { num: pct(eg, 1) }],
         [t("بقية أفريقيا (تيراواط ساعة)", "Rest of Africa (TWh)"), { num: fmtM(rest0, "g") }, { num: fmtM(rest1, "g") }, { num: pct(rg, 1) }],
         [t("حصة مصر من أفريقيا", "Egypt's share of Africa"), { num: pct(s0, 1) }, { num: pct(s1, 1) }, { num: fmtM(s1 - s0, 1) + " pp" }]],
        t("بقية أفريقيا = توليد أفريقيا المنشور − توليد مصر، وكلاهما من اللقطة.", "Rest of Africa = published Africa total − Egypt, both from the snapshot.")),
      f: t("حصة مصر = " + fmtM(e1, "g") + " ÷ " + fmtM(a1, "g") + " × 100 = " + pct(s1, 1) + "\nنمو بقية أفريقيا = (" + fmtM(rest1, "g") + " ÷ " + fmtM(rest0, "g") + " − 1) × 100 = " + pct(rg, 1),
           "Egypt's share = " + fmtM(e1, "g") + " ÷ " + fmtM(a1, "g") + " × 100 = " + pct(s1, 1) + "\nRest of Africa growth = (" + fmtM(rest1, "g") + " ÷ " + fmtM(rest0, "g") + " − 1) × 100 = " + pct(rg, 1)),
      as: t("«بقية أفريقيا» فرق بين رقمين منشورين، لا مجموع دول حسبه البرنامج؛ تجميعات إمبر قد تشمل دولاً بلا رقم منشور في سنة معينة.", "“Rest of Africa” is the difference between two published figures, not a sum computed here; Ember aggregates may include countries with no published figure in a given year."),
      cn: t("مصر " + pct(s1, 1) + " من كهرباء أفريقيا في " + LATEST + "، مقابل " + pct(s0, 1) + " في " + FIRST + ". نما توليد مصر " + pct(eg, 1) + " بينما نمت بقية القارة " + pct(rg, 1) + "، فالحصة " + (s1 < s0 ? "تراجعت" : "تقدمت") + " " + fmtM(Math.abs(s1 - s0), 1) + " نقطة (مؤشر Total generation، تجميع أفريقيا المنشور، " + FIRST + " و" + LATEST + ").",
            "Egypt held " + pct(s1, 1) + " of Africa's electricity in " + LATEST + " against " + pct(s0, 1) + " in " + FIRST + ". Egypt's generation grew " + pct(eg, 1) + " while the rest of the continent grew " + pct(rg, 1) + ", so the share " + (s1 < s0 ? "slipped" : "advanced") + " " + fmtM(Math.abs(s1 - s0), 1) + " points (indicator Total generation, published Africa aggregate, " + FIRST + " and " + LATEST + ").")
    };
  }
});

A({
  sec: "G", c: "gap", inds: ["total", "clean"], years: [FIRST, LATEST],
  ta: "مصر والشرق الأوسط وشمال أفريقيا: الحجم مقابل النظافة",
  te: "Egypt and MENA: size against cleanliness",
  run: function () {
    var e1 = V("total", LATEST), m1 = regionOf("RG:MENA", "total", LATEST, "g");
    var ec = V("clean", LATEST, "s"), mc = V("clean", "RG:MENA", LATEST, "s");
    if (e1 === null || m1 === null || ec === null || mc === null) return noData("لا توجد أرقام منشورة كافية لهذه المقارنة.", "Not enough published figures for this comparison.");
    var sh = pctOf(e1, m1);
    return {
      figs: [F(t("توليد مصر " + LATEST, "Egypt " + LATEST), e1, "TWh", EGY + ".total.g." + LATEST),
             F(t("توليد المنطقة " + LATEST, "MENA " + LATEST), m1, "TWh", "RG:MENA.total.g." + LATEST),
             F(t("حصة مصر من المنطقة", "Egypt's share of MENA"), sh, "%", "", "", "EGY_SHARE_MENA_" + LATEST),
             F(t("الحصة النظيفة في مصر", "Egypt clean share"), ec, "%", EGY + ".clean.s." + LATEST),
             F(t("الحصة النظيفة في المنطقة", "MENA clean share"), mc, "%", "RG:MENA.clean.s." + LATEST),
             F(t("الفارق", "Gap"), ec - mc, "pp")],
      f: t("حصة مصر = " + fmtM(e1, "g") + " ÷ " + fmtM(m1, "g") + " × 100 = " + pct(sh, 1) + "\nالفارق بالنقاط = " + pct(ec, 1) + " − " + pct(mc, 1) + " = " + fmtM(ec - mc, 1) + " نقطة",
           "Egypt's share = " + fmtM(e1, "g") + " ÷ " + fmtM(m1, "g") + " × 100 = " + pct(sh, 1) + "\nGap in points = " + pct(ec, 1) + " − " + pct(mc, 1) + " = " + fmtM(ec - mc, 1) + " points"),
      as: t("تجميع الشرق الأوسط وشمال أفريقيا منشور من إمبر ويشمل دولاً خارج المقارنة المعتادة؛ يُقرأ كما نشره المصدر.", "The MENA aggregate is Ember's published grouping and includes countries outside the usual comparison set; it is read as published."),
      cn: t("مصر تنتج " + pct(sh, 1) + " من كهرباء المنطقة في " + LATEST + "، وحصتها النظيفة " + pct(ec, 1) + " مقابل " + pct(mc, 1) + " للمنطقة، أي أن مصر " + (ec < mc ? "أقل نظافة من متوسط المنطقة" : "أنظف من متوسط المنطقة") + " بفارق " + fmtM(Math.abs(ec - mc), 1) + " نقطة (مؤشرا Total generation وClean share، " + LATEST + ").",
            "Egypt produced " + pct(sh, 1) + " of the region's electricity in " + LATEST + ", with a clean share of " + pct(ec, 1) + " against " + pct(mc, 1) + " for MENA, so Egypt is " + (ec < mc ? "less clean than the regional average" : "cleaner than the regional average") + " by " + fmtM(Math.abs(ec - mc), 1) + " points (indicators Total generation and Clean share, " + LATEST + ").")
    };
  }
});

A({
  sec: "G", c: "rank", inds: ["total"], years: [FIRST, LATEST],
  ta: "ترتيب مصر في حجم التوليد: " + FIRST + " و" + LATEST,
  te: "Egypt's rank by generation size: " + FIRST + " and " + LATEST,
  run: function () {
    var r1 = rankOf("total", EGY, LATEST, "g"), r0 = rankOf("total", EGY, FIRST, "g");
    var g1 = V("total", LATEST), g0 = V("total", FIRST);
    if (!r1 || !r0 || g1 === null || g0 === null) return noData("لا يوجد رقم منشور لتوليد مصر في إحدى السنتين.", "No published Egypt generation for one of the two years.");
    var list = rankAt("total", LATEST, "g");
    var above = list[r1.rank - 2] || null;
    return {
      figs: [F(t("توليد مصر " + LATEST, "Egypt " + LATEST), g1, "TWh", EGY + ".total.g." + LATEST),
             F(t("الترتيب " + LATEST, "Rank " + LATEST), r1.rank, "", "", t("من " + r1.of, "of " + r1.of)),
             F(t("الترتيب " + FIRST, "Rank " + FIRST), r0.rank, "", "", t("من " + r0.of, "of " + r0.of)),
             F(t("عدد المواقع المتغيّرة", "Places moved"), r0.rank - r1.rank, "", "", t("سالب = تراجع", "negative = slipped"))],
      html: above ? tblHtml([t("الدولة", "Country"), t("التوليد " + LATEST + " (تيراواط ساعة)", "Generation " + LATEST + " (TWh)")],
        [[t("فوق مصر مباشرة", "Directly above Egypt"), areaName(above.id) + " — " + fmtM(above.v, "g")],
         [t("مصر", "Egypt"), { num: fmtM(g1, "g") }]],
        t("الترتيب بين " + r1.of + " دولة لها رقم منشور في " + LATEST + "؛ الدول بلا رقم لا تدخل الترتيب.", "Ranked among the " + r1.of + " countries with a published figure in " + LATEST + "; countries without one are not ranked.")) : "",
      f: t("الترتيب = موقع مصر بين الدول التي لها رقم توليد منشور في السنة، من الأعلى إلى الأدنى.\n" + FIRST + ": " + r0.rank + " من " + r0.of + "\n" + LATEST + ": " + r1.rank + " من " + r1.of,
           "Rank = Egypt's position among countries with a published generation figure that year, highest first.\n" + FIRST + ": " + r0.rank + " of " + r0.of + "\n" + LATEST + ": " + r1.rank + " of " + r1.of),
      as: t("عدد الدول الداخلة في الترتيب يختلف بين السنتين، لأن بعض الدول لا تنشر رقماً كل سنة؛ لذلك يُقرأ الترتيب مع حجم التوليد.", "The number of countries ranked differs between years because some publish no figure every year; the rank is read together with the size."),
      cn: t("مصر في المرتبة " + r1.rank + " من " + r1.of + " دولة في " + LATEST + "، وكانت " + r0.rank + " من " + r0.of + " في " + FIRST + "، أي " + (r0.rank > r1.rank ? "تقدّمت" : r0.rank < r1.rank ? "تراجعت" : "لم تتحرك") + " " + Math.abs(r0.rank - r1.rank) + " موقعاً" + (above ? "، وتسبقها " + areaName(above.id) + " بـ " + fmtM(above.v - g1, "g") + " تيراواط ساعة" : "") + " (مؤشر Total generation، " + FIRST + " و" + LATEST + ").",
            "Egypt ranked " + r1.rank + " of " + r1.of + " countries in " + LATEST + ", against " + r0.rank + " of " + r0.of + " in " + FIRST + ", so it " + (r0.rank > r1.rank ? "moved up" : r0.rank < r1.rank ? "slipped" : "held") + " " + Math.abs(r0.rank - r1.rank) + " places" + (above ? ", with " + areaName(above.id) + " ahead by " + fmtM(above.v - g1, "g") + " TWh" : "") + " (indicator Total generation, " + FIRST + " and " + LATEST + ").")
    };
  }
});

A({
  sec: "G", c: "rank", inds: ["clean"], years: [LATEST],
  ta: "ترتيب مصر في الحصة النظيفة",
  te: "Egypt's rank by clean share",
  run: function () {
    var ec = V("clean", LATEST, "s"), r = rankOf("clean", EGY, LATEST, "s");
    var wc = worldOf("clean", LATEST, "s");
    if (ec === null || !r || wc === null) return noData("لا توجد حصة نظيفة منشورة لمصر في هذه السنة.", "No published clean share for Egypt this year.");
    var all = countries().map(function (a) { return V("clean", LATEST, "s", a.id); }).filter(function (v) { return v !== null; });
    var med = medianOf(all);
    var top = rankAt("clean", LATEST, "s").slice(0, 3);
    return {
      figs: [F(t("الحصة النظيفة في مصر", "Egypt clean share"), ec, "%", EGY + ".clean.s." + LATEST),
             F(t("الترتيب", "Rank"), r.rank, "", "", t("من " + r.of, "of " + r.of)),
             F(t("وسيط الدول", "Median country"), med, "%"),
             F(t("الحصة النظيفة في العالم", "World clean share"), wc, "%", "RG:World.clean.s." + LATEST)],
      html: tblHtml([t("الدولة", "Country"), t("الحصة النظيفة %", "Clean share %")],
        top.map(function (o) { return [areaName(o.id), { num: fmtM(o.v, "s") }]; }),
        t("أعلى ثلاث دول في " + LATEST + ". الترتيب يشمل كل دولة لها حصة منشورة.", "The top three in " + LATEST + ". The ranking covers every country with a published share.")),
      f: t("الحصة النظيفة = توليد المتجددة والنووي ÷ إجمالي التوليد × 100\nالترتيب = موقع مصر بين الدول التي لها حصة منشورة في " + LATEST + "، من الأعلى إلى الأدنى",
           "Clean share = renewables + nuclear ÷ total generation × 100\nRank = Egypt's position among countries with a published share in " + LATEST + ", highest first"),
      as: t("الحصة النظيفة تشمل النووي كما تعرّفه إمبر، وليست حصة المتجددة وحدها.", "The clean share includes nuclear as Ember defines it, and is not the renewables share alone."),
      cn: t("مصر في المرتبة " + r.rank + " من " + r.of + " بحصة نظيفة " + pct(ec, 1) + " في " + LATEST + "، مقابل وسيط " + pct(med, 1) + " للدول، و" + pct(wc, 1) + " للعالم (مؤشر Clean share، " + LATEST + "). أي أن نصف الدول المنشورة " + (ec >= med ? "تحتها" : "فوقها") + ".",
            "Egypt ranked " + r.rank + " of " + r.of + " with a clean share of " + pct(ec, 1) + " in " + LATEST + ", against a country median of " + pct(med, 1) + " and " + pct(wc, 1) + " for the world (indicator Clean share, " + LATEST + "). Half the reporting countries sit " + (ec >= med ? "below it" : "above it") + ".")
    };
  }
});

A({
  sec: "G", c: "rank", inds: ["total"], years: [LATEST],
  ta: "أين تقع كثافة انبعاثات مصر بين الدول",
  te: "Where Egypt's emissions intensity sits among countries",
  run: function () {
    var ei = V("total", LATEST, "i"), r = rankOf("total", EGY, LATEST, "i");
    if (ei === null || !r) return noData("لا توجد كثافة منشورة لمصر في هذه السنة.", "No published intensity for Egypt this year.");
    var all = countries().map(function (a) { return V("total", LATEST, "i", a.id); }).filter(function (v) { return v !== null; });
    var med = medianOf(all);
    var list = rankAt("total", LATEST, "i");
    var worst = list[0], best = list[list.length - 1];
    return {
      figs: [F(t("كثافة مصر", "Egypt intensity"), ei, "gCO₂e/kWh", EGY + ".total.i." + LATEST),
             F(t("الترتيب من الأعلى", "Rank from the top"), r.rank, "", "", t("من " + r.of, "of " + r.of)),
             F(t("وسيط الدول", "Median country"), med, "gCO₂e/kWh"),
             F(t("أعلى دولة", "Highest country"), worst.v, "gCO₂e/kWh", "", worst.id),
             F(t("أدنى دولة", "Lowest country"), best.v, "gCO₂e/kWh", "", best.id)],
      f: t("الكثافة = الانبعاثات (مليون طن) × 1000 ÷ التوليد (تيراواط ساعة)\nالترتيب من الأعلى إلى الأدنى: المرتبة 1 هي الأعلى كثافة",
           "Intensity = emissions (Mt) × 1000 ÷ generation (TWh)\nRanked highest first: rank 1 is the most intense"),
      as: t("الانبعاثات بدورة حياة كاملة حسب إمبر؛ الكثافة تقيس نظافة المزيج لا حجمه، ودولة صغيرة عالية الكثافة قد تنبعث أقل من دولة كبيرة منخفضة الكثافة.", "Emissions on Ember's full-lifecycle basis; intensity measures how clean the mix is, not how large it is, and a small intense grid can emit less in total than a large clean one."),
      cn: t("كثافة انبعاثات مصر " + fmtM(ei, 0) + " جم/كيلوواط ساعة في " + LATEST + "، وهي المرتبة " + r.rank + " من " + r.of + " من الأعلى، مقابل وسيط " + fmtM(med, 0) + "، وأعلى دولة " + fmtM(worst.v, 0) + " وأدنى دولة " + fmtM(best.v, 0) + " (مؤشر Emissions intensity، " + LATEST + ").",
            "Egypt's intensity was " + fmtM(ei, 0) + " gCO2e/kWh in " + LATEST + ", rank " + r.rank + " of " + r.of + " from the top, against a median of " + fmtM(med, 0) + ", with the highest country at " + fmtM(worst.v, 0) + " and the lowest at " + fmtM(best.v, 0) + " (indicator Emissions intensity, " + LATEST + ").")
    };
  }
});

A({
  sec: "G", c: "gap", inds: ["clean", "total"], years: [LATEST],
  ta: "كم تحتاج مصر لتبلغ متوسط العالم في النظافة",
  te: "What Egypt would need to reach the world's clean share",
  run: function () {
    var ec = V("clean", LATEST, "s"), wc = worldOf("clean", LATEST, "s");
    var g = V("total", LATEST), cl = V("clean", LATEST, "g");
    if (ec === null || wc === null || g === null || cl === null) return noData("لا توجد أرقام كافية لهذه السنة.", "Not enough published figures for this year.");
    var need = g * wc / 100, add = need - cl;
    return {
      figs: [F(t("الحصة النظيفة في مصر", "Egypt clean share"), ec, "%", EGY + ".clean.s." + LATEST),
             F(t("الحصة النظيفة في العالم", "World clean share"), wc, "%", "RG:World.clean.s." + LATEST),
             F(t("الفارق", "Gap"), wc - ec, "pp"),
             F(t("توليد مصر النظيف", "Egypt clean generation"), cl, "TWh", EGY + ".clean.g." + LATEST),
             F(t("النظيف المطلوب عند نفس الطلب", "Clean needed at the same demand"), need, "TWh", "", "", "CLEAN_NEEDED_WORLD_" + LATEST),
             F(t("الزيادة المطلوبة", "Additional clean needed"), add, "TWh", "", "", "CLEAN_ADD_WORLD_" + LATEST),
             F(t("مضاعفات التوليد النظيف الحالي", "Multiple of today's clean output"), cl > 0 ? need / cl : null, "×")],
      f: t("النظيف المطلوب = إجمالي التوليد " + LATEST + " × حصة العالم ÷ 100 = " + fmtM(g, "g") + " × " + fmtM(wc, 1) + " ÷ 100 = " + fmtM(need, "g") + " تيراواط ساعة\nالزيادة = " + fmtM(need, "g") + " − " + fmtM(cl, "g") + " = " + fmtM(add, "g") + " تيراواط ساعة",
           "Clean needed = " + LATEST + " total generation × world share ÷ 100 = " + fmtM(g, "g") + " × " + fmtM(wc, 1) + " ÷ 100 = " + fmtM(need, "g") + " TWh\nAdditional = " + fmtM(need, "g") + " − " + fmtM(cl, "g") + " = " + fmtM(add, "g") + " TWh"),
      as: t("الحساب يثبّت إجمالي التوليد عند رقم " + LATEST + " ولا يفترض نمواً؛ هو حساب «لو» لا توقع، ولا يقول كيف تُبنى القدرة ولا بأي تكلفة.", "The calculation holds total generation at its " + LATEST + " level and assumes no growth; it is a “what if”, not a forecast, and says nothing about how capacity would be built or at what cost."),
      cn: t("لتبلغ مصر حصة العالم النظيفة " + pct(wc, 1) + " عند إجمالي توليد " + LATEST + " نفسه، تحتاج " + fmtM(need, "g") + " تيراواط ساعة نظيفة بدل " + fmtM(cl, "g") + "، أي إضافة " + fmtM(add, "g") + " تيراواط ساعة، وهي " + fmt(add > 0 && cl > 0 ? need / cl : null, 2) + " أضعاف ما ولّدته في تلك السنة (مؤشرا Clean generation وTotal generation، " + LATEST + ").",
            "To reach the world's clean share of " + pct(wc, 1) + " at its own " + LATEST + " generation, Egypt would need " + fmtM(need, "g") + " TWh of clean output instead of " + fmtM(cl, "g") + ", an addition of " + fmtM(add, "g") + " TWh, or " + fmt(add > 0 && cl > 0 ? need / cl : null, 2) + " times what it generated that year (indicators Clean generation and Total generation, " + LATEST + ").")
    };
  }
});

A({
  sec: "G", c: "share", inds: ["clean"], years: [FIRST, LATEST],
  ta: "مصر مقابل خمس دول قريبة: الحصة النظيفة",
  te: "Egypt against five nearby countries: the clean share",
  run: function () {
    var peers = [EGY, "SAU", "ARE", "MAR", "TUR", "ZAF"];
    var rows = peers.map(function (id) {
      var a = V("clean", FIRST, "s", id), b = V("clean", LATEST, "s", id);
      return { id: id, a: a, b: b, d: (a === null || b === null) ? null : b - a };
    });
    var e = rows[0];
    if (e.b === null) return noData("لا توجد حصة نظيفة منشورة لمصر.", "No published clean share for Egypt.");
    var others = rows.slice(1).filter(function (r) { return r.b !== null; });
    var best = others.slice().sort(function (x, z) { return z.b - x.b; })[0] || null;
    return {
      figs: [F(t("مصر " + LATEST, "Egypt " + LATEST), e.b, "%", EGY + ".clean.s." + LATEST),
             F(t("مصر " + FIRST, "Egypt " + FIRST), e.a, "%", EGY + ".clean.s." + FIRST),
             F(t("تغيّر مصر", "Egypt change"), e.d, "pp"),
             best ? F(t("أعلى دولة في المجموعة", "Best in the group"), best.b, "%", best.id + ".clean.s." + LATEST, areaName(best.id)) : F("—", null, ""),
             best ? F(t("الفارق عن الأعلى", "Gap to the best"), best.b - e.b, "pp") : F("—", null, "")],
      html: tblHtml([t("الدولة", "Country"), FIRST + " %", LATEST + " %", t("التغيّر بالنقاط", "Change in pp")],
        rows.map(function (r) {
          return [areaName(r.id), r.a === null ? { miss: 1 } : { num: fmtM(r.a, "s") }, r.b === null ? { miss: 1 } : { num: fmtM(r.b, "s") },
                  r.d === null ? { miss: 1 } : { num: (r.d >= 0 ? "+" : "") + fmtM(r.d, "s") }];
        }),
        t("كل الحصص من مؤشر Clean share المنشور. الخلية «—» تعني أن المصدر لم ينشر رقماً، ولا تُقرأ صفراً.", "All shares from the published Clean share indicator. A “—” cell means no published figure, and is not read as zero.")),
      f: t("التغيّر بالنقاط = الحصة(" + LATEST + ") − الحصة(" + FIRST + ")\nمصر: " + fmtM(e.b, 1) + " − " + fmtM(e.a, 1) + " = " + (e.d >= 0 ? "+" : "") + fmtM(e.d, 1) + " نقطة",
           "Change in points = share(" + LATEST + ") − share(" + FIRST + ")\nEgypt: " + fmtM(e.b, 1) + " − " + fmtM(e.a, 1) + " = " + (e.d >= 0 ? "+" : "") + fmtM(e.d, 1) + " points"),
      as: t("المجموعة مختارة للمقارنة الجغرافية ولا تمثل متوسطاً؛ كل رقم منها منشور لدولته كما هو.", "The group is chosen for geographic comparison and is not an average; every figure is each country's own published value."),
      cn: t("في " + LATEST + " كانت حصة مصر النظيفة " + pct(e.b, 1) + "، " + (best ? (e.b >= best.b ? "وهي الأعلى في المجموعة" : "وأعلى دولة في المجموعة " + areaName(best.id) + " بحصة " + pct(best.b, 1) + "، بفارق " + fmtM(best.b - e.b, 1) + " نقطة") : "ولا تكفي بيانات المجموعة للمقارنة") + ". وتغيّرت حصة مصر " + (e.d >= 0 ? "+" : "") + fmtM(e.d, 1) + " نقطة عن " + FIRST + " (مؤشر Clean share، " + FIRST + " و" + LATEST + ").",
            "In " + LATEST + " Egypt's clean share was " + pct(e.b, 1) + ", " + (best ? (e.b >= best.b ? "the highest in the group" : "against " + areaName(best.id) + " at " + pct(best.b, 1) + ", a gap of " + fmtM(best.b - e.b, 1) + " points") : "and the group's data cannot carry the comparison") + ". Egypt's share moved " + (e.d >= 0 ? "+" : "") + fmtM(e.d, 1) + " points against " + FIRST + " (indicator Clean share, " + FIRST + " and " + LATEST + ").")
    };
  }
});

A({
  sec: "G", c: "share", inds: ["clean"], years: [FIRST, LATEST],
  ta: "حصة مصر من الكهرباء النظيفة في أفريقيا",
  te: "Egypt's share of Africa's clean electricity",
  run: function () {
    var e0 = V("clean", FIRST, "g"), e1 = V("clean", LATEST, "g");
    var a0 = regionOf("RG:Africa", "clean", FIRST, "g"), a1 = regionOf("RG:Africa", "clean", LATEST, "g");
    if (e0 === null || e1 === null || a0 === null || a1 === null) return noData("لا يوجد رقم نظيف منشور لأفريقيا في إحدى السنتين.", "No published clean figure for Africa in one of the two years.");
    var s0 = pctOf(e0, a0), s1 = pctOf(e1, a1);
    return {
      figs: [F(t("نظيف مصر " + LATEST, "Egypt clean " + LATEST), e1, "TWh", EGY + ".clean.g." + LATEST),
             F(t("نظيف أفريقيا " + LATEST, "Africa clean " + LATEST), a1, "TWh", "RG:Africa.clean.g." + LATEST),
             F(t("حصة مصر " + LATEST, "Egypt's share " + LATEST), s1, "%", "", "", "EGY_CLEAN_SHARE_AFRICA_" + LATEST),
             F(t("حصة مصر " + FIRST, "Egypt's share " + FIRST), s0, "%", "", "", "EGY_CLEAN_SHARE_AFRICA_" + FIRST),
             F(t("التغيّر", "Change"), s1 - s0, "pp")],
      f: t("حصة مصر من النظيف الأفريقي = " + fmtM(e1, "g") + " ÷ " + fmtM(a1, "g") + " × 100 = " + pct(s1, 1) + "\nوفي " + FIRST + " = " + fmtM(e0, "g") + " ÷ " + fmtM(a0, "g") + " × 100 = " + pct(s0, 1),
           "Egypt's share of Africa's clean output = " + fmtM(e1, "g") + " ÷ " + fmtM(a1, "g") + " × 100 = " + pct(s1, 1) + "\nIn " + FIRST + " = " + fmtM(e0, "g") + " ÷ " + fmtM(a0, "g") + " × 100 = " + pct(s0, 1)),
      as: t("«النظيف» هنا متجددة + نووي كما تعرّفه إمبر، ويشمل المائية والكتلة الحيوية.", "“Clean” here is renewables + nuclear as Ember defines it, including hydro and bioenergy."),
      cn: t("مصر ولّدت " + fmtM(e1, "g") + " تيراواط ساعة نظيفة في " + LATEST + "، أي " + pct(s1, 1) + " من النظيف في أفريقيا، مقابل " + pct(s0, 1) + " في " + FIRST + "؛ أي أن حصتها " + (s1 < s0 ? "تراجعت" : "تقدمت") + " " + fmtM(Math.abs(s1 - s0), 1) + " نقطة بينما نما نظيف القارة من " + fmtM(a0, "g") + " إلى " + fmtM(a1, "g") + " تيراواط ساعة (مؤشر Clean generation، " + FIRST + " و" + LATEST + ").",
            "Egypt generated " + fmtM(e1, "g") + " TWh of clean electricity in " + LATEST + ", " + pct(s1, 1) + " of Africa's clean output, against " + pct(s0, 1) + " in " + FIRST + "; its share " + (s1 < s0 ? "slipped" : "advanced") + " " + fmtM(Math.abs(s1 - s0), 1) + " points while the continent's clean output grew from " + fmtM(a0, "g") + " to " + fmtM(a1, "g") + " TWh (indicator Clean generation, " + FIRST + " and " + LATEST + ").")
    };
  }
});

A({
  sec: "G", c: "share", inds: ["total"], years: [LATEST],
  ta: "حصة مصر من انبعاثات المنطقة ومن انبعاثات العالم",
  te: "Egypt's share of regional and world power emissions",
  run: function () {
    var e = V("total", LATEST, "e"), m = regionOf("RG:MENA", "total", LATEST, "e"), w = worldOf("total", LATEST, "e");
    if (e === null || m === null || w === null) return noData("لا توجد انبعاثات منشورة لكل الأطراف في هذه السنة.", "No published emissions for all three parties this year.");
    return {
      figs: [F(t("انبعاثات مصر", "Egypt emissions"), e, "MtCO₂e", EGY + ".total.e." + LATEST),
             F(t("انبعاثات المنطقة", "MENA emissions"), m, "MtCO₂e", "RG:MENA.total.e." + LATEST),
             F(t("انبعاثات العالم", "World emissions"), w, "MtCO₂e", "RG:World.total.e." + LATEST),
             F(t("حصة مصر من المنطقة", "Egypt's share of MENA"), pctOf(e, m), "%", "", "", "EGY_EMIS_SHARE_MENA_" + LATEST),
             F(t("حصة مصر من العالم", "Egypt's share of the world"), pctOf(e, w), "%", "", "", "EGY_EMIS_SHARE_WORLD_" + LATEST)],
      f: t("الحصة = " + fmtM(e, "g") + " ÷ " + fmtM(m, "g") + " × 100 = " + pct(pctOf(e, m), 1) + " من المنطقة\nو" + fmtM(e, "g") + " ÷ " + fmtM(w, "g") + " × 100 = " + pct(pctOf(e, w), 2) + " من العالم",
           "Share = " + fmtM(e, "g") + " ÷ " + fmtM(m, "g") + " × 100 = " + pct(pctOf(e, m), 1) + " of MENA\nand " + fmtM(e, "g") + " ÷ " + fmtM(w, "g") + " × 100 = " + pct(pctOf(e, w), 2) + " of the world"),
      as: t("الانبعاثات بدورة حياة كاملة حسب إمبر، وتشمل الميثان والتصنيع، لا المداخن وحدها.", "Emissions are on Ember's full-lifecycle basis, including methane and manufacturing, not stack emissions alone."),
      cn: t("انبعاثات قطاع الكهرباء في مصر " + fmtM(e, 1) + " مليون طن في " + LATEST + "، أي " + pct(pctOf(e, m), 1) + " من انبعاثات المنطقة و" + pct(pctOf(e, w), 2) + " من انبعاثات العالم، مقابل حصة " + pct(pctOf(V("total", LATEST, "g"), regionOf("RG:MENA", "total", LATEST, "g")), 1) + " من توليد المنطقة (مؤشر Emissions، " + LATEST + "). الفرق بين حصتي الانبعاثات والتوليد هو أثر كثافة المزيج.",
            "Egypt's power-sector emissions were " + fmtM(e, 1) + " Mt in " + LATEST + ", " + pct(pctOf(e, m), 1) + " of MENA's and " + pct(pctOf(e, w), 2) + " of the world's, against a " + pct(pctOf(V("total", LATEST, "g"), regionOf("RG:MENA", "total", LATEST, "g")), 1) + " share of the region's generation (indicator Emissions, " + LATEST + "). The difference between the two shares is what the mix's intensity does.")
    };
  }
});

A({
  sec: "G", c: "gap", inds: ["total", "clean"], years: [LATEST],
  ta: "أين تقع مصر بين الدول الأكبر منها في النظافة",
  te: "Where Egypt sits on cleanliness among the countries above it",
  run: function () {
    var g = V("total", LATEST), ec = V("clean", LATEST, "s");
    if (g === null || ec === null) return noData("لا يوجد رقم منشور لمصر في هذه السنة.", "No published Egypt figure this year.");
    var bigger = countC(function (id) { return id !== EGY && (V("total", LATEST, "g", id) || 0) > g; });
    var dirty = bigger.filter(function (id) { var c = V("clean", LATEST, "s", id); return c !== null && c < ec; });
    var cleaner = bigger.filter(function (id) { var c = V("clean", LATEST, "s", id); return c !== null && c >= ec; });
    var top = dirty.slice().sort(function (a, b) { return (V("total", LATEST, "g", b) || 0) - (V("total", LATEST, "g", a) || 0); }).slice(0, 5);
    return {
      figs: [F(t("دول أكبر من مصر", "Countries larger than Egypt"), bigger.length, ""),
             F(t("منها أنظف من مصر", "of them cleaner than Egypt"), cleaner.length, ""),
             F(t("منها أقل نظافة", "of them less clean"), dirty.length, ""),
             F(t("حصة مصر النظيفة", "Egypt's clean share"), ec, "%", EGY + ".clean.s." + LATEST)],
      html: tblHtml([t("الدولة", "Country"), t("التوليد " + LATEST + " (تيراواط ساعة)", "Generation " + LATEST + " (TWh)"), t("الحصة النظيفة %", "Clean share %")],
        top.map(function (id) { return [areaName(id), { num: fmtM(V("total", LATEST, "g", id), "g") }, { num: fmtM(V("clean", LATEST, "s", id), "s") }]; }),
        t("أكبر خمس دول من التي تزيد عن مصر توليداً وحصتها النظيفة أقل منها.", "The five largest of the countries that out-generate Egypt with a lower clean share.")),
      f: t("الشرط: توليد الدولة > توليد مصر (" + fmtM(g, "g") + " تيراواط ساعة) وحصتها النظيفة < " + pct(ec, 1) + "\nالعدد = عدد الدول المستوفية للشرطين في " + LATEST,
           "Condition: the country's generation > Egypt's (" + fmtM(g, "g") + " TWh) and its clean share < " + pct(ec, 1) + "\nCount = countries meeting both in " + LATEST),
      as: t("المقارنة بالحجم المطلق لا بنصيب الفرد؛ لا يدخل عدد السكان في هذا الحساب لأن اللقطة لا تحمله.", "The comparison is by absolute size, not per person; population is not part of this snapshot, so it plays no part in the count."),
      cn: t("من " + bigger.length + " دولة تولّد أكثر من مصر في " + LATEST + "، " + cleaner.length + " أنظف منها و" + dirty.length + " فقط أقل نظافة. أي أن مصر في مؤخرة المجموعة الأكبر منها لا في مقدمتها، وحجمها الكبير لا يعني مزيجاً أنظف (مؤشرا Total generation وClean share، " + LATEST + ").",
            "Of the " + bigger.length + " countries generating more than Egypt in " + LATEST + ", " + cleaner.length + " are cleaner and only " + dirty.length + " are less clean. Egypt sits at the back of the group above it, not the front, and size does not mean a cleaner mix (indicators Total generation and Clean share, " + LATEST + ").")
    };
  }
});
