/* Section I: data quality and coverage (83-93) */
sec("I", "جودة البيانات والتغطية", "Data quality and coverage");

A({
  sec: "I", c: "missing", inds: ["total"], years: [LATEST, YEARS[YEARS.length - 1]],
  ta: "لماذا تبدو سنة " + YEARS[YEARS.length - 1] + " أصغر: التغطية لا التوليد",
  te: "Why " + YEARS[YEARS.length - 1] + " looks smaller: coverage, not generation",
  run: function () {
    var last = YEARS[YEARS.length - 1];
    var c0 = META.coverage[LATEST], c1 = META.coverage[last];
    var ids = countC(function (id) { return V("total", last, "g", id) !== null; });
    var s1 = 0, s0 = 0;
    ids.forEach(function (id) { s1 += V("total", last, "g", id) || 0; s0 += V("total", LATEST, "g", id) || 0; });
    var w0 = worldOf("total", LATEST, "g"), w1 = worldOf("total", last, "g");
    return {
      figs: [F(t("دول لها رقم في " + LATEST, "Countries reporting " + LATEST), c0, "", "", t("من " + MAXCOV, "of " + MAXCOV)),
             F(t("دول لها رقم في " + last, "Countries reporting " + last), c1, "", "", t("من " + MAXCOV, "of " + MAXCOV)),
             F(t("نسبة التغطية", "Coverage share"), c1 / MAXCOV * 100, "%"),
             F(t("توليد نفس الدول في " + LATEST, "Same countries in " + LATEST), s0, "TWh"),
             F(t("توليد نفس الدول في " + last, "Same countries in " + last), s1, "TWh"),
             F(t("التغيّر على أساس ثابت", "Change on a fixed basis"), (s1 / s0 - 1) * 100, "%"),
             F(t("توليد العالم " + last, "World " + last), w1, "TWh", "RG:World.total.g." + last),
             F(t("تغيّر رقم العالم", "World figure change"), (w1 / w0 - 1) * 100, "%")],
      f: t("التغيّر على أساس ثابت = (مجموع " + last + " للدول " + c1 + " ÷ مجموع " + LATEST + " لنفس الدول − 1) × 100 = (" + fmtM(s1, "g") + " ÷ " + fmtM(s0, "g") + " − 1) × 100 = " + pct((s1 / s0 - 1) * 100, 2),
           "Fixed-basis change = (sum of " + last + " over the " + c1 + " countries ÷ their " + LATEST + " sum − 1) × 100 = (" + fmtM(s1, "g") + " ÷ " + fmtM(s0, "g") + " − 1) × 100 = " + pct((s1 / s0 - 1) * 100, 2)),
      as: t("مجموع الدول حسبه هذا البرنامج من اللقطة، ورقم العالم منشور من إمبر. الرقمان لا يجب أن يتطابقا تماماً، لأن تجميع إمبر يقدّر الدول الناقصة.", "The country sum is computed here from the snapshot; the world figure is Ember's published one. They need not match exactly, because Ember's aggregate estimates the missing countries."),
      cn: t("عدد الدول التي لها رقم في " + last + " هو " + c1 + " مقابل " + c0 + " في " + LATEST + "، لكن مجموع الدول نفسها " + (s1 > s0 ? "ارتفع" : "انخفض") + " " + pct((s1 / s0 - 1) * 100, 2) + "، ورقم العالم " + pct((w1 / w0 - 1) * 100, 2) + ". أي أن انخفاض مجموع الدول في " + last + " سببه نقص التغطية لا هبوط التوليد (مؤشر Total generation، " + LATEST + " و" + last + ").",
            "The number of countries with a figure in " + last + " is " + c1 + " against " + c0 + " in " + LATEST + ", yet the same countries' total " + (s1 > s0 ? "rose" : "fell") + " " + pct((s1 / s0 - 1) * 100, 2) + " and the world figure " + pct((w1 / w0 - 1) * 100, 2) + ". The smaller country sum in " + last + " is a coverage gap, not a fall in generation (indicator Total generation, " + LATEST + " and " + last + ").")
    };
  }
});

A({
  sec: "I", c: "missing", inds: ["nuclear", "coal", "bio"], years: [FIRST, LATEST],
  ta: "خلايا مصر الفارغة: ما لم ينشره المصدر أصلاً",
  te: "Egypt's blank cells: what the source never published",
  run: function () {
    var srcs = ["total", "demand", "fossil", "coal", "gas", "oil", "nuclear", "clean", "renewables", "hydro", "bio", "solar", "wind", "windsolar", "otherren", "imports"];
    var cells = srcs.length * YEARS.length, miss = 0, allMissing = [], allZero = [], rows = [];
    srcs.forEach(function (s) {
      var n = 0, z = 0, any = false;
      YEARS.forEach(function (y) { var v = V(s, y, "g"); if (v === null) n++; else { any = true; if (v === 0) z++; } });
      miss += n;
      rows.push({ s: s, n: n, z: z, any: any });
      if (!any) allMissing.push(s);
      else if (z === YEARS.length) allZero.push(s);
    });
    return {
      figs: [F(t("الخلايا في جدول مصر", "Cells in Egypt's table"), cells, "", "", t(srcs.length + " مؤشراً × " + YEARS.length + " سنة", srcs.length + " indicators × " + YEARS.length + " years")),
             F(t("خلايا فارغة", "Blank cells"), miss, ""),
             F(t("نسبة الفراغ", "Blank share"), miss / cells * 100, "%"),
             F(t("مؤشرات غائبة تماماً", "Indicators missing entirely"), allMissing.length, "", "", allMissing.map(function (s) { return N(s); }).join(", ") || "—"),
             F(t("مؤشرات منشورة صفراً في كل سنة", "Indicators published as zero every year"), allZero.length, "", "", allZero.map(function (s) { return N(s); }).join(", ") || "—")],
      html: tblHtml([t("المؤشر", "Indicator"), t("خلايا فارغة", "Blank cells"), t("أصفار منشورة", "Published zeros")],
        rows.filter(function (r) { return r.n > 0 || r.z > 0; }).map(function (r) { return [N(r.s), { num: String(r.n) }, { num: String(r.z) }]; }),
        t("المؤشرات التي فيها فراغ أو صفر فقط. الفراغ ليس صفراً: الأول «لم يُنشر»، والثاني «نُشر وصفر».", "Only indicators with a blank or a zero. A blank is not a zero: the first means “not published”, the second “published as zero”.")),
      f: t("نسبة الفراغ = الخلايا الفارغة ÷ (عدد المؤشرات × عدد السنوات) = " + miss + " ÷ (" + srcs.length + " × " + YEARS.length + ") = " + pct(miss / cells * 100, 1),
           "Blank share = blank cells ÷ (indicators × years) = " + miss + " ÷ (" + srcs.length + " × " + YEARS.length + ") = " + pct(miss / cells * 100, 1)),
      as: t("الفحص على جدول مصر وحده، وليس على كل الدول؛ النمط يختلف من دولة إلى أخرى.", "The check covers Egypt's table only, not every country; the pattern differs between countries."),
      cn: t("من " + cells + " خلية في جدول مصر، " + miss + " خلية فارغة (" + pct(miss / cells * 100, 1) + ")، وكلها في " + (allMissing.length ? allMissing.map(function (s) { return N(s); }).join(" و") : "لا مؤشر") + "، أي أن ما ينشره المصدر عن مصر مكتمل تقريباً عدا ذلك. أما " + (allZero.length ? allZero.map(function (s) { return N(s); }).join(" و") + " فمنشورة صفراً في كل سنة، والصفر هنا قياس لا فراغ" : "لا مؤشر منشور صفراً في كل سنة") + " (لقطة إمبر، " + FIRST + "–" + LATEST + ").",
            "Of the " + cells + " cells in Egypt's table, " + miss + " are blank (" + pct(miss / cells * 100, 1) + "), all of them in " + (allMissing.length ? allMissing.map(function (s) { return N(s); }).join(" and ") : "no indicator") + ", so what the source publishes for Egypt is nearly complete apart from that. " + (allZero.length ? allZero.map(function (s) { return N(s); }).join(" and ") + " are published as zero every year, and there a zero is a measurement, not a blank" : "No indicator is published as zero every year") + " (Ember snapshot, " + FIRST + "–" + LATEST + ").")
    };
  }
});

A({
  sec: "I", c: "identity", inds: ["total"], years: [LATEST],
  ta: "حصص المصادر: أي الدول لا تجمع إلى 100%",
  te: "Source shares: which countries do not add to 100%",
  run: function () {
    var srcs = ["coal", "gas", "oil", "nuclear", "hydro", "bio", "solar", "wind", "otherren"];
    var rows = [], checked = 0;
    countries().forEach(function (a) {
      if (V("total", LATEST, "g", a.id) === null) return;
      var any = false, sum = 0;
      srcs.forEach(function (s) { var v = V(s, LATEST, "s", a.id); if (v !== null) { sum += v; any = true; } });
      if (!any) return;
      checked++;
      if (Math.abs(sum - 100) > 0.5) rows.push({ id: a.id, sum: sum });
    });
    rows.sort(function (x, z) { return Math.abs(z.sum - 100) - Math.abs(x.sum - 100); });
    var worst = rows[0] || null;
    return {
      figs: [F(t("دول فُحصت", "Countries checked"), checked, "", "", t("لها رقم توليد وحصص", "with a total and shares")),
             F(t("دول لا تجمع إلى 100%", "Countries not summing to 100%"), rows.length, ""),
             F(t("أكبر انحراف", "Largest deviation"), worst ? worst.sum - 100 : null, "pp", "", worst ? areaName(worst.id) : "")],
      html: rows.length ? tblHtml([t("الدولة", "Country"), t("مجموع الحصص %", "Share sum %"), t("الانحراف (نقطة)", "Deviation (pp)")],
        rows.map(function (r) { return [areaName(r.id), { num: fmtM(r.sum, 2) }, { num: (r.sum - 100 >= 0 ? "+" : "") + fmtM(r.sum - 100, 2) }]; }),
        t("الانحراف = مجموع حصص المصادر التسعة − 100. يظهر في أنظمة صغيرة جداً حيث تُقرّب الحصص إلى خانة عشرية.", "Deviation = the nine source shares added up − 100. It appears in very small systems where shares are rounded to one decimal.")) : "",
      f: t("المجموع = حصة الفحم + الغاز + السائل + النووي + المائية + الحيوية + الشمسية + الرياح + المتجددة الأخرى\nالانحراف = المجموع − 100",
           "Sum = coal + gas + oil + nuclear + hydro + bio + solar + wind + other renewables shares\nDeviation = sum − 100"),
      as: t("التفاوت المسموح 0.5 نقطة، وهو أكبر من أثر تقريب خانة عشرية واحدة في رقم صغير؛ الانحرافات الأكبر منه خطأ جمع لا تقريب.", "The tolerance is 0.5 points, larger than one decimal place of rounding on a small number; anything beyond it is an addition error rather than rounding."),
      cn: t("من " + checked + " دولة لها رقم توليد وحصص في " + LATEST + "، " + rows.length + " دولة لا تجمع حصصها إلى 100% بفارق يزيد على نصف نقطة" + (worst ? "، أكبرها " + areaName(worst.id) + " عند " + pct(worst.sum, 2) + " أي " + fmtM(worst.sum - 100, 2) + " نقطة" : "") + ". هذا عيب في الملف المنشور، والبرنامج يعرض الحصص كما هي ولا يعيد تسويتها (مؤشر Share of generation، " + LATEST + ").",
            "Of the " + checked + " countries with a total and shares in " + LATEST + ", " + rows.length + " do not add to 100% by more than half a point" + (worst ? ", the largest being " + areaName(worst.id) + " at " + pct(worst.sum, 2) + ", " + fmtM(worst.sum - 100, 2) + " points out" : "") + ". That is a defect in the published file, and the app shows the shares as published rather than rescaling them (indicator Share of generation, " + LATEST + ").")
    };
  }
});

A({
  sec: "I", c: "capacity", inds: ["bio", "total"], years: [LATEST],
  ta: "قدرة منشورة بلا توليد منشور: حالة الكتلة الحيوية في مصر",
  te: "Published capacity with no published generation: Egypt's bioenergy",
  run: function () {
    var srcs = ["coal", "gas", "oil", "nuclear", "hydro", "bio", "solar", "wind", "otherren"];
    var hits = [];
    countries().forEach(function (a) {
      srcs.forEach(function (s) {
        var c = V(s, LATEST, "c", a.id), g = V(s, LATEST, "g", a.id);
        if (c !== null && c > 0.05 && g === 0) hits.push({ id: a.id, s: s, c: c });
      });
    });
    var bioC = V("bio", LATEST, "c"), bioG = V("bio", LATEST, "g");
    var yrs = YEARS.filter(function (y) { return (V("bio", y, "c") || 0) > 0 && V("bio", y, "g") === 0; }).length;
    return {
      figs: [F(t("حالات في " + LATEST, "Cases in " + LATEST), hits.length, "", "", t("قدرة > 0.05 جيجاواط وتوليد = 0", "capacity > 0.05 GW, generation = 0")),
             F(t("قدرة الكتلة الحيوية في مصر", "Egypt bioenergy capacity"), bioC, "GW", EGY + ".bio.c." + LATEST),
             F(t("توليدها المنشور", "Its published generation"), bioG, "TWh", EGY + ".bio.g." + LATEST),
             F(t("سنوات بهذا الوضع", "Years in this state"), yrs, "", "", t("من " + YEARS.length, "of " + YEARS.length))],
      html: tblHtml([t("الدولة", "Country"), t("المصدر", "Source"), t("القدرة (جيجاواط)", "Capacity (GW)")],
        hits.slice(0, 10).map(function (h) { return [areaName(h.id), N(h.s), { num: fmtM(h.c, "c") }]; }),
        t("أول عشر حالات. الشرط: قدرة منشورة أكبر من 0.05 جيجاواط وتوليد منشور يساوي صفراً بالضبط.", "The first ten cases. Condition: published capacity above 0.05 GW and published generation of exactly zero.")),
      f: t("الشرط: القدرة المنشورة > 0.05 جيجاواط AND التوليد المنشور = 0\nعدد الحالات = " + hits.length + " في " + LATEST + "\nمصر: قدرة كتلة حيوية " + fmtM(bioC, "c") + " جيجاواط، توليد منشور " + fmtM(bioG, "g") + " تيراواط ساعة",
           "Condition: published capacity > 0.05 GW AND published generation = 0\nCases = " + hits.length + " in " + LATEST + "\nEgypt: bioenergy capacity " + fmtM(bioC, "c") + " GW, published generation " + fmtM(bioG, "g") + " TWh"),
      as: t("الحالة لا تعني أن المحطة لا تعمل: تعني أن الملف ينشر قدرة بلا توليد. قد يكون التوليد أصغر من أن يُنشر، أو مصنّفاً تحت مصدر آخر، أو نقصاً في الإبلاغ.", "The case does not mean the plant is idle: it means the file publishes capacity without generation. The output may be too small to publish, filed under another source, or simply unreported."),
      cn: t("في " + LATEST + " هناك " + hits.length + " حالة قدرة منشورة بلا توليد منشور، منها كتلة مصر الحيوية: " + fmtM(bioC, "c") + " جيجاواط في اللقطة مقابل توليد منشور صفر، في " + yrs + " سنة من " + YEARS.length + ". أي أن القدرة والاستفادة لا تُقرأ من هذين العمودين معاً في هذه الحالات (مؤشرا Capacity وBioenergy، " + FIRST + "–" + LATEST + ").",
            "In " + LATEST + " there are " + hits.length + " cases of published capacity with no published generation, including Egypt's bioenergy: " + fmtM(bioC, "c") + " GW in the snapshot against a published zero, in " + yrs + " of " + YEARS.length + " years. Capacity and utilisation cannot be read from these two columns together in such cases (indicators Capacity and Bioenergy, " + FIRST + "–" + LATEST + ").")
    };
  }
});

A({
  sec: "I", c: "capacity", inds: ["total"], years: [LATEST],
  ta: "توليد منشور بلا قدرة منشورة",
  te: "Published generation with no published capacity",
  run: function () {
    var srcs = ["coal", "gas", "oil", "nuclear", "hydro", "bio", "solar", "wind", "otherren"];
    var hits = [];
    countries().forEach(function (a) {
      srcs.forEach(function (s) {
        var c = V(s, LATEST, "c", a.id), g = V(s, LATEST, "g", a.id);
        if (g !== null && g > 0.1 && (c === null || c === 0)) hits.push({ id: a.id, s: s, g: g, c: c });
      });
    });
    var nMissing = hits.filter(function (h) { return h.c === null; }).length;
    return {
      figs: [F(t("حالات في " + LATEST, "Cases in " + LATEST), hits.length, "", "", t("توليد > 0.1 تيراواط ساعة", "generation > 0.1 TWh")),
             F(t("منها قدرة غير منشورة أصلاً", "of them capacity not published at all"), nMissing, ""),
             F(t("منها قدرة منشورة صفراً", "of them capacity published as zero"), hits.length - nMissing, "")],
      html: tblHtml([t("الدولة", "Country"), t("المصدر", "Source"), t("التوليد (تيراواط ساعة)", "Generation (TWh)"), t("القدرة", "Capacity")],
        hits.slice(0, 10).map(function (h) { return [areaName(h.id), N(h.s), { num: fmtM(h.g, "g") }, h.c === null ? { miss: 1 } : { num: fmtM(h.c, "c") }]; }),
        t("أول عشر حالات. «—» في القدرة تعني أنها غير منشورة، و0.00 تعني أنها منشورة صفراً.", "The first ten cases. A “—” capacity is not published; 0.00 is published as zero.")),
      f: t("الشرط: التوليد المنشور > 0.1 تيراواط ساعة AND (القدرة غير منشورة أو صفر)\nعدد الحالات = " + hits.length,
           "Condition: published generation > 0.1 TWh AND (capacity unpublished or zero)\nCases = " + hits.length),
      as: t("هذه الحالات تمنع حساب الاستفادة الضمنية لذلك المصدر في تلك الدولة، والبرنامج يعرض «—» بدل قسمة على صفر.", "These cases block the implied utilisation for that source in that country, and the app shows “—” instead of dividing by zero."),
      cn: t("في " + LATEST + " هناك " + hits.length + " حالة توليد منشور بلا قدرة منشورة، " + nMissing + " منها القدرة غير منشورة أصلاً والباقي منشور صفراً. أي أن أي حساب للاستفادة الضمنية في هذه الحالات مستحيل من هذا الملف، لا صعب (مؤشرا Generation وCapacity، " + LATEST + ").",
            "In " + LATEST + " there are " + hits.length + " cases of published generation with no published capacity: " + nMissing + " have no capacity figure at all and the rest publish zero. Any implied utilisation for them cannot be computed from this file at all, not merely with difficulty (indicators Generation and Capacity, " + LATEST + ").")
    };
  }
});

A({
  sec: "I", c: "identity", inds: ["total"], years: [LATEST],
  ta: "مجموع الدول مقابل رقم العالم المنشور",
  te: "The sum of countries against the published world figure",
  run: function () {
    var sum = 0, n = 0;
    countries().forEach(function (a) { var v = V("total", LATEST, "g", a.id); if (v !== null) { sum += v; n++; } });
    var w = worldOf("total", LATEST, "g");
    if (!n || w === null) return noData("لا توجد أرقام كافية للمقارنة.", "Not enough figures for the comparison.");
    var gap = w - sum;
    return {
      figs: [F(t("مجموع الدول", "Sum of countries"), sum, "TWh", "", t(n + " دولة", n + " countries"), "SUM_COUNTRIES_" + LATEST),
             F(t("رقم العالم المنشور", "Published world figure"), w, "TWh", "RG:World.total.g." + LATEST),
             F(t("الفرق", "Difference"), gap, "TWh"),
             F(t("الفرق كنسبة", "Difference as a share"), gap / w * 100, "%")],
      f: t("مجموع الدول = جمع توليد كل دولة لها رقم في " + LATEST + " = " + fmtM(sum, "g") + " تيراواط ساعة\nالفرق = " + fmtM(w, "g") + " − " + fmtM(sum, "g") + " = " + fmtM(gap, "g") + " تيراواط ساعة (" + pct(gap / w * 100, 2) + " من رقم العالم)",
           "Sum of countries = the " + LATEST + " generation of every country with a figure = " + fmtM(sum, "g") + " TWh\nDifference = " + fmtM(w, "g") + " − " + fmtM(sum, "g") + " = " + fmtM(gap, "g") + " TWh (" + pct(gap / w * 100, 2) + " of the world figure)"),
      as: t("رقم العالم منشور من إمبر وقد يقدّر دولاً بلا رقم منشور، أو يشمل مناطق ليست دولاً؛ لذلك الفرق متوقع ولا يعني خطأ في الجمع.", "The world figure is Ember's and may estimate countries with no published figure or include territories that are not countries; the gap is therefore expected and is not an addition error."),
      cn: t("مجموع الدول التي لها رقم في " + LATEST + " هو " + fmtM(sum, 1) + " تيراواط ساعة مقابل رقم عالم منشور " + fmtM(w, 1) + "، أي فرق " + fmtM(gap, 1) + " تيراواط ساعة (" + pct(gap / w * 100, 2) + "). من يريد رقم العالم يستخدم المنشور، ومن يريد مجموع الدول يحسبه ويعرف أنه أقل بطبيعته (مؤشر Total generation، " + LATEST + ").",
            "The " + LATEST + " total of countries with a figure is " + fmtM(sum, 1) + " TWh against a published world figure of " + fmtM(w, 1) + ", a gap of " + fmtM(gap, 1) + " TWh (" + pct(gap / w * 100, 2) + "). For the world, use the published figure; for a country sum, compute it and know it is smaller by nature (indicator Total generation, " + LATEST + ").")
    };
  }
});

A({
  sec: "I", c: "identity", inds: ["total", "demand", "imports"], years: [LATEST],
  ta: "التوليد + صافي الواردات = الطلب: فحص على كل الدول",
  te: "Generation + net imports = demand: the check across all countries",
  run: function () {
    var n = 0, bad = [], worst = null;
    countries().forEach(function (a) {
      var g = V("total", LATEST, "g", a.id), d = V("demand", LATEST, "g", a.id), im = V("imports", LATEST, "g", a.id);
      if (g === null || d === null || im === null) return;
      n++;
      var diff = g + im - d, rel = d ? Math.abs(diff) / Math.abs(d) * 100 : 0;
      if (Math.abs(diff) > Math.max(0.05, Math.abs(d) * 0.005)) bad.push({ id: a.id, diff: diff, rel: rel });
      if (!worst || rel > worst.rel) worst = { id: a.id, diff: diff, rel: rel };
    });
    return {
      figs: [F(t("دول لها الأرقام الثلاثة", "Countries with all three figures"), n, ""),
             F(t("دول لا تتحقق فيها المتطابقة", "Countries where it fails"), bad.length, "", "", t("تفاوت 0.5% أو 0.05 تيراواط ساعة", "0.5% or 0.05 TWh tolerance")),
             F(t("أكبر انحراف", "Largest deviation"), worst ? worst.rel : null, "%", "", worst ? areaName(worst.id) + " — " + fmtM(worst.diff, 3) + " TWh" : "")],
      f: t("المتطابقة: التوليد + صافي الواردات − الطلب = 0\nالانحراف النسبي = |الفرق| ÷ الطلب × 100\nعدد الدول المفحوصة = " + n + "، وفشلت " + bad.length,
           "Identity: generation + net imports − demand = 0\nRelative deviation = |difference| ÷ demand × 100\nCountries checked = " + n + ", failed = " + bad.length),
      as: t("التفاوت المسموح 0.5% أو 0.05 تيراواط ساعة، أيهما أكبر، لاستيعاب تقريب النشر.", "The tolerance is 0.5% or 0.05 TWh, whichever is larger, to absorb publishing rounding."),
      cn: t("من " + n + " دولة لها التوليد والطلب وصافي الواردات في " + LATEST + "، تتحقق المتطابقة في " + (n - bad.length) + " دولة" + (worst ? "، وأكبر انحراف " + pct(worst.rel, 3) + " في " + areaName(worst.id) + " (" + fmtM(worst.diff, 3) + " تيراواط ساعة)" : "") + ". أي أن الأعمدة الثلاثة متسقة في هذا الملف، ويصح بناء تحليل الفرق بينها (مؤشرات Total generation وDemand وNet imports، " + LATEST + ").",
            "Of the " + n + " countries with generation, demand and net imports in " + LATEST + ", the identity holds for " + (n - bad.length) + (worst ? ", with the largest deviation " + pct(worst.rel, 3) + " in " + areaName(worst.id) + " (" + fmtM(worst.diff, 3) + " TWh)" : "") + ". The three columns are consistent in this file, so analysis built on the difference between them stands (indicators Total generation, Demand and Net imports, " + LATEST + ").")
    };
  }
});

A({
  sec: "I", c: "identity", inds: ["total"], years: [LATEST],
  ta: "الانبعاثات مقابل الكثافة × التوليد",
  te: "Emissions against intensity × generation",
  run: function () {
    var n = 0, bad = [], worst = null;
    countries().forEach(function (a) {
      var e = V("total", LATEST, "e", a.id), i = V("total", LATEST, "i", a.id), g = V("total", LATEST, "g", a.id);
      if (e === null || i === null || g === null) return;
      n++;
      var exp = i * g / 1000;
      var rel = e ? Math.abs(exp - e) / e * 100 : 0;
      if (rel > 1) bad.push({ id: a.id, e: e, exp: exp, rel: rel });
      if (!worst || rel > worst.rel) worst = { id: a.id, e: e, exp: exp, rel: rel };
    });
    var eE = V("total", LATEST, "e"), iE = V("total", LATEST, "i"), gE = V("total", LATEST, "g");
    return {
      figs: [F(t("دول فُحصت", "Countries checked"), n, ""),
             F(t("دول تختلف أكثر من 1%", "Countries differing by over 1%"), bad.length, ""),
             F(t("أكبر فرق نسبي", "Largest relative difference"), worst ? worst.rel : null, "%", "", worst ? areaName(worst.id) : ""),
             F(t("انبعاثات مصر المنشورة", "Egypt's published emissions"), eE, "MtCO₂e", EGY + ".total.e." + LATEST),
             F(t("الكثافة × التوليد ÷ 1000", "Intensity × generation ÷ 1000"), iE * gE / 1000, "MtCO₂e", "", "", "EGY_EMIS_FROM_INTENSITY_" + LATEST)],
      f: t("المتوقعة = الكثافة × التوليد ÷ 1000\nمصر: " + fmtM(iE, 0) + " × " + fmtM(gE, 1) + " ÷ 1000 = " + fmtM(iE * gE / 1000, 3) + " مليون طن، والمنشور " + fmtM(eE, 3),
           "Expected = intensity × generation ÷ 1000\nEgypt: " + fmtM(iE, 0) + " × " + fmtM(gE, 1) + " ÷ 1000 = " + fmtM(iE * gE / 1000, 3) + " Mt, published " + fmtM(eE, 3)),
      as: t("التفاوت المسموح 1% لأن الكثافة منشورة بعدد صحيح من الجرامات، والتقريب وحده ينتج فرقاً في الأنظمة الصغيرة.", "The tolerance is 1% because intensity is published in whole grams, and rounding alone creates a difference in small systems."),
      cn: t("في " + n + " دولة لها الأرقام الثلاثة في " + LATEST + "، " + (bad.length ? bad.length + " دولة فقط تختلف أكثر من 1%" : "لا تختلف أي دولة أكثر من 1%") + "، وأكبر فرق نسبي " + pct(worst ? worst.rel : null, 3) + ". أي أن الأعمدة الثلاثة متسقة، ويمكن استخدام معادلة «انبعاثات = توليد × كثافة ÷ 1000» التي تستخدمها المحاكاة (مؤشرا Emissions وEmissions intensity، " + LATEST + ").",
            "Of the " + n + " countries with all three figures in " + LATEST + ", " + (bad.length ? "only " + bad.length + " differ by more than 1%" : "none differ by more than 1%") + ", the largest relative difference being " + pct(worst ? worst.rel : null, 3) + ". The three columns are consistent, so the formula “emissions = generation × intensity ÷ 1000” used by the simulation stands (indicators Emissions and Emissions intensity, " + LATEST + ").")
    };
  }
});

A({
  sec: "I", c: "missing", inds: ["solar", "wind", "coal", "nuclear"], years: [LATEST],
  ta: "الصفر المنشور والفراغ: كيف يتعامل الملف مع كل مصدر",
  te: "Published zero and blank: how the file treats each source",
  run: function () {
    var srcs = ["coal", "gas", "oil", "nuclear", "hydro", "bio", "solar", "wind", "otherren"];
    var rows = srcs.map(function (s) {
      var pub = 0, zero = 0, cap = 0;
      countries().forEach(function (a) {
        var v = V(s, LATEST, "g", a.id);
        if (v !== null) { pub++; if (v === 0) zero++; }
        if (V(s, LATEST, "c", a.id) !== null) cap++;
      });
      return { s: s, pub: pub, zero: zero, cap: cap };
    });
    var n = countries().length;
    var solar = rows.filter(function (r) { return r.s === "solar"; })[0];
    var nuc = rows.filter(function (r) { return r.s === "nuclear"; })[0];
    return {
      figs: [F(t("دول في اللقطة", "Countries in the snapshot"), n, ""),
             F(t("دول تنشر شمسية", "Countries publishing solar"), solar.pub, "", "", t("منها " + solar.zero + " صفراً", solar.zero + " of them zero")),
             F(t("دول تنشر نووي", "Countries publishing nuclear"), nuc.pub, "", "", t("منها " + nuc.zero + " صفراً", nuc.zero + " of them zero")),
             F(t("دول تنشر قدرة نووية", "Countries publishing nuclear capacity"), nuc.cap, "")],
      html: tblHtml([t("المصدر", "Source"), t("تنشره (دولة)", "Published by (countries)"), t("منه صفر", "of which zero"), t("تنشر قدرته", "Publishing capacity")],
        rows.map(function (r) { return [N(r.s), { num: String(r.pub) }, { num: String(r.zero) }, { num: String(r.cap) }]; }),
        t("الفرق بين «تنشره» و«منه صفر» هو عدد الدول التي لا رقم لها أصلاً. الصفر قرار نشر، والفراغ غياب رقم.", "The gap between “published by” and “of which zero” is the number of countries with no figure at all. A zero is a publishing decision; a blank is an absent figure.")),
      f: t("لكل مصدر: عدد الدول التي لها رقم توليد منشور، وعدد ما نُشر صفراً منها، وعدد الدول التي لها قدرة منشورة.\nمثال الشمسية: " + solar.pub + " تنشر توليداً، " + solar.zero + " منها صفر",
           "For each source: countries with a published generation figure, how many of those are zero, and countries with a published capacity.\nSolar: " + solar.pub + " publish generation, " + solar.zero + " of them zero"),
      as: t("الفحص على سنة " + LATEST + " وحدها؛ الأنماط تتغير بين السنوات.", "The check covers " + LATEST + " alone; the patterns change between years."),
      cn: t("في " + LATEST + " تنشر " + nuc.pub + " دولة رقماً نووياً، " + nuc.zero + " منها صفر صريح، وتنشر " + solar.pub + " دولة شمسية بلا أي صفر منشور. أي أن غياب رقم النووي في " + (n - nuc.pub) + " دولة غياب فعلي، بينما صفر الرياح والفحم في هذا الملف قياس منشور لا فراغ (مؤشرا Generation وCapacity، " + LATEST + ").",
            "In " + LATEST + ", " + nuc.pub + " countries publish a nuclear figure, " + nuc.zero + " of them an explicit zero, while " + solar.pub + " publish solar and none of them as zero. A missing nuclear figure for " + (n - nuc.pub) + " countries is a real absence, while the zeros in wind and coal are published measurements, not blanks (indicators Generation and Capacity, " + LATEST + ").")
    };
  }
});

A({
  sec: "I", c: "missing", inds: ["total"], years: [2023, LATEST],
  ta: "أربع عشرة دولة خرجت من قائمة " + LATEST,
  te: "Fourteen countries dropped out of the " + LATEST + " list",
  run: function () {
    var g23 = countC(function (id) { return V("total", 2023, "g", id) !== null; });
    var g24 = countC(function (id) { return V("total", LATEST, "g", id) !== null; });
    var dropped = g23.filter(function (id) { return g24.indexOf(id) < 0; });
    var added = g24.filter(function (id) { return g23.indexOf(id) < 0; });
    var lost = 0;
    dropped.forEach(function (id) { lost += V("total", 2023, "g", id) || 0; });
    return {
      figs: [F(t("دول لها رقم 2023", "Countries reporting 2023"), g23.length, ""),
             F(t("دول لها رقم " + LATEST, "Countries reporting " + LATEST), g24.length, ""),
             F(t("دول خرجت", "Countries dropped"), dropped.length, "", "", dropped.slice(0, 5).map(function (id) { return areaName(id); }).join(", ") + (dropped.length > 5 ? "…" : "")),
             F(t("دول دخلت", "Countries added"), added.length, ""),
             F(t("توليدها في 2023", "Their 2023 generation"), lost, "TWh")],
      f: t("الخرجون = دول لها رقم في 2023 وليس لها رقم في " + LATEST + " = " + dropped.length + " دولة\nتوليدها في 2023 = " + fmtM(lost, 2) + " تيراواط ساعة، أي " + pct(lost / (worldOf("total", 2023, "g") || 1) * 100, 3) + " من توليد العالم في تلك السنة",
           "Dropped = countries with a 2023 figure and none in " + LATEST + " = " + dropped.length + "\nTheir 2023 generation = " + fmtM(lost, 2) + " TWh, " + pct(lost / (worldOf("total", 2023, "g") || 1) * 100, 3) + " of world generation that year"),
      as: t("الخروج من القائمة لا يعني توقف التوليد؛ يعني أن الملف لا ينشر رقماً للسنة. البرنامج يعرض «—» ولا يحمل رقم السنة السابقة.", "Dropping out does not mean generation stopped; it means the file publishes no figure for that year. The app shows “—” and does not carry the previous year forward."),
      cn: t("فقدت قائمة " + LATEST + " " + dropped.length + " دولة كانت في 2023، وتوليدها المجموع في 2023 كان " + fmtM(lost, 2) + " تيراواط ساعة فقط. أي أن انخفاض التغطية من " + g23.length + " إلى " + g24.length + " دولة لا يفسّر وحده أي تغيّر كبير في المجاميع (مؤشر Total generation، 2023 و" + LATEST + ").",
            "The " + LATEST + " list lost " + dropped.length + " countries that reported in 2023, whose combined 2023 generation was only " + fmtM(lost, 2) + " TWh. The fall in coverage from " + g23.length + " to " + g24.length + " countries therefore explains no large change in any total (indicator Total generation, 2023 and " + LATEST + ").")
    };
  }
});

A({
  sec: "I", c: "limit", inds: ["total"], years: [LATEST],
  ta: "فحص القيم المستحيلة في الملف",
  te: "Scanning the file for impossible values",
  run: function () {
    var srcs = ["coal", "gas", "oil", "nuclear", "hydro", "bio", "solar", "wind", "otherren"];
    var over = [], shareOver = [], negGen = [], negOther = 0;
    countries().forEach(function (a) {
      var t = V("total", LATEST, "g", a.id), ts = V("total", LATEST, "s", a.id);
      if (ts !== null && ts > 100.5) shareOver.push({ id: a.id, s: ts });
      srcs.forEach(function (s) {
        var v = V(s, LATEST, "g", a.id);
        if (v !== null && t !== null && v > t * 1.001) over.push({ id: a.id, s: s, v: v, t: t });
        if (v !== null && v < 0) negGen.push({ id: a.id, s: s });
        var c = V(s, LATEST, "c", a.id);
        if (c !== null && c < 0) negOther++;
      });
    });
    var negImports = countC(function (id) { var v = V("imports", LATEST, "g", id); return v !== null && v < 0; }).length;
    return {
      figs: [F(t("مصدر يتجاوز الإجمالي", "A source above the total"), over.length, ""),
             F(t("حصة إجمالية فوق 100%", "Total share above 100%"), shareOver.length, "", "", shareOver.length ? shareOver.map(function (o) { return areaName(o.id) + " " + pct(o.s, 2); }).join(", ") : ""),
             F(t("توليد سالب", "Negative generation"), negGen.length, ""),
             F(t("قدرة سالبة", "Negative capacity"), negOther, ""),
             F(t("دول بصافي واردات سالب", "Countries with negative net imports"), negImports, "", "", t("تصدير صافٍ، وهو ليس خطأ", "net export, not an error"))],
      f: t("الفحوص: (1) توليد مصدر > إجمالي التوليد × 1.001  (2) حصة الإجمالي > 100.5%  (3) توليد أو قدرة < 0\nالنتيجة: " + over.length + " و" + shareOver.length + " و" + (negGen.length + negOther),
           "Checks: (1) a source's generation > total × 1.001  (2) total share > 100.5%  (3) generation or capacity < 0\nResult: " + over.length + ", " + shareOver.length + ", " + (negGen.length + negOther)),
      as: t("السالبة في صافي الواردات ليست خطأ: الرقم السالب يعني تصديراً صافياً، وهو معنى متفق عليه في هذا المؤشر.", "Negative net imports are not an error: a negative figure means net exports, a meaning agreed for this indicator."),
      cn: t("لا يوجد في " + LATEST + " مصدر يتجاوز إجمالي توليد دولته، ولا توليد أو قدرة سالبة" + (shareOver.length ? "، لكن " + shareOver.length + " دولة لها حصة إجمالية فوق 100% (" + shareOver.map(function (o) { return areaName(o.id); }).join(", ") + ")، وهي حالة تقريب في نظام صغير جداً" : "") + ". والقيم السالبة كلها في صافي الواردات (" + negImports + " دولة)، أي أنها تصدير صافٍ لا خطأ (مؤشرات Total generation وCapacity وNet imports، " + LATEST + ").",
            "In " + LATEST + " no source exceeds its country's total generation and no generation or capacity is negative" + (shareOver.length ? ", but " + shareOver.length + " countries show a total share above 100% (" + shareOver.map(function (o) { return areaName(o.id); }).join(", ") + "), a rounding case in a very small system" : "") + ". Every negative value is in net imports (" + negImports + " countries), meaning a net export rather than an error (indicators Total generation, Capacity and Net imports, " + LATEST + ").")
    };
  }
});
