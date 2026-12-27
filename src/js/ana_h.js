/* Section H: turning points and breaks (72-82) */
sec("H", "نقاط التحول والانكسارات", "Turning points and breaks");

A({
  sec: "H", c: "share", inds: ["clean"], years: [FIRST, LATEST],
  ta: "قاع الحصة النظيفة في مصر ثم تعافيها",
  te: "The trough in Egypt's clean share, and the recovery",
  run: function () {
    var lo = minYear("clean", EGY, "s"), now = V("clean", LATEST, "s"), y0 = V("clean", FIRST, "s");
    if (!lo || now === null || y0 === null) return noData("لا توجد حصة نظيفة منشورة تكفي لتحديد قاع.", "Not enough published clean shares to locate a trough.");
    var up = now - lo.v;
    return {
      figs: [F(t("الحصة " + FIRST, "Share " + FIRST), y0, "%", EGY + ".clean.s." + FIRST),
             F(t("القاع " + lo.y, "Trough " + lo.y), lo.v, "%", EGY + ".clean.s." + lo.y, t("أدنى سنة", "lowest year")),
             F(t("الحصة " + LATEST, "Share " + LATEST), now, "%", EGY + ".clean.s." + LATEST),
             F(t("التعافي من القاع", "Recovery from the trough"), up, "pp"),
             F(t("الفارق عن " + FIRST, "Gap to " + FIRST), now - y0, "pp"),
             F(t("سنوات التعافي", "Years of recovery"), LATEST - lo.y, "", "", t("سنة", "years"))],
      html: tblHtml([t("السنة", "Year"), t("الحصة النظيفة %", "Clean share %"), t("نظيف (تيراواط ساعة)", "Clean (TWh)")],
        [lo.y, lo.y + 1, LATEST - 1, LATEST].filter(function (y, i, a) { return y >= FIRST && a.indexOf(y) === i; }).map(function (y) {
          var s = V("clean", y, "s"), g = V("clean", y, "g");
          return [String(y), s === null ? { miss: 1 } : { num: fmtM(s, "s") }, g === null ? { miss: 1 } : { num: fmtM(g, "g") }];
        }),
        t("أربع سنوات حول القاع وفي آخره، لتقرأ المسار لا نقطة واحدة.", "Four years around the trough and at the end, to read the path rather than a point.")),
      f: t("التعافي = الحصة(" + LATEST + ") − الحصة(" + lo.y + ") = " + fmtM(now, 1) + " − " + fmtM(lo.v, 1) + " = " + fmtM(up, 1) + " نقطة\nمعدل التعافي = " + fmtM(up, 1) + " ÷ " + (LATEST - lo.y) + " سنة = " + fmtM(up / (LATEST - lo.y), 2) + " نقطة في السنة",
           "Recovery = share(" + LATEST + ") − share(" + lo.y + ") = " + fmtM(now, 1) + " − " + fmtM(lo.v, 1) + " = " + fmtM(up, 1) + " points\nRate of recovery = " + fmtM(up, 1) + " ÷ " + (LATEST - lo.y) + " years = " + fmtM(up / (LATEST - lo.y), 2) + " points a year"),
      as: t("القاع محسوب على السنوات حتى " + LATEST + " فقط؛ " + YEARS[YEARS.length - 1] + " سنة جزئية ولا تدخل في تحديد القاع.", "The trough is computed over years up to " + LATEST + " only; " + YEARS[YEARS.length - 1] + " is a partial year and is not used to locate it."),
      cn: t("بلغت الحصة النظيفة في مصر أدنى مستوى لها في " + lo.y + " عند " + pct(lo.v, 1) + "، ثم عادت إلى " + pct(now, 1) + " في " + LATEST + "، أي تعافٍ " + fmtM(up, 1) + " نقطة في " + (LATEST - lo.y) + " سنوات، لكنها ما زالت " + fmtM(Math.abs(now - y0), 1) + " نقطة " + (now < y0 ? "أقل" : "أعلى") + " من مستواها في " + FIRST + " (مؤشر Clean share، " + FIRST + "–" + LATEST + "). المسار على شكل حرف U لا خط هبوط واحد.",
            "Egypt's clean share reached its lowest point in " + lo.y + " at " + pct(lo.v, 1) + ", then returned to " + pct(now, 1) + " by " + LATEST + ", a recovery of " + fmtM(up, 1) + " points in " + (LATEST - lo.y) + " years, yet it is still " + fmtM(Math.abs(now - y0), 1) + " points " + (now < y0 ? "below" : "above") + " its " + FIRST + " level (indicator Clean share, " + FIRST + "–" + LATEST + "). The path is a U, not one long slide.")
    };
  }
});

A({
  sec: "H", c: "share", inds: ["gas", "total"], years: [FIRST, LATEST],
  ta: "قمة حصة الغاز ثم انحرافها",
  te: "The peak in gas's share, and the drift after it",
  run: function () {
    var hi = maxYear("gas", EGY, "s"), now = V("gas", LATEST, "s");
    var gHi = V("gas", hi ? hi.y : LATEST), gNow = V("gas", LATEST), tHi = V("total", hi ? hi.y : LATEST), tNow = V("total", LATEST);
    if (!hi || now === null || gHi === null || gNow === null) return noData("لا توجد حصة غاز منشورة تكفي لتحديد قمة.", "Not enough published gas shares to locate a peak.");
    return {
      figs: [F(t("قمة الحصة " + hi.y, "Peak share " + hi.y), hi.v, "%", EGY + ".gas.s." + hi.y),
             F(t("الحصة " + LATEST, "Share " + LATEST), now, "%", EGY + ".gas.s." + LATEST),
             F(t("التراجع", "Fall"), hi.v - now, "pp"),
             F(t("غاز " + hi.y, "Gas " + hi.y), gHi, "TWh", EGY + ".gas.g." + hi.y),
             F(t("غاز " + LATEST, "Gas " + LATEST), gNow, "TWh", EGY + ".gas.g." + LATEST),
             F(t("التغيّر في التوليد", "Change in output"), gNow - gHi, "TWh")],
      f: t("الحصة = توليد الغاز ÷ إجمالي التوليد × 100\n" + hi.y + ": " + fmtM(gHi, "g") + " ÷ " + fmtM(tHi, "g") + " × 100 = " + pct(hi.v, 1) +
           "\n" + LATEST + ": " + fmtM(gNow, "g") + " ÷ " + fmtM(tNow, "g") + " × 100 = " + pct(now, 1),
           "Share = gas ÷ total × 100\n" + hi.y + ": " + fmtM(gHi, "g") + " ÷ " + fmtM(tHi, "g") + " × 100 = " + pct(hi.v, 1) +
           "\n" + LATEST + ": " + fmtM(gNow, "g") + " ÷ " + fmtM(tNow, "g") + " × 100 = " + pct(now, 1)),
      as: t("القمة محسوبة حتى " + LATEST + "؛ الحصة تنخفض أيضاً إذا نما غير الغاز أسرع، ولو زاد توليد الغاز نفسه.", "The peak is computed up to " + LATEST + "; a share falls when something else grows faster, even if gas output itself rises."),
      cn: t("بلغت حصة الغاز قمتها في " + hi.y + " عند " + pct(hi.v, 1) + "، وانخفضت إلى " + pct(now, 1) + " في " + LATEST + " (" + fmtM(hi.v - now, 1) + " نقطة)، بينما " + (gNow >= gHi ? "زاد" : "قلّ") + " توليد الغاز نفسه من " + fmtM(gHi, "g") + " إلى " + fmtM(gNow, "g") + " تيراواط ساعة (مؤشرا Gas وShare of generation، " + hi.y + " و" + LATEST + "). أي أن التراجع في الحصة جاء من نمو غيره أسرع، لا من هبوط الغاز.",
            "Gas's share peaked in " + hi.y + " at " + pct(hi.v, 1) + " and fell to " + pct(now, 1) + " in " + LATEST + " (" + fmtM(hi.v - now, 1) + " points), while gas output itself " + (gNow >= gHi ? "rose" : "fell") + " from " + fmtM(gHi, "g") + " to " + fmtM(gNow, "g") + " TWh (indicators Gas and Share of generation, " + hi.y + " and " + LATEST + "). The share fell because other sources grew faster, not because gas output dropped.")
    };
  }
});

A({
  sec: "H", c: "intensity", inds: ["total"], years: [FIRST, LATEST],
  ta: "قمة كثافة الانبعاثات وما يعنيه هبوطها",
  te: "The peak in emissions intensity and what the fall implies",
  run: function () {
    var hi = maxYear("total", EGY, "i"), now = V("total", LATEST, "i"), g = V("total", LATEST);
    if (!hi || now === null || g === null) return noData("لا توجد كثافة منشورة تكفي لتحديد قمة.", "Not enough published intensity figures to locate a peak.");
    var avoided = g * (hi.v - now) / 1000;
    return {
      figs: [F(t("قمة الكثافة " + hi.y, "Peak intensity " + hi.y), hi.v, "gCO₂e/kWh", EGY + ".total.i." + hi.y),
             F(t("الكثافة " + LATEST, "Intensity " + LATEST), now, "gCO₂e/kWh", EGY + ".total.i." + LATEST),
             F(t("الهبوط", "Fall"), hi.v - now, "gCO₂e/kWh"),
             F(t("التوليد " + LATEST, "Generation " + LATEST), g, "TWh", EGY + ".total.g." + LATEST),
             F(t("انبعاثات كان الرقم سيتجنبها", "Emissions avoided by the fall"), avoided, "MtCO₂e", "", "", "INTENSITY_AVOIDED_" + LATEST)],
      f: t("الكثافة = الانبعاثات × 1000 ÷ التوليد\nالانبعاثات المتجنبة = التوليد(" + LATEST + ") × (الكثافة(" + hi.y + ") − الكثافة(" + LATEST + ")) ÷ 1000 = " + fmtM(g, "g") + " × " + fmtM(hi.v - now, 1) + " ÷ 1000 = " + fmtM(avoided, 2) + " مليون طن",
           "Intensity = emissions × 1000 ÷ generation\nEmissions avoided = generation(" + LATEST + ") × (intensity(" + hi.y + ") − intensity(" + LATEST + ")) ÷ 1000 = " + fmtM(g, "g") + " × " + fmtM(hi.v - now, 1) + " ÷ 1000 = " + fmtM(avoided, 2) + " Mt"),
      as: t("«المتجنبة» حساب «لو» يثبّت توليد " + LATEST + " ويكشف ما يعنيه فرق الكثافة وحده؛ ليست انبعاثات مقاسة ولا ادعاءً بسياسة معينة.", "“Avoided” is a “what if” that holds " + LATEST + " generation fixed and isolates what the intensity gap alone implies; it is not measured emissions and claims no particular policy."),
      cn: t("بلغت كثافة الانبعاثات في مصر " + fmtM(hi.v, 0) + " جم/كيلوواط ساعة في " + hi.y + " ثم هبطت إلى " + fmtM(now, 0) + " في " + LATEST + "، أي " + fmtM(hi.v - now, 1) + " جم. ولو بقي توليد " + LATEST + " " + fmtM(g, 1) + " تيراواط ساعة كما هو، فإن هذا الهبوط وحده يعادل " + fmtM(avoided, 2) + " مليون طن من الانبعاثات (مؤشرا Emissions intensity وTotal generation، " + hi.y + " و" + LATEST + ").",
            "Egypt's emissions intensity reached " + fmtM(hi.v, 0) + " gCO2e/kWh in " + hi.y + " and fell to " + fmtM(now, 0) + " in " + LATEST + ", a fall of " + fmtM(hi.v - now, 1) + " g. At " + LATEST + "'s " + fmtM(g, 1) + " TWh, that fall alone is worth " + fmtM(avoided, 2) + " Mt of emissions (indicators Emissions intensity and Total generation, " + hi.y + " and " + LATEST + ").")
    };
  }
});

A({
  sec: "H", c: "growth", inds: ["total"], years: [FIRST, LATEST],
  ta: "مسار الانبعاثات: أين بلغت ذروتها",
  te: "The emissions path: where the peak sits",
  run: function () {
    var hi = maxYear("total", EGY, "e"), y0 = V("total", FIRST, "e"), dip = V("total", 2020, "e");
    if (!hi || y0 === null) return noData("لا توجد انبعاثات منشورة تكفي لتحديد ذروة.", "Not enough published emissions to locate a peak.");
    var grew = (hi.v / y0 - 1) * 100;
    return {
      figs: [F(t("انبعاثات " + FIRST, "Emissions " + FIRST), y0, "MtCO₂e", EGY + ".total.e." + FIRST),
             F(t("الذروة " + hi.y, "Peak " + hi.y), hi.v, "MtCO₂e", EGY + ".total.e." + hi.y),
             F(t("النمو عن " + FIRST, "Growth over " + FIRST), grew, "%"),
             F(t("انبعاثات 2020", "Emissions 2020"), dip, "MtCO₂e", EGY + ".total.e.2020"),
             F(t("معدل النمو السنوي المركب", "CAGR"), cagrOf(y0, hi.v, hi.y - FIRST), "%")],
      html: tblHtml([t("السنة", "Year"), t("الانبعاثات (مليون طن)", "Emissions (MtCO₂e)"), t("التوليد (تيراواط ساعة)", "Generation (TWh)"), t("الكثافة (جم/كيلوواط ساعة)", "Intensity (gCO2e/kWh)")],
        [FIRST, 2010, 2015, 2019, 2020, LATEST].filter(function (y) { return y <= LATEST; }).map(function (y) {
          return [String(y), { num: fmtM(V("total", y, "e"), "e") }, { num: fmtM(V("total", y, "g"), "g") }, { num: fmtM(V("total", y, "i"), "i") }];
        }),
        t("ست سنوات مختارة تقرأ المسار: نمو مطرد، ثم انخفاض 2019–2020، ثم عودة إلى النمو.", "Six selected years read the path: steady growth, a fall in 2019–2020, then growth again.")),
      f: t("النمو = (الذروة ÷ القيمة الأولى − 1) × 100 = (" + fmtM(hi.v, 1) + " ÷ " + fmtM(y0, 1) + " − 1) × 100 = " + pct(grew, 1) +
           "\nالمعدل السنوي المركب = (" + fmtM(hi.v, 1) + " ÷ " + fmtM(y0, 1) + ")^(1 ÷ " + (hi.y - FIRST) + ") − 1 = " + pct(cagrOf(y0, hi.v, hi.y - FIRST), 1),
           "Growth = (peak ÷ first value − 1) × 100 = (" + fmtM(hi.v, 1) + " ÷ " + fmtM(y0, 1) + " − 1) × 100 = " + pct(grew, 1) +
           "\nCAGR = (" + fmtM(hi.v, 1) + " ÷ " + fmtM(y0, 1) + ")^(1 ÷ " + (hi.y - FIRST) + ") − 1 = " + pct(cagrOf(y0, hi.v, hi.y - FIRST), 1)),
      as: t("الذروة محسوبة حتى " + LATEST + "؛ لا يعني بلوغها في آخر سنة أن الانبعاثات لن ترتفع بعدها، بل يعني أنها لم تنكسر داخل هذه اللقطة.", "The peak is computed up to " + LATEST + "; reaching it in the last year does not mean emissions will not rise again, only that no break appears inside this snapshot."),
      cn: t("انبعاثات الكهرباء في مصر " + fmtM(hi.v, 1) + " مليون طن في " + hi.y + "، وهي أعلى قيمة في اللقطة، مقابل " + fmtM(y0, 1) + " في " + FIRST + " (" + pct(grew, 0) + "). انخفضت إلى " + fmtM(dip, 1) + " في 2020 ثم عادت إلى النمو، ولم تنكسر الذروة داخل البيانات (مؤشر Emissions، " + FIRST + "–" + LATEST + ").",
            "Egypt's power emissions were " + fmtM(hi.v, 1) + " Mt in " + hi.y + ", the highest in the snapshot, against " + fmtM(y0, 1) + " in " + FIRST + " (" + pct(grew, 0) + "). They fell to " + fmtM(dip, 1) + " in 2020 and resumed growing; no break in the peak appears inside the data (indicator Emissions, " + FIRST + "–" + LATEST + ").")
    };
  }
});

A({
  sec: "H", c: "growth", inds: ["total"], years: [FIRST, LATEST],
  ta: "سنوات هبط فيها التوليد، وأطول ثبات",
  te: "The years generation fell, and the longest plateau",
  run: function () {
    var s = yoySeries("total", EGY, "g");
    if (s.length < 3) return noData("لا توجد سنوات متتالية كافية.", "Not enough consecutive years.");
    var falls = s.filter(function (x) { return x.pct < 0; });
    var worst = falls.slice().sort(function (a, b) { return a.pct - b.pct; })[0] || null;
    var g19 = V("total", 2019), g20 = V("total", 2020), g24 = V("total", LATEST);
    if (g19 === null || g20 === null || g24 === null) return noData("لا توجد أرقام منشورة لسنوات المقارنة.", "No published figures for the comparison years.");
    return {
      figs: [F(t("سنوات هبوط بين " + FIRST + " و" + LATEST, "Falling years " + FIRST + "–" + LATEST), falls.length, "", "", t("من " + s.length + " سنة مقاسة", "of " + s.length + " measured years")),
             worst ? F(t("أكبر هبوط " + worst.y, "Largest fall " + worst.y), worst.pct, "%") : F("—", null, ""),
             F(t("التوليد 2019", "Generation 2019"), g19, "TWh", EGY + ".total.g.2019"),
             F(t("التوليد 2020", "Generation 2020"), g20, "TWh", EGY + ".total.g.2020"),
             F(t("التغيّر 2019→2020", "Change 2019→2020"), (g20 / g19 - 1) * 100, "%"),
             F(t("التوليد " + LATEST, "Generation " + LATEST), g24, "TWh", EGY + ".total.g." + LATEST),
             F(t("نمو 2019→" + LATEST, "Growth 2019→" + LATEST), (g24 / g19 - 1) * 100, "%")],
      f: t("نمو السنة = (توليد السنة ÷ توليد السنة السابقة − 1) × 100\n2020: (" + fmtM(g20, "g") + " ÷ " + fmtM(g19, "g") + " − 1) × 100 = " + pct((g20 / g19 - 1) * 100, 2),
           "Year growth = (this year ÷ previous year − 1) × 100\n2020: (" + fmtM(g20, "g") + " ÷ " + fmtM(g19, "g") + " − 1) × 100 = " + pct((g20 / g19 - 1) * 100, 2)),
      as: t("الهبوط يعني انخفاض الرقم المنشور، ولا يقول سببه؛ قد يكون طلباً أو إنتاجاً أو إحصاءً.", "A fall means the published figure went down and says nothing about why: demand, output or reporting could each do it."),
      cn: t("من " + s.length + " سنة مقاسة بين " + FIRST + " و" + LATEST + " هبط التوليد في " + falls.length + " سنة فقط" + (worst ? "، أكبرها " + worst.y + " بنسبة " + pct(worst.pct, 1) : "") + ". هبوط 2020 كان " + pct((g20 / g19 - 1) * 100, 1) + "، لكن " + LATEST + " أعلى من 2019 بـ " + pct((g24 / g19 - 1) * 100, 1) + "، فالثبات كان قصيراً داخل اتجاه صاعد (مؤشر Total generation، " + FIRST + "–" + LATEST + ").",
            "Of " + s.length + " measured years between " + FIRST + " and " + LATEST + ", generation fell in " + falls.length + " only" + (worst ? ", the largest in " + worst.y + " at " + pct(worst.pct, 1) : "") + ". The 2020 fall was " + pct((g20 / g19 - 1) * 100, 1) + ", but " + LATEST + " is " + pct((g24 / g19 - 1) * 100, 1) + " above 2019, so the plateau was short inside a rising trend (indicator Total generation, " + FIRST + "–" + LATEST + ").")
    };
  }
});

A({
  sec: "H", c: "growth", inds: ["solar", "total"], years: [FIRST, LATEST],
  ta: "قفزة الشمسية: سنة واحدة غيّرت المستوى",
  te: "The solar step: one year changed the level",
  run: function () {
    var a = V("solar", 2019), b = V("solar", 2020), c = V("solar", LATEST);
    var ca = V("solar", 2019, "c"), cb = V("solar", 2020, "c"), cc = V("solar", LATEST, "c");
    if (a === null || b === null || c === null) return noData("لا توجد أرقام شمسية منشورة لهذه السنوات.", "No published solar figures for these years.");
    return {
      figs: [F(t("شمسية 2019", "Solar 2019"), a, "TWh", EGY + ".solar.g.2019"),
             F(t("شمسية 2020", "Solar 2020"), b, "TWh", EGY + ".solar.g.2020"),
             F(t("قفزة 2020", "The 2020 jump"), (b / a - 1) * 100, "%"),
             F(t("شمسية " + LATEST, "Solar " + LATEST), c, "TWh", EGY + ".solar.g." + LATEST),
             F(t("معدل 2020–" + LATEST, "Rate 2020–" + LATEST), cagrOf(b, c, LATEST - 2020), "%"),
             F(t("حصة الشمسية " + LATEST, "Solar share " + LATEST), V("solar", LATEST, "s"), "%", EGY + ".solar.s." + LATEST),
             ca !== null && cc !== null ? F(t("القدرة الشمسية 2019 → " + LATEST, "Solar capacity 2019 → " + LATEST), cc - ca, "GW", "", t("من " + fmtM(ca, "c") + " إلى " + fmtM(cc, "c"), "from " + fmtM(ca, "c") + " to " + fmtM(cc, "c"))) : F("—", null, "")],
      f: t("القفزة = (شمسية 2020 ÷ شمسية 2019 − 1) × 100 = (" + fmtM(b, "g") + " ÷ " + fmtM(a, "g") + " − 1) × 100 = " + pct((b / a - 1) * 100, 0) +
           "\nالمعدل بعدها = (" + fmtM(c, "g") + " ÷ " + fmtM(b, "g") + ")^(1 ÷ " + (LATEST - 2020) + ") − 1 = " + pct(cagrOf(b, c, LATEST - 2020), 1),
           "Jump = (solar 2020 ÷ solar 2019 − 1) × 100 = (" + fmtM(b, "g") + " ÷ " + fmtM(a, "g") + " − 1) × 100 = " + pct((b / a - 1) * 100, 0) +
           "\nRate after it = (" + fmtM(c, "g") + " ÷ " + fmtM(b, "g") + ")^(1 ÷ " + (LATEST - 2020) + ") − 1 = " + pct(cagrOf(b, c, LATEST - 2020), 1)),
      as: t("القفزة تصف التوليد المنشور بين سنتين متتاليتين؛ لا تُنسب إلى مشروع بعينه، ولا تفصل أثر السعة عن أثر الشمس في تلك السنة.", "The step describes published generation between two consecutive years; it is attributed to no particular project and does not separate the effect of capacity from that of the year's sunshine."),
      cn: t("تضاعف توليد الشمسية في مصر أكثر من ثلاث مرات بين 2019 و2020 (" + fmtM(a, "g") + " إلى " + fmtM(b, "g") + " تيراواط ساعة، " + pct((b / a - 1) * 100, 0) + ")، ثم نما بمعدل " + pct(cagrOf(b, c, LATEST - 2020), 1) + " سنوياً حتى " + fmtM(c, "g") + " في " + LATEST + ". الشكل قفزة مستوى ثم انحدار، لا نمواً متساوياً؛ وحصة الشمسية بقيت " + pct(V("solar", LATEST, "s"), 1) + " من التوليد (مؤشرا Solar وShare of generation، 2019–" + LATEST + ").",
            "Egypt's solar output more than tripled between 2019 and 2020 (" + fmtM(a, "g") + " to " + fmtM(b, "g") + " TWh, " + pct((b / a - 1) * 100, 0) + "), then grew " + pct(cagrOf(b, c, LATEST - 2020), 1) + " a year to " + fmtM(c, "g") + " in " + LATEST + ". The shape is a step change followed by a slower climb, not steady growth; solar's share is still " + pct(V("solar", LATEST, "s"), 1) + " of generation (indicators Solar and Share of generation, 2019–" + LATEST + ").")
    };
  }
});

A({
  sec: "H", c: "growth", inds: ["wind", "total"], years: [2015, YEARS[YEARS.length - 1]],
  ta: "الرياح: رقم " + YEARS[YEARS.length - 1] + " الجزئي مقابل مسار السنوات الكاملة",
  te: "Wind: the partial " + YEARS[YEARS.length - 1] + " figure against the fully covered path",
  run: function () {
    var last = YEARS[YEARS.length - 1];
    var a = V("wind", 2015), b = V("wind", LATEST), c = V("wind", last);
    if (a === null || b === null || c === null) return noData("لا توجد أرقام رياح منشورة لهذه السنوات.", "No published wind figures for these years.");
    return {
      figs: [F(t("رياح 2015", "Wind 2015"), a, "TWh", EGY + ".wind.g.2015"),
             F(t("رياح " + LATEST, "Wind " + LATEST), b, "TWh", EGY + ".wind.g." + LATEST),
             F(t("معدل 2015–" + LATEST, "Rate 2015–" + LATEST), cagrOf(a, b, LATEST - 2015), "%"),
             F(t("رياح " + last + " (سنة جزئية)", "Wind " + last + " (partial year)"), c, "TWh", EGY + ".wind.g." + last),
             F(t("التغيّر " + LATEST + "→" + last, "Change " + LATEST + "→" + last), (c / b - 1) * 100, "%"),
             F(t("حصة الرياح " + LATEST, "Wind share " + LATEST), V("wind", LATEST, "s"), "%", EGY + ".wind.s." + LATEST)],
      f: t("المعدل السنوي المركب = (" + fmtM(b, "g") + " ÷ " + fmtM(a, "g") + ")^(1 ÷ " + (LATEST - 2015) + ") − 1 = " + pct(cagrOf(a, b, LATEST - 2015), 1) +
           "\nتغيّر " + last + " = (" + fmtM(c, "g") + " ÷ " + fmtM(b, "g") + " − 1) × 100 = " + pct((c / b - 1) * 100, 1) + "، لكن " + last + " سنة تغطيتها " + META.coverage[last] + " دولة من " + MAXCOV,
           "CAGR = (" + fmtM(b, "g") + " ÷ " + fmtM(a, "g") + ")^(1 ÷ " + (LATEST - 2015) + ") − 1 = " + pct(cagrOf(a, b, LATEST - 2015), 1) +
           "\n" + last + " change = (" + fmtM(c, "g") + " ÷ " + fmtM(b, "g") + " − 1) × 100 = " + pct((c / b - 1) * 100, 1) + ", but " + last + " covers " + META.coverage[last] + " of " + MAXCOV + " countries"),
      as: t("رقم " + last + " معروض في اللقطة لكنه من سنة تغطيتها جزئية، فلا يُستخدم لحساب اتجاه ولا معدل سنوي كامل. المعدل هنا محسوب حتى " + LATEST + " فقط.", "The " + last + " figure is in the snapshot but comes from a partial-coverage year, so it is used for no trend or full-year rate. The rate here is computed to " + LATEST + " only."),
      cn: t("نمت الرياح في مصر من " + fmtM(a, "g") + " تيراواط ساعة في 2015 إلى " + fmtM(b, "g") + " في " + LATEST + "، بمعدل " + pct(cagrOf(a, b, LATEST - 2015), 1) + " سنوياً، وحصتها " + pct(V("wind", LATEST, "s"), 1) + " من التوليد. رقم " + last + " (" + fmtM(c, "g") + " تيراواط ساعة) أعلى بـ " + pct((c / b - 1) * 100, 1) + "، لكنه من سنة تغطيتها جزئية ولا يُقرأ معدلاً سنوياً (مؤشر Wind، 2015–" + last + ").",
            "Egypt's wind output grew from " + fmtM(a, "g") + " TWh in 2015 to " + fmtM(b, "g") + " in " + LATEST + ", " + pct(cagrOf(a, b, LATEST - 2015), 1) + " a year, with a " + pct(V("wind", LATEST, "s"), 1) + " share of generation. The " + last + " figure (" + fmtM(c, "g") + " TWh) is " + pct((c / b - 1) * 100, 1) + " higher, but it comes from a partial-coverage year and is not read as a yearly rate (indicator Wind, 2015–" + last + ").")
    };
  }
});

A({
  sec: "H", c: "capacity", inds: ["total"], years: [2015, LATEST],
  ta: "القدرة نمت أسرع من التوليد: أثرها على الاستفادة",
  te: "Capacity outgrew generation: what it did to utilisation",
  run: function () {
    var c0 = V("total", 2015, "c"), c1 = V("total", LATEST, "c"), g0 = V("total", 2015), g1 = V("total", LATEST);
    if (c0 === null || c1 === null || g0 === null || g1 === null) return noData("لا توجد أرقام قدرة وتوليد منشورة لهذه السنوات.", "No published capacity and generation for these years.");
    var cc = cagrOf(c0, c1, LATEST - 2015), gc = cagrOf(g0, g1, LATEST - 2015);
    var f0 = cf("total", EGY, 2015), f1 = cf("total", EGY, LATEST);
    return {
      figs: [F(t("القدرة 2015", "Capacity 2015"), c0, "GW", EGY + ".total.c.2015"),
             F(t("القدرة " + LATEST, "Capacity " + LATEST), c1, "GW", EGY + ".total.c." + LATEST),
             F(t("نمو القدرة سنوياً", "Capacity growth a year"), cc, "%"),
             F(t("نمو التوليد سنوياً", "Generation growth a year"), gc, "%"),
             F(t("الاستفادة 2015", "Utilisation 2015"), f0, "%", "", "", "CF_" + 2015),
             F(t("الاستفادة " + LATEST, "Utilisation " + LATEST), f1, "%", "", "", "CF_" + LATEST),
             F(t("الفارق", "Change"), f1 - f0, "pp")],
      f: t("الاستفادة الضمنية = التوليد (تيراواط ساعة) ÷ (القدرة (جيجاواط) × 8.76) × 100\n2015: " + fmtM(g0, "g") + " ÷ (" + fmtM(c0, "c") + " × 8.76) × 100 = " + pct(f0, 1) +
           "\n" + LATEST + ": " + fmtM(g1, "g") + " ÷ (" + fmtM(c1, "c") + " × 8.76) × 100 = " + pct(f1, 1),
           "Implied utilisation = generation (TWh) ÷ (capacity (GW) × 8.76) × 100\n2015: " + fmtM(g0, "g") + " ÷ (" + fmtM(c0, "c") + " × 8.76) × 100 = " + pct(f0, 1) +
           "\n" + LATEST + ": " + fmtM(g1, "g") + " ÷ (" + fmtM(c1, "c") + " × 8.76) × 100 = " + pct(f1, 1)),
      as: t("الاستفادة الضمنية تقريب: تستخدم قدرة آخر السنة وتفترض أنها كانت قائمة طول السنة، وتخلط أنواعاً مختلفة في رقم واحد. هي مؤشر اتجاه لا قياس دقيق.", "Implied utilisation is an approximation: it uses year-end capacity, assumes it stood all year, and blends different technologies into one number. It is a directional indicator, not a precise measurement."),
      cn: t("نمت القدرة المركّبة في مصر بمعدل " + pct(cc, 1) + " سنوياً بين 2015 و" + LATEST + "، والتوليد بمعدل " + pct(gc, 1) + "، فانخفضت الاستفادة الضمنية من " + pct(f0, 1) + " إلى " + pct(f1, 1) + " (" + fmtM(f1 - f0, 1) + " نقطة). أي أن كل جيجاواط مركّب ولّد أقل في " + LATEST + " مما ولّده في 2015 (مؤشرا Total generation وCapacity، 2015 و" + LATEST + ").",
            "Egypt's installed capacity grew " + pct(cc, 1) + " a year between 2015 and " + LATEST + " and generation " + pct(gc, 1) + ", so implied utilisation fell from " + pct(f0, 1) + " to " + pct(f1, 1) + " (" + fmtM(f1 - f0, 1) + " points). Each installed gigawatt produced less in " + LATEST + " than in 2015 (indicators Total generation and Capacity, 2015 and " + LATEST + ").")
    };
  }
});

A({
  sec: "H", c: "decade", inds: ["clean"], years: [FIRST, LATEST],
  ta: "نمو الكهرباء النظيفة: ثلاثة عهود مختلفة",
  te: "Clean generation growth: three different periods",
  run: function () {
    var cuts = [FIRST, 2010, 2020, LATEST];
    var rows = [];
    for (var i = 1; i < cuts.length; i++) {
      var a = V("clean", cuts[i - 1]), b = V("clean", cuts[i]);
      rows.push({ y0: cuts[i - 1], y1: cuts[i], a: a, b: b, d: (a === null || b === null) ? null : b - a,
        cagr: (a !== null && b !== null && a > 0) ? cagrOf(a, b, cuts[i] - cuts[i - 1]) : null,
        perYear: (a !== null && b !== null) ? (b - a) / (cuts[i] - cuts[i - 1]) : null });
    }
    return {
      figs: rows.map(function (r) { return F(r.y0 + "–" + r.y1, r.cagr, "%", "", t("معدل سنوي مركب", "CAGR")); })
        .concat(rows.map(function (r) { return F(t("إضافة " + r.y0 + "–" + r.y1, "Added " + r.y0 + "–" + r.y1), r.perYear, "", "", t("تيراواط ساعة في السنة", "TWh a year")); })),
      html: tblHtml([t("الفترة", "Period"), t("من (تيراواط ساعة)", "From (TWh)"), t("إلى (تيراواط ساعة)", "To (TWh)"), t("الإضافة (تيراواط ساعة)", "Added (TWh)"), t("سنوياً (تيراواط ساعة)", "Per year (TWh)"), t("معدل سنوي مركب", "CAGR")],
        rows.map(function (r) {
          return [r.y0 + "–" + r.y1, { num: fmtM(r.a, "g") }, { num: fmtM(r.b, "g") }, { num: (r.d >= 0 ? "+" : "") + fmtM(r.d, "g") },
                  { num: fmtM(r.perYear, "g") }, { num: pct(r.cagr, 1) }];
        }),
        t("الفترات مقطوعة على حدود عقود ميلادية؛ الفترة الأخيرة " + (LATEST - 2020) + " سنوات لا عشراً.", "Periods are cut on calendar decades; the last one is " + (LATEST - 2020) + " years, not ten.")),
      f: t("الإضافة السنوية = (نظيف نهاية الفترة − نظيف بدايتها) ÷ عدد السنوات\n" + rows[0].y0 + "–" + rows[0].y1 + ": (" + fmtM(rows[0].b, "g") + " − " + fmtM(rows[0].a, "g") + ") ÷ " + (rows[0].y1 - rows[0].y0) + " = " + fmtM(rows[0].perYear, "g"),
           "Annual addition = (clean at end − clean at start) ÷ years\n" + rows[0].y0 + "–" + rows[0].y1 + ": (" + fmtM(rows[0].b, "g") + " − " + fmtM(rows[0].a, "g") + ") ÷ " + (rows[0].y1 - rows[0].y0) + " = " + fmtM(rows[0].perYear, "g")),
      as: t("المقارنة بالإضافات المطلقة لا بالنسب فقط، لأن قاعدة كل فترة مختلفة الحجم.", "The comparison uses absolute additions as well as rates, because each period starts from a different size."),
      cn: t("أضافت مصر " + fmtM(rows[0].perYear, 2) + " تيراواط ساعة نظيفة سنوياً في " + rows[0].y0 + "–" + rows[0].y1 + "، و" + fmtM(rows[1].perYear, 2) + " في " + rows[1].y0 + "–" + rows[1].y1 + "، و" + fmtM(rows[2].perYear, 2) + " في " + rows[2].y0 + "–" + rows[2].y1 + ". أي أن وتيرة الإضافة " + (rows[2].perYear > rows[1].perYear ? "تسارعت" : "تباطأت") + " في الفترة الأخيرة، والمعدل السنوي المركب " + pct(rows[2].cagr, 1) + " مقابل " + pct(rows[1].cagr, 1) + " في العقد السابق (مؤشر Clean generation، " + FIRST + "–" + LATEST + ").",
            "Egypt added " + fmtM(rows[0].perYear, 2) + " TWh of clean output a year in " + rows[0].y0 + "–" + rows[0].y1 + ", " + fmtM(rows[1].perYear, 2) + " in " + rows[1].y0 + "–" + rows[1].y1 + ", and " + fmtM(rows[2].perYear, 2) + " in " + rows[2].y0 + "–" + rows[2].y1 + ". The pace of addition " + (rows[2].perYear > rows[1].perYear ? "picked up" : "slowed") + " in the latest period, with a compound rate of " + pct(rows[2].cagr, 1) + " against " + pct(rows[1].cagr, 1) + " in the decade before (indicator Clean generation, " + FIRST + "–" + LATEST + ").")
    };
  }
});

A({
  sec: "H", c: "share", inds: ["clean"], years: [FIRST, LATEST],
  ta: "تقلّب الحصة النظيفة: هل تغيّر بعد القاع؟",
  te: "Volatility of the clean share: did it change after the trough?",
  run: function () {
    var ch = [];
    for (var i = 1; i < BROAD.length; i++) {
      var a = V("clean", BROAD[i - 1], "s"), b = V("clean", BROAD[i], "s");
      if (a !== null && b !== null) ch.push({ y: BROAD[i], d: b - a });
    }
    if (ch.length < 8) return noData("لا توجد تغيّرات كافية لقياس التقلّب.", "Not enough changes to measure volatility.");
    var cut = 2018;
    var early = ch.filter(function (x) { return x.y < cut; }), late = ch.filter(function (x) { return x.y >= cut; });
    var m0 = avgOf(early.map(function (x) { return Math.abs(x.d); })), m1 = avgOf(late.map(function (x) { return Math.abs(x.d); }));
    var big = ch.slice().sort(function (x, z) { return Math.abs(z.d) - Math.abs(x.d); })[0];
    return {
      figs: [F(t("متوسط التغيّر السنوي حتى 2017", "Average yearly move to 2017"), m0, "pp"),
             F(t("متوسط التغيّر السنوي من 2018", "Average yearly move from 2018"), m1, "pp"),
             F(t("أكبر تحرّك", "Largest single move"), big.d, "pp", "", t("سنة " + big.y, "year " + big.y)),
             F(t("عدد التغيّرات المقاسة", "Changes measured"), ch.length, "")],
      html: tblHtml([t("السنة", "Year"), t("تغيّر الحصة (نقطة)", "Share change (pp)")],
        ch.slice().sort(function (x, z) { return Math.abs(z.d) - Math.abs(x.d); }).slice(0, 6).map(function (x) { return [String(x.y), { num: (x.d >= 0 ? "+" : "") + fmtM(x.d, 2) }]; }),
        t("أكبر ستة تحرّكات سنوية في الحصة النظيفة.", "The six largest yearly moves in the clean share.")),
      f: t("متوسط التغيّر = مجموع |الحصة(س) − الحصة(س−1)| ÷ عدد السنوات\nحتى 2017: " + fmtM(m0, 2) + " نقطة في السنة\nمن 2018: " + fmtM(m1, 2) + " نقطة في السنة",
           "Average move = sum of |share(t) − share(t−1)| ÷ number of years\nTo 2017: " + fmtM(m0, 2) + " points a year\nFrom 2018: " + fmtM(m1, 2) + " points a year"),
      as: t("التقسيم عند 2018 اختير لأن القاع كان في 2017؛ أي تقسيم آخر يعطي رقماً مختلفاً، وهذا مذكور ليقرأ القارئ أثر الاختيار.", "The split at 2018 follows the 2017 trough; any other cut gives a different number, and that is stated so the choice is visible."),
      cn: t("كان متوسط التغيّر السنوي في الحصة النظيفة " + fmtM(m0, 2) + " نقطة حتى 2017، و" + fmtM(m1, 2) + " نقطة من 2018، أي فرق " + fmtM(Math.abs(m1 - m0), 2) + " نقطة في السنة فقط: التقلّب لم يتغيّر تغيّراً يُذكر، وما تغيّر هو اتجاه الحصة لا حجم حركتها. وأكبر تحرّك سنوي كان " + fmtM(big.d, 1) + " نقطة في " + big.y + " (مؤشر Clean share، " + FIRST + "–" + LATEST + ").",
            "The clean share moved " + fmtM(m0, 2) + " points a year on average to 2017 and " + fmtM(m1, 2) + " from 2018, a difference of only " + fmtM(Math.abs(m1 - m0), 2) + " points a year: volatility barely changed, and what changed was the direction of the share, not the size of its moves. The largest single move was " + fmtM(big.d, 1) + " points in " + big.y + " (indicator Clean share, " + FIRST + "–" + LATEST + ").")
    };
  }
});

A({
  sec: "H", c: "share", inds: ["clean"], years: [FIRST, LATEST],
  ta: "أطول سلسلة هبوط في الحصة النظيفة، وموقعها من الخط العام",
  te: "The longest run of falling clean share, and where the years sit against the trend",
  run: function () {
    var seq = [], run = 0, best = { n: 0, end: null, total: 0 }, cur = 0;
    for (var i = 1; i < BROAD.length; i++) {
      var a = V("clean", BROAD[i - 1], "s"), b = V("clean", BROAD[i], "s");
      if (a === null || b === null) continue;
      var d = b - a;
      seq.push({ y: BROAD[i], d: d });
      if (d < 0) { run++; cur += d; if (run > best.n) best = { n: run, end: BROAD[i], total: cur }; }
      else { run = 0; cur = 0; }
    }
    var fit = trendOf("clean", EGY, "s");
    if (!fit) return noData("لا توجد نقاط كافية لقياس اتجاه.", "Not enough points to fit a trend.");
    var below = 0, n = 0;
    BROAD.forEach(function (y) {
      var v = V("clean", y, "s");
      if (v === null) return;
      n++;
      if (v < fit.intercept + fit.slope * y) below++;
    });
    return {
      figs: [F(t("أطول سلسلة هبوط", "Longest falling run"), best.n, "years", "", t("انتهت في " + best.end, "ended in " + best.end)),
             F(t("مجموع الهبوط فيها", "Total fall in it"), best.total, "pp"),
             F(t("اتجاه الحصة", "Trend of the share"), fit.slope, "pp", "", t("نقطة في السنة", "points a year")),
             F(t("سنوات تحت الخط", "Years below the line"), below, "", "", t("من " + n, "of " + n)),
             F(t("سنوات فوق الخط", "Years above the line"), n - below, "", "", t("من " + n, "of " + n))],
      f: t("الاتجاه = ميل أفضل خط مستقيم على نقاط " + FIRST + "–" + LATEST + " (انحدار المربعات الصغرى) = " + fmtM(fit.slope, 3) + " نقطة في السنة\nالخط عند " + LATEST + " = " + fmtM(fit.intercept + fit.slope * LATEST, 1) + "% مقابل المنشور " + fmtM(V("clean", LATEST, "s"), 1) + "%",
           "Trend = slope of the best-fit line through " + FIRST + "–" + LATEST + " (least squares) = " + fmtM(fit.slope, 3) + " points a year\nLine at " + LATEST + " = " + fmtM(fit.intercept + fit.slope * LATEST, 1) + "% against the published " + fmtM(V("clean", LATEST, "s"), 1) + "%"),
      as: t("الخط المستقيم وصف حسابي لاتجاه عام، لا تنبؤ؛ والسلسلة لا تتوقف عند سنة واحدة.", "The straight line is an arithmetic summary of a general trend, not a forecast; a run ends at the first year that is not a fall."),
      cn: t("أطول سلسلة هبوط متتالية في الحصة النظيفة دامت " + best.n + " سنوات وانتهت في " + best.end + " بمجموع " + fmtM(Math.abs(best.total), 1) + " نقطة، والاتجاه العام " + fmtM(fit.slope, 3) + " نقطة في السنة. و" + below + " سنة من " + n + " كانت تحت خط الاتجاه، أي أن الهبوط لم يكن خطاً مستقيماً بل موجة (مؤشر Clean share، " + FIRST + "–" + LATEST + ").",
            "The longest consecutive fall in the clean share lasted " + best.n + " years, ended in " + best.end + " and cost " + fmtM(Math.abs(best.total), 1) + " points, while the overall trend is " + fmtM(fit.slope, 3) + " points a year. " + below + " of " + n + " years sat below the trend line, so the decline was a wave rather than a straight line (indicator Clean share, " + FIRST + "–" + LATEST + ").")
    };
  }
});
