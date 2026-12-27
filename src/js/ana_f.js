/* Section F: comparison, the world, the data, and simulation (51-60) */
sec("F", "المقارنة والعالم والبيانات والمحاكاة", "Comparison, the world, the data, simulation");

A({
  sec: "F", c: "rank", inds: ["total"], years: [LATEST],
  ta: "إجمالي التوليد: مصر مقابل ست دول في " + LATEST,
  te: "Total generation: Egypt against six countries in " + LATEST,
  run: function () {
    var ids = ["EGY", "MAR", "DZA", "SAU", "ARE", "TUR", "ZAF"];
    var items = ids.map(function (id) { return { id: id, v: V("total", LATEST, "g", id) }; }).filter(function (o) { return o.v !== null; });
    var e = V("total", LATEST, "g");
    var sorted = items.slice().sort(function (a, b) { return b.v - a.v; });
    var rank = 1;
    sorted.forEach(function (o, i) { if (o.id === EGY) rank = i + 1; });
    return {
      figs: [F(t("توليد مصر", "Egypt's generation"), e, "TWh", EGY + ".total.g." + LATEST),
             F(t("أكبر دولة في المجموعة", "Largest in the group"), sorted[0].v, "TWh", sorted[0].id + ".total.g." + LATEST, areaName(sorted[0].id)),
             F(t("ترتيب مصر", "Egypt's rank"), rank, t("من " + items.length, "of " + items.length)),
             F(t("مضاعف أكبر دولة عن مصر", "Largest country's multiple of Egypt"), e ? sorted[0].v / e : null, "×")],
      html: svgBarsH({ items: items.map(function (o) { return { label: areaName(o.id), value: o.v, hi: o.id === EGY, color: o.id === EGY ? "#0d6b62" : "#7d8b96" }; }), fmt: function (x) { return fmtM(x, "g"); }, unit: "TWh", L: 130, rowH: 26 }),
      f: t("ترتيب المجموعة بإجمالي التوليد في " + LATEST + "، والمضاعف = توليد الأكبر ÷ توليد مصر.", "The group ranked by total generation in " + LATEST + "; the multiple = the largest ÷ Egypt."),
      as: t("المقارنة بالكمية لا بالفرد: عدد السكان وحجم الاقتصاد مختلفان.", "A comparison by quantity, not per person: populations and economies differ."),
      cn: t("توليد مصر " + fmtM(e, "g") + " تيراواط ساعة في " + LATEST + "، وهي المرتبة " + rank + " من " + items.length + " في هذه المجموعة، وأكبر دولة فيها " + areaName(sorted[0].id) + " بـ " + fmtM(sorted[0].v, "g") + " تيراواط ساعة (مؤشر Total generation).",
            "Egypt generated " + fmtM(e, "g") + " TWh in " + LATEST + ", rank " + rank + " of " + items.length + " in this group; the largest is " + areaName(sorted[0].id) + " at " + fmtM(sorted[0].v, "g") + " TWh (indicator Total generation).")
    };
  }
});

A({
  sec: "F", c: "rank", inds: ["clean"], years: [LATEST],
  ta: "الحصة النظيفة: ترتيب سبع دول في " + LATEST,
  te: "The clean share: seven countries ranked in " + LATEST,
  run: function () {
    var ids = ["EGY", "MAR", "DZA", "SAU", "ARE", "TUR", "ZAF"];
    var items = ids.map(function (id) { return { id: id, v: V("clean", LATEST, "s", id) }; }).filter(function (o) { return o.v !== null; });
    var sorted = items.slice().sort(function (a, b) { return b.v - a.v; });
    var rank = 1;
    sorted.forEach(function (o, i) { if (o.id === EGY) rank = i + 1; });
    return {
      figs: [F(t("حصة مصر النظيفة", "Egypt's clean share"), V("clean", LATEST, "s"), "%", EGY + ".clean.s." + LATEST),
             F(t("ترتيب مصر", "Egypt's rank"), rank, t("من " + items.length, "of " + items.length)),
             F(t("أعلى حصة", "Highest share"), sorted[0].v, "%", sorted[0].id + ".clean.s." + LATEST, areaName(sorted[0].id)),
             F(t("أدنى حصة", "Lowest share"), sorted[sorted.length - 1].v, "%", sorted[sorted.length - 1].id + ".clean.s." + LATEST, areaName(sorted[sorted.length - 1].id))],
      html: tblHtml([t("الدولة", "Country"), t("الحصة النظيفة %", "Clean share %")], sorted.map(function (o) { return [areaName(o.id), { num: fmtM(o.v, "s") }]; })),
      f: t("ترتيب الدول السبع بحصة الكهرباء النظيفة في " + LATEST + ".", "The seven countries ranked by clean electricity share in " + LATEST + "."),
      as: t("الحصة النظيفة تشمل النووي، وهو ما يرفع الإمارات. مصر لا نووي منشور لها.", "The clean share includes nuclear, which lifts the UAE. Egypt has no published nuclear."),
      cn: t("حصة مصر النظيفة " + pct(V("clean", LATEST, "s"), 1) + " في " + LATEST + " تضعها في المرتبة " + rank + " من " + items.length + " في المجموعة، مقابل " + pct(sorted[0].v, 1) + " في " + areaName(sorted[0].id) + " و" + pct(sorted[sorted.length - 1].v, 1) + " في " + areaName(sorted[sorted.length - 1].id) + " (مؤشر Clean).",
            "Egypt's clean share of " + pct(V("clean", LATEST, "s"), 1) + " in " + LATEST + " ranks " + rank + " of " + items.length + " in the group, against " + pct(sorted[0].v, 1) + " for " + areaName(sorted[0].id) + " and " + pct(sorted[sorted.length - 1].v, 1) + " for " + areaName(sorted[sorted.length - 1].id) + " (indicator Clean).")
    };
  }
});

A({
  sec: "F", c: "share", inds: ["total"], years: [LATEST],
  ta: "مصر كنسبة من كهرباء أفريقيا",
  te: "Egypt as a share of Africa's electricity",
  run: function () {
    var e = V("total", LATEST, "g"), a = V("total", "RG:Africa", LATEST, "g");
    return {
      figs: [F(t("توليد مصر", "Egypt's generation"), e, "TWh", EGY + ".total.g." + LATEST),
             F(t("توليد أفريقيا", "Africa's generation"), a, "TWh", "RG:Africa.total.g." + LATEST),
             F(t("حصة مصر", "Egypt's share"), a ? e / a * 100 : null, "%"),
             F(t("أكبر دولة أفريقية", "Largest African country"), rankAt("total", LATEST, "g").filter(function (o) { return ABY[o.id] && ABY[o.id].region === "Africa"; })[0].v, "TWh", "", areaName(rankAt("total", LATEST, "g").filter(function (o) { return ABY[o.id] && ABY[o.id].region === "Africa"; })[0].id))],
      f: t("حصة مصر = توليد مصر ÷ توليد أفريقيا × 100، وتجميع أفريقيا كما تنشره إمبر.", "Egypt's share = Egypt ÷ Africa × 100, with Africa as Ember publishes it."),
      as: t("تجميع أفريقيا يشمل تقديرات للدول غير المنشورة، كما تقول منهجية إمبر.", "Africa's aggregate includes estimates for countries that do not report, per Ember's methodology."),
      cn: t("توليد مصر " + fmtM(e, "g") + " تيراواط ساعة من أصل " + fmtM(a, "g") + " لأفريقيا في " + LATEST + "، أي " + pct(a ? e / a * 100 : null, 1) + " من كهرباء القارة (مؤشر Total generation).",
            "Egypt generated " + fmtM(e, "g") + " TWh of Africa's " + fmtM(a, "g") + " in " + LATEST + ", " + pct(a ? e / a * 100 : null, 1) + " of the continent's electricity (indicator Total generation).")
    };
  }
});

A({
  sec: "F", c: "gap", inds: ["clean", "total"], years: [LATEST],
  ta: "مصر والخليج: الحصة النظيفة والكثافة",
  te: "Egypt and the Gulf: clean share and intensity",
  run: function () {
    var e = V("clean", EGY, LATEST, "s"), s = V("clean", "SAU", LATEST, "s"), u = V("clean", "ARE", LATEST, "s");
    var ei = V("total", EGY, LATEST, "i"), si = V("total", "SAU", LATEST, "i"), ui = V("total", "ARE", LATEST, "i");
    return {
      figs: [F(t("حصة مصر النظيفة", "Egypt's clean share"), e, "%", EGY + ".clean.s." + LATEST),
             F(t("حصة السعودية", "Saudi share"), s, "%", "SAU.clean.s." + LATEST),
             F(t("حصة الإمارات", "UAE share"), u, "%", "ARE.clean.s." + LATEST),
             F(t("كثافة مصر", "Egypt's intensity"), ei, "gCO₂e/kWh", EGY + ".total.i." + LATEST),
             F(t("كثافة السعودية", "Saudi intensity"), si, "gCO₂e/kWh", "SAU.total.i." + LATEST),
             F(t("كثافة الإمارات", "UAE intensity"), ui, "gCO₂e/kWh", "ARE.total.i." + LATEST)],
      f: t("الحصة النظيفة من التوليد، والكثافة = الانبعاثات لكل كيلوواط ساعة. كلها أعمدة منشورة.", "Clean share of generation; intensity = emissions per kWh. All are published columns."),
      as: t("الحصة النظيفة والكثافة تقيسان شيئين مختلفين: الأولى مزيج، والثانية انبعاثات لكل وحدة.", "Clean share and intensity measure different things: a mix, and emissions per unit."),
      cn: t("في " + LATEST + " كانت الحصة النظيفة " + pct(e, 1) + " في مصر و" + pct(s, 1) + " في السعودية و" + pct(u, 1) + " في الإمارات، والكثافة " + fmtM(ei, 0) + " و" + fmtM(si, 0) + " و" + fmtM(ui, 0) + " جم لكل كيلوواط ساعة على الترتيب (مؤشرا Clean وEmissions intensity).",
            "In " + LATEST + " the clean share was " + pct(e, 1) + " in Egypt, " + pct(s, 1) + " in Saudi Arabia and " + pct(u, 1) + " in the UAE, with intensities of " + fmtM(ei, 0) + ", " + fmtM(si, 0) + " and " + fmtM(ui, 0) + " gCO₂e/kWh respectively (indicators Clean and Emissions intensity).")
    };
  }
});

A({
  sec: "F", c: "gap", inds: ["clean", "total"], years: [LATEST],
  ta: "كم تحتاج مصر لتصل إلى الحصة النظيفة العالمية؟",
  te: "What would it take for Egypt to reach the world's clean share?",
  run: function () {
    var e = V("clean", EGY, LATEST, "s"), w = V("clean", "RG:World", LATEST, "s"), tot = V("total", EGY, LATEST, "g");
    var need = (w - e) / 100 * tot;
    return {
      figs: [F(t("حصة مصر", "Egypt's share"), e, "%", EGY + ".clean.s." + LATEST),
             F(t("حصة العالم", "World share"), w, "%", "RG:World.clean.s." + LATEST),
             F(t("الفرق", "Gap"), w - e, t("نقطة", "pp")),
             F(t("تيراواط ساعة نظيفة إضافية مطلوبة", "Additional clean TWh needed"), need, "TWh")],
      f: t("الاحتياج = (حصة العالم − حصة مصر) ÷ 100 × إجمالي توليد مصر في " + LATEST + ".", "Need = (world share − Egypt's share) ÷ 100 × Egypt's total generation in " + LATEST + "."),
      as: t("حساب عند إجمالي توليد ثابت؛ لو نما الطلب سيتغير المطلوب. ليس توصية ولا خطة.", "Arithmetic at a fixed total generation; if demand grows the requirement changes. Not a recommendation or a plan."),
      cn: t("لبلوغ الحصة النظيفة العالمية (" + pct(w, 1) + " في " + LATEST + ") من موقع مصر الحالي (" + pct(e, 1) + ")، يلزم نحو " + fmtM(need, "g") + " تيراواط ساعة نظيفة إضافية عند إجمالي توليد " + fmtM(tot, "g") + " (مؤشرا Clean وTotal generation).",
            "Reaching the world clean share (" + pct(w, 1) + " in " + LATEST + ") from Egypt's current " + pct(e, 1) + " would need about " + fmtM(need, "g") + " more clean TWh at a total generation of " + fmtM(tot, "g") + " (indicators Clean and Total generation).")
    };
  }
});

A({
  sec: "F", c: "missing", inds: ["total"], years: [LATEST],
  ta: "تغطية البيانات: " + LATEST + " مقابل " + YEARS[YEARS.length - 1],
  te: "Data coverage: " + LATEST + " against " + YEARS[YEARS.length - 1],
  run: function () {
    var c1 = META.coverage[LATEST], c2 = META.coverage[YEARS[YEARS.length - 1]];
    var all = countries().length;
    return {
      figs: [F(t("دول لها رقم في " + LATEST, "Countries with a figure in " + LATEST), c1, "", "cov." + LATEST),
             F(t("دول لها رقم في " + YEARS[YEARS.length - 1], "Countries with a figure in " + YEARS[YEARS.length - 1]), c2, "", "cov." + YEARS[YEARS.length - 1]),
             F(t("دول بلا رقم في " + YEARS[YEARS.length - 1], "Countries without a figure in " + YEARS[YEARS.length - 1]), all - c2, ""),
             F(t("نسبة التغطية", "Coverage"), c2 / MAXCOV * 100, "%")],
      f: t("العد من اللقطة: عدد الدول بقيمة غير فارغة في صف Total generation لكل سنة.", "A count from the snapshot: countries with a non-empty Total generation value each year."),
      as: t("انخفاض التغطية في السنة الأحدث يعني أن الرقم القطري قد يكون موجوداً لبعض الدول فقط.", "Lower coverage in the newest year means the figure exists for only some countries."),
      cn: t("سنة " + LATEST + " لها رقم لـ" + c1 + " دولة، وسنة " + YEARS[YEARS.length - 1] + " لـ" + c2 + " فقط من " + all + "، أي تغطية " + pct(c2 / MAXCOV * 100, 1) + ". لهذا يستخدم البرنامج " + LATEST + " سنة أساس ويعرض " + YEARS[YEARS.length - 1] + " موسومة بأنها جزئية (مؤشر Total generation).",
            + LATEST + " has a figure for " + c1 + " countries and " + YEARS[YEARS.length - 1] + " for only " + c2 + " of " + all + ", coverage of " + pct(c2 / MAXCOV * 100, 1) + ". That is why the app uses " + LATEST + " as its base year and marks " + YEARS[YEARS.length - 1] + " as partial (indicator Total generation).")
    };
  }
});

A({
  sec: "F", c: "missing", inds: ["total", "gas", "solar", "wind"], years: [FIRST, LATEST],
  ta: "الفراغات في سلاسل مصر",
  te: "The gaps in Egypt's series",
  run: function () {
    var srcs = ["total", "demand", "gas", "oil", "coal", "hydro", "solar", "wind", "clean", "renewables", "imports"];
    var rows = srcs.map(function (s) {
      var c = cov(s, EGY);
      return { s: s, n: c.n, miss: c.missing.length, first: c.first, last: c.last, list: c.missing };
    });
    var withGaps = rows.filter(function (r) { return r.miss > 0; });
    return {
      figs: [F(t("سلاسل بلا أي فراغ", "Series with no gap"), rows.length - withGaps.length, t("من " + rows.length, "of " + rows.length)),
             F(t("أكبر عدد فراغات في سلسلة", "Most gaps in one series"), withGaps.length ? Math.max.apply(null, withGaps.map(function (r) { return r.miss; })) : 0, "")],
      html: tblHtml([t("السلسلة", "Series"), t("أول سنة", "First year"), t("آخر سنة", "Last year"), t("عدد القيم", "Values"), t("الفراغات", "Gaps")],
        rows.map(function (r) { return [N(r.s), { num: r.first || "—" }, { num: r.last || "—" }, { num: r.n }, { num: r.miss }]; }),
        t("الفراغ يعني خلية لم ينشرها المصدر، ولا يعني صفراً.", "A gap is a cell the source did not publish; it is not a zero.")),
      f: t("لكل سلسلة: عدد السنوات بقيمة منشورة، وعدد السنوات بلا قيمة.", "Per series: the years with a published value and the years without one."),
      as: t("السلاسل التي لم تنشرها إمبر لمصر أصلاً (مثل النووي) تظهر بصفر قيم، وهي ليست فراغاً بل غياب سلسلة.", "Series Ember never published for Egypt (nuclear, for example) show zero values: that is an absent series, not a gap."),
      cn: t(withGaps.length ? "أكثر السلاسل فراغاً هي " + N(withGaps.sort(function (a, b) { return b.miss - a.miss; })[0].s) + " بـ " + withGaps[0].miss + " سنة بلا رقم. السلاسل الأخرى لها قيمة منشورة في كل سنة من " + FIRST + " إلى " + YEARS[YEARS.length - 1] + " (مؤشرات إمبر المتعددة)."
        : "كل السلاسل المختبرة لمصر لها قيمة منشورة في كل سنة من " + FIRST + " إلى " + YEARS[YEARS.length - 1] + " (مؤشرات إمبر المتعددة).",
        withGaps.length ? "The series with most gaps is " + N(withGaps.sort(function (a, b) { return b.miss - a.miss; })[0].s) + " with " + withGaps[0].miss + " years without a figure. The other series have a published value in every year from " + FIRST + " to " + YEARS[YEARS.length - 1] + " (Ember indicators)."
        : "Every tested series for Egypt has a published value in every year from " + FIRST + " to " + YEARS[YEARS.length - 1] + " (Ember indicators).")
    };
  }
});

A({
  sec: "F", c: "scenario", inds: ["total", "clean"], years: [LATEST],
  ta: "محاكاة " + 2030 + ": انبعاثات الكهرباء بافتراضين",
  te: "Simulating " + 2030 + ": power emissions under two assumptions",
  ctl: [{ id: "growth", la: "نمو الطلب % سنوياً", le: "Demand growth % a year", def: 2, step: 0.5, min: -5, max: 15 },
        { id: "clean", la: "الحصة النظيفة في 2030 %", le: "Clean share in 2030 %", def: 30, step: 1, min: 0, max: 100 }],
  run: function (v) {
    var d0 = V("demand", LATEST), c0 = V("clean", LATEST, "s"), gasI = V("gas", LATEST, "i"), oilI = V("oil", LATEST, "i");
    var fs = V("fossil", LATEST, "s");
    var gasS = V("gas", LATEST, "s") / fs, oilS = V("oil", LATEST, "s") / fs;
    var d = d0 * Math.pow(1 + v.growth / 100, 2030 - LATEST);
    var clean = d * v.clean / 100, fossil = d - clean;
    var em = (fossil * gasS * gasI + fossil * oilS * oilI) / 1000;
    var em0 = V("total", LATEST, "e");
    return {
      figs: [F(t("الطلب في 2030", "Demand in 2030"), d, "TWh"),
             F(t("نظيف في 2030", "Clean in 2030"), clean, "TWh"),
             F(t("أحفوري في 2030", "Fossil in 2030"), fossil, "TWh"),
             F(t("انبعاثات 2030", "Emissions in 2030"), em, "MtCO₂e"),
             F(t("الفرق عن " + LATEST, "Change against " + LATEST), em - em0, "MtCO₂e"),
             F(t("الكثافة في 2030", "Intensity in 2030"), em * 1000 / d, "gCO₂e/kWh")],
      f: t("الطلب(2030) = الطلب(" + LATEST + ") × (1 + " + fmtM(v.growth / 100, 4) + ")^" + (2030 - LATEST) + "\nالنظيف = الطلب × " + fmtM(v.clean, 0) + "%\nالأحفوري = الطلب − النظيف، مقسوماً بنسب الغاز والوقود السائل في " + LATEST + "\nالانبعاثات = مجموع (وقود × كثافته) ÷ 1000",
           "Demand(2030) = demand(" + LATEST + ") × (1 + " + fmtM(v.growth / 100, 4) + ")^" + (2030 - LATEST) + "\nClean = demand × " + fmtM(v.clean, 0) + "%\nFossil = demand − clean, split by the gas and oil proportions of " + LATEST + "\nEmissions = Σ (fuel × its intensity) ÷ 1000"),
      as: t("الحصة النظيفة تصل إلى الرقم المختار في 2030 خطياً، وكثافة كل وقود مثبتة على " + LATEST + "، وتقسيم الوقود الأحفوري مثبت. هذه افتراضاتك أنت.", "The clean share reaches the chosen figure in 2030 in a straight line, each fuel's intensity is held at " + LATEST + ", and the fossil split is fixed. These are your assumptions."),
      cn: t("لو نما الطلب " + pct(v.growth, 1) + " سنوياً وبلغت الحصة النظيفة " + pct(v.clean, 0) + " في 2030، تصبح الانبعاثات نحو " + fmtM(em, "g") + " مليون طن، أي " + (em > em0 ? "أعلى" : "أقل") + " من " + fmtM(em0, "g") + " في " + LATEST + " بـ " + fmtM(Math.abs(em - em0), "g") + " (تقدير حسابي من مؤشرات Ember لسنة " + LATEST + ").",
            "If demand grew " + pct(v.growth, 1) + " a year and the clean share reached " + pct(v.clean, 0) + " in 2030, emissions would be about " + fmtM(em, "g") + " MtCO₂e, " + fmtM(Math.abs(em - em0), "g") + " " + (em > em0 ? "above" : "below") + " the " + fmtM(em0, "g") + " of " + LATEST + " (an arithmetic projection from Ember's " + LATEST + " indicators).")
    };
  }
});

A({
  sec: "F", c: "sens", inds: ["total"], years: [LATEST],
  ta: "الحساسية: ماذا يفعل فرق نقطة واحدة في النمو؟",
  te: "Sensitivity: what one point of growth does",
  run: function () {
    var d0 = V("demand", LATEST), gasI = V("gas", LATEST, "i"), oilI = V("oil", LATEST, "i");
    var fs = V("fossil", LATEST, "s"), gasS = V("gas", LATEST, "s") / fs, oilS = V("oil", LATEST, "s") / fs;
    var clean = V("clean", LATEST, "s");
    function emAt(g) {
      var d = d0 * Math.pow(1 + g / 100, 2030 - LATEST);
      var f = d * (1 - clean / 100);
      return { d: d, em: (f * gasS * gasI + f * oilS * oilI) / 1000 };
    }
    var lo = emAt(1), mid = emAt(2), hi = emAt(3);
    return {
      figs: [F(t("عند نمو 1%", "At 1% growth"), lo.em, "MtCO₂e", "", t("طلب " + fmtM(lo.d, "g") + " تيراواط ساعة", "demand " + fmtM(lo.d, "g") + " TWh")),
             F(t("عند نمو 2%", "At 2% growth"), mid.em, "MtCO₂e", "", t("طلب " + fmtM(mid.d, "g") + " تيراواط ساعة", "demand " + fmtM(mid.d, "g") + " TWh")),
             F(t("عند نمو 3%", "At 3% growth"), hi.em, "MtCO₂e", "", t("طلب " + fmtM(hi.d, "g") + " تيراواط ساعة", "demand " + fmtM(hi.d, "g") + " TWh")),
             F(t("فرق النقطة الواحدة", "Difference per point"), mid.em - lo.em, "MtCO₂e")],
      f: t("نفس معادلة المحاكاة: الطلب(2030) = الطلب(" + LATEST + ") × (1 + المعدل)^" + (2030 - LATEST) + "، والحصة النظيفة مثبتة عند " + fmtM(clean, 1) + "%، والانبعاثات = الأحفوري × كثافة مزيجه.",
           "The same simulation formula: demand(2030) = demand(" + LATEST + ") × (1 + rate)^" + (2030 - LATEST) + ", with the clean share held at " + fmtM(clean, 1) + "% and emissions = fossil × its blended intensity."),
      as: t("الحصة النظيفة مثبتة عند قيمة " + LATEST + "، وهو افتراض متحفظ يجعل النتيجة تتغير بالنمو وحده.", "The clean share is held at its " + LATEST + " value, a deliberately conservative assumption that lets growth alone move the result."),
      cn: t("كل نقطة مئوية إضافية في نمو الطلب تضيف نحو " + fmtM(mid.em - lo.em, "g") + " مليون طن انبعاثات في 2030 عند تثبيت الحصة النظيفة على " + pct(clean, 1) + " (تقدير حسابي من مؤشرات " + LATEST + ").",
            "Each extra percentage point of demand growth adds about " + fmtM(mid.em - lo.em, "g") + " MtCO₂e in 2030 with the clean share held at " + pct(clean, 1) + " (an arithmetic projection from the " + LATEST + " indicators).")
    };
  }
});

A({
  sec: "F", c: "scenario", inds: ["clean", "gas"], years: [LATEST],
  ta: "كم كهرباء نظيفة تحتاج مصر لتصل إلى حصة معينة، وكم انبعاث تُوفر؟",
  te: "How much clean electricity would a given share need, and how much emission would it avoid?",
  ctl: [{ id: "target", la: "الحصة النظيفة المستهدفة %", le: "Target clean share %", def: 40, step: 5, min: 0, max: 100 }],
  run: function (v) {
    var tot = V("total", LATEST, "g"), cl = V("clean", LATEST, "g"), cur = V("clean", LATEST, "s");
    var gasI = V("gas", LATEST, "i");
    var needShare = v.target - cur;
    var needTWh = needShare / 100 * tot;
    var saved = needTWh * gasI / 1000;
    return {
      figs: [F(t("الحصة الحالية", "Current share"), cur, "%", EGY + ".clean.s." + LATEST),
             F(t("الحصة المستهدفة", "Target share"), v.target, "%"),
             F(t("نظيف إضافي مطلوب", "Additional clean needed"), needTWh, "TWh"),
             F(t("انبعاثات مُوفَّرة لو حلّ محل الغاز", "Emissions avoided if it displaced gas"), saved, "MtCO₂e"),
             F(t("كنسبة من انبعاثات القطاع", "As a share of sector emissions"), V("total", LATEST, "e") ? saved / V("total", LATEST, "e") * 100 : null, "%")],
      f: t("نظيف إضافي = (الحصة المستهدفة − الحصة الحالية) ÷ 100 × إجمالي التوليد\nانبعاثات موفرة = نظيف إضافي × كثافة الغاز ÷ 1000",
           "Additional clean = (target − current) ÷ 100 × total generation\nEmissions avoided = additional clean × gas intensity ÷ 1000"),
      as: t("يفترض أن الكهرباء النظيفة الإضافية تحل محل الغاز تحديداً، وأن إجمالي التوليد لا يتغير، وأن كثافة الغاز " + fmtM(gasI, 0) + " جم/كيلوواط ساعة ثابتة. لو حلّت محل وقود آخر تغيّر الرقم.", "It assumes the extra clean electricity displaces gas specifically, total generation is unchanged, and gas intensity stays at " + fmtM(gasI, 0) + " g/kWh. Displacing another fuel would change the figure."),
      cn: t("للوصول إلى حصة نظيفة " + pct(v.target, 0) + " من موقع " + pct(cur, 1) + " في " + LATEST + "، يلزم نحو " + fmtM(needTWh, "g") + " تيراواط ساعة نظيفة إضافية، ولو حلّت محل الغاز لتجنّب نحو " + fmtM(saved, "g") + " مليون طن انبعاثات (تقدير حسابي من مؤشري Clean وEmissions intensity).",
            "Reaching a " + pct(v.target, 0) + " clean share from " + pct(cur, 1) + " in " + LATEST + " would need about " + fmtM(needTWh, "g") + " more clean TWh; displacing gas, that would avoid about " + fmtM(saved, "g") + " MtCO₂e (an arithmetic projection from Clean and Emissions intensity).")
    };
  }
});
