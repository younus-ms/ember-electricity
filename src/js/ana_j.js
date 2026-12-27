/* Section J: targets and reverse simulation (94-104) */
sec("J", "أهداف وحساب عكسي", "Targets and reverse calculation");

A({
  sec: "J", c: "scenario", inds: ["clean", "demand"], years: [2017, LATEST],
  ta: "متى تبلغ الحصة النظيفة الهدف بالمعدلات المقاسة؟",
  te: "When does the clean share reach the target at the measured rates?",
  ctl: [{ id: "target", la: "الحصة النظيفة المستهدفة %", le: "Target clean share %", def: 30, step: 1, min: 5, max: 90 }],
  run: function (v) {
    var s0 = V("clean", 2017, "s"), s1 = V("clean", LATEST, "s");
    var c0 = V("clean", 2017), c1 = V("clean", LATEST), d0 = V("demand", 2017), d1 = V("demand", LATEST);
    if (s0 === null || s1 === null || c0 === null || c1 === null || d0 === null || d1 === null) return noData("لا توجد أرقام منشورة كافية لحساب المعدلين.", "Not enough published figures to compute both rates.");
    var gc = cagrOf(c0, c1, LATEST - 2017), gd = cagrOf(d0, d1, LATEST - 2017);
    var ratio = (1 + gc / 100) / (1 + gd / 100);
    var yrs = (ratio > 1 && s1 < v.target) ? Math.log(v.target / s1) / Math.log(ratio) : (s1 >= v.target ? 0 : null);
    return {
      figs: [F(t("الحصة النظيفة " + LATEST, "Clean share " + LATEST), s1, "%", EGY + ".clean.s." + LATEST),
             F(t("الهدف", "Target"), v.target, "%"),
             F(t("نمو النظيف المقاس", "Measured clean growth"), gc, "%", "", t("معدل سنوي مركب 2017–" + LATEST, "CAGR 2017–" + LATEST)),
             F(t("نمو الطلب المقاس", "Measured demand growth"), gd, "%", "", t("معدل سنوي مركب 2017–" + LATEST, "CAGR 2017–" + LATEST)),
             F(t("السنوات المطلوبة", "Years needed"), yrs, "years", "", yrs === null ? t("المعدل لا يبلغ الهدف", "the rate never reaches it") : ""),
             F(t("السنة", "Year"), yrs === null ? null : Math.round(LATEST + yrs), "", "", t("تقدير", "projection"))],
      f: t("الحصة(س) = الحصة(" + LATEST + ") × ((1 + نمو النظيف) ÷ (1 + نمو الطلب))^(س − " + LATEST + ")\nالسنوات = ln(" + fmt(v.target, 1) + " ÷ " + fmt(s1, 2) + ") ÷ ln((" + fmt(1 + gc / 100, 4) + ") ÷ (" + fmt(1 + gd / 100, 4) + ")) = " + (yrs === null ? "غير محدد" : fmt(yrs, 1)),
           "Share(t) = share(" + LATEST + ") × ((1 + clean growth) ÷ (1 + demand growth))^(t − " + LATEST + ")\nYears = ln(" + fmt(v.target, 1) + " ÷ " + fmt(s1, 2) + ") ÷ ln((" + fmt(1 + gc / 100, 4) + ") ÷ (" + fmt(1 + gd / 100, 4) + ")) = " + (yrs === null ? "undefined" : fmt(yrs, 1))),
      as: t("يفترض أن معدلي 2017–" + LATEST + " يستمران كما هما، وأن الطلب هو مقام الحصة. معدلان مقاسان من البيانات، والنتيجة حساب عليهما لا توقع.", "It assumes the 2017–" + LATEST + " rates continue unchanged and that demand is the denominator of the share. Both rates are measured from the data; the result is arithmetic on them, not a forecast."),
      cn: t("بمعدل نمو نظيف " + pct(gc, 1) + " سنوياً ومعدل طلب " + pct(gd, 1) + " (مقاسين 2017–" + LATEST + ")، تبلغ الحصة النظيفة " + pct(v.target, 0) + " بعد " + (yrs === null ? "أكثر من أي أفق معقول، لأن النظيف لا ينمو أسرع من الطلب" : fmt(yrs, 1) + " سنة، أي في نحو " + Math.round(LATEST + yrs)) + ". الهدف لا يتحقق بمواصلة الاتجاه، بل يحتاج تغييراً في أحد المعدلين (مؤشرا Clean generation وDemand، 2017–" + LATEST + ").",
            "At measured growth of " + pct(gc, 1) + " a year for clean output and " + pct(gd, 1) + " for demand (2017–" + LATEST + "), the clean share reaches " + pct(v.target, 0) + " after " + (yrs === null ? "longer than any plausible horizon, because clean output is not outgrowing demand" : fmt(yrs, 1) + " years, around " + Math.round(LATEST + yrs)) + ". Continuing the trend does not deliver the target; one of the two rates has to change (indicators Clean generation and Demand, 2017–" + LATEST + ").")
    };
  }
});

A({
  sec: "J", c: "scenario", inds: ["clean", "demand"], years: [LATEST],
  ta: "ما معدل النمو المطلوب للوصول إلى الهدف في سنة محددة؟",
  te: "What growth rate is needed to reach the target by a given year?",
  ctl: [{ id: "target", la: "الحصة النظيفة المستهدفة %", le: "Target clean share %", def: 30, step: 1, min: 5, max: 90 },
        { id: "ty", la: "سنة الهدف", le: "Target year", def: 2030, step: 1, min: 2026, max: 2060 }],
  run: function (v) {
    var c1 = V("clean", LATEST), d1 = V("demand", LATEST), s1 = V("clean", LATEST, "s");
    var d0 = V("demand", 2017), dA = V("demand", LATEST);
    if (c1 === null || d1 === null || s1 === null || d0 === null) return noData("لا توجد أرقام منشورة كافية.", "Not enough published figures.");
    var gd = cagrOf(d0, dA, LATEST - 2017);
    var n = Math.max(1, v.ty - LATEST);
    var demT = d1 * Math.pow(1 + gd / 100, n);
    var need = demT * v.target / 100;
    var req = needCagr(c1, need, n);
    var meas = cagrOf(V("clean", 2017), c1, LATEST - 2017);
    return {
      figs: [F(t("النظيف " + LATEST, "Clean " + LATEST), c1, "TWh", EGY + ".clean.g." + LATEST),
             F(t("الطلب " + LATEST, "Demand " + LATEST), d1, "TWh", EGY + ".demand.g." + LATEST),
             F(t("الطلب " + v.ty, "Demand " + v.ty), demT, "TWh", "", t("تقدير بمعدل " + fmt(gd, 1) + "%", "projection at " + fmt(gd, 1) + "%")),
             F(t("النظيف المطلوب " + v.ty, "Clean needed " + v.ty), need, "TWh", "", t("تقدير", "projection")),
             F(t("المعدل المطلوب", "Required growth"), req, "%", "", t("حساب عكسي", "reverse calculation")),
             F(t("المعدل المقاس 2017–" + LATEST, "Measured 2017–" + LATEST), meas, "%"),
             F(t("الفارق", "Gap"), req === null || meas === null ? null : req - meas, "pp", "", t("نقطة مئوية في السنة", "points a year"))],
      f: t("الطلب(" + v.ty + ") = " + fmtM(d1, "g") + " × (1 + " + fmt(gd / 100, 4) + ")^" + n + " = " + fmtM(demT, "g") + "\nالنظيف المطلوب = " + fmtM(demT, "g") + " × " + fmt(v.target, 0) + " ÷ 100 = " + fmtM(need, "g") + "\nالمعدل المطلوب = (" + fmtM(need, "g") + " ÷ " + fmtM(c1, "g") + ")^(1 ÷ " + n + ") − 1 = " + pct(req, 1),
           "Demand(" + v.ty + ") = " + fmtM(d1, "g") + " × (1 + " + fmt(gd / 100, 4) + ")^" + n + " = " + fmtM(demT, "g") + "\nClean needed = " + fmtM(demT, "g") + " × " + fmt(v.target, 0) + " ÷ 100 = " + fmtM(need, "g") + "\nRequired growth = (" + fmtM(need, "g") + " ÷ " + fmtM(c1, "g") + ")^(1 ÷ " + n + ") − 1 = " + pct(req, 1)),
      as: t("الطلب يُقدَّر بمعدل 2017–" + LATEST + " المقاس (" + fmt(gd, 1) + "% سنوياً)؛ لو نما الطلب أسرع لكبر الرقم المطلوب، ولو نما أبطأ صغر. الحساب لا يعرف سياسات ولا أسعاراً.", "Demand is projected at the measured 2017–" + LATEST + " rate (" + fmt(gd, 1) + "% a year); faster demand growth would raise the requirement and slower growth lower it. The calculation knows no policies or prices."),
      cn: t("للوصول إلى حصة نظيفة " + pct(v.target, 0) + " في " + v.ty + "، يحتاج النظيف في مصر أن ينمو " + pct(req, 1) + " سنوياً من " + fmtM(c1, "g") + " إلى " + fmtM(need, "g") + " تيراواط ساعة، مقابل معدل مقاس " + pct(meas, 1) + " بين 2017 و" + LATEST + ". أي أن المطلوب " + fmt((req !== null && meas) ? req / meas : null, 2) + " أضعاف الوتيرة المقاسة (مؤشرا Clean generation وDemand، " + LATEST + " و" + v.ty + ").",
            "To reach a " + pct(v.target, 0) + " clean share in " + v.ty + ", Egypt's clean output must grow " + pct(req, 1) + " a year from " + fmtM(c1, "g") + " to " + fmtM(need, "g") + " TWh, against a measured " + pct(meas, 1) + " between 2017 and " + LATEST + ". The requirement is " + fmt((req !== null && meas) ? req / meas : null, 2) + " times the measured pace (indicators Clean generation and Demand, " + LATEST + " and " + v.ty + ").")
    };
  }
});

A({
  sec: "J", c: "scenario", inds: ["clean"], years: [LATEST],
  ta: "كم تيراواط ساعة نظيفة يجب إضافتها كل سنة؟",
  te: "How many clean terawatt-hours a year would it take?",
  ctl: [{ id: "target", la: "الحصة النظيفة المستهدفة %", le: "Target clean share %", def: 30, step: 1, min: 5, max: 90 },
        { id: "ty", la: "سنة الهدف", le: "Target year", def: 2030, step: 1, min: 2026, max: 2060 }],
  run: function (v) {
    var c1 = V("clean", LATEST), d1 = V("demand", LATEST), d0 = V("demand", 2017);
    var c0 = V("clean", 2017);
    if (c1 === null || d1 === null || d0 === null || c0 === null) return noData("لا توجد أرقام منشورة كافية.", "Not enough published figures.");
    var gd = cagrOf(d0, d1, LATEST - 2017), n = Math.max(1, v.ty - LATEST);
    var demT = d1 * Math.pow(1 + gd / 100, n), need = demT * v.target / 100;
    var perYear = (need - c1) / n, measured = (c1 - c0) / (LATEST - 2017);
    return {
      figs: [F(t("النظيف " + LATEST, "Clean " + LATEST), c1, "TWh", EGY + ".clean.g." + LATEST),
             F(t("النظيف المطلوب " + v.ty, "Clean needed " + v.ty), need, "TWh", "", t("تقدير", "projection")),
             F(t("الإضافة السنوية المطلوبة", "Required addition a year"), perYear, "TWh", "", t("حساب عكسي", "reverse calculation")),
             F(t("الإضافة السنوية المقاسة 2017–" + LATEST, "Measured addition 2017–" + LATEST), measured, "TWh"),
             F(t("المضاعف", "Multiple"), measured > 0 ? perYear / measured : null, "×")],
      f: t("الإضافة السنوية = (النظيف المطلوب − النظيف الحالي) ÷ عدد السنوات = (" + fmtM(need, "g") + " − " + fmtM(c1, "g") + ") ÷ " + n + " = " + fmtM(perYear, "g") + " تيراواط ساعة في السنة\nالمقاسة = (" + fmtM(c1, "g") + " − " + fmtM(c0, "g") + ") ÷ " + (LATEST - 2017) + " = " + fmtM(measured, "g"),
           "Annual addition = (clean needed − clean today) ÷ years = (" + fmtM(need, "g") + " − " + fmtM(c1, "g") + ") ÷ " + n + " = " + fmtM(perYear, "g") + " TWh a year\nMeasured = (" + fmtM(c1, "g") + " − " + fmtM(c0, "g") + ") ÷ " + (LATEST - 2017) + " = " + fmtM(measured, "g")),
      as: t("الإضافة موزعة بالتساوي على السنوات؛ الواقع لا يوزّع بالتساوي، والمشاريع الكبيرة تظهر كقفزات لا كخط.", "The addition is spread evenly across years; reality does not, and large projects appear as steps rather than a line."),
      cn: t("تحتاج مصر إلى إضافة " + fmt(perYear, 2) + " تيراواط ساعة نظيفة كل سنة حتى " + v.ty + " لتبلغ " + pct(v.target, 0) + "، مقابل " + fmt(measured, 2) + " تيراواط ساعة في السنة مقاسة بين 2017 و" + LATEST + "، أي " + fmt(measured > 0 ? perYear / measured : null, 2) + " أضعاف الوتيرة الحالية (مؤشر Clean generation، " + LATEST + "–" + v.ty + ").",
            "Egypt would need to add " + fmt(perYear, 2) + " TWh of clean output every year to " + v.ty + " to reach " + pct(v.target, 0) + ", against " + fmt(measured, 2) + " TWh a year measured between 2017 and " + LATEST + ", or " + fmt(measured > 0 ? perYear / measured : null, 2) + " times the current pace (indicator Clean generation, " + LATEST + "–" + v.ty + ").")
    };
  }
});

A({
  sec: "J", c: "capacity", inds: ["solar", "total"], years: [LATEST],
  ta: "قدرة الشمسية المطلوبة لحصة شمسية مستهدفة",
  te: "The solar capacity a target solar share would need",
  ctl: [{ id: "target", la: "الحصة الشمسية المستهدفة %", le: "Target solar share %", def: 10, step: 1, min: 1, max: 50 },
        { id: "ty", la: "سنة الهدف", le: "Target year", def: 2030, step: 1, min: 2026, max: 2060 }],
  run: function (v) {
    var g1 = V("solar", LATEST), c1 = V("solar", LATEST, "c"), d1 = V("demand", LATEST), d0 = V("demand", 2017);
    var share = V("solar", LATEST, "s");
    if (g1 === null || c1 === null || d1 === null || d0 === null || c1 <= 0) return noData("لا توجد قدرة شمسية منشورة كافية لحساب الاستفادة.", "No published solar capacity sufficient to compute utilisation.");
    var f = cf("solar", EGY, LATEST), n = Math.max(1, v.ty - LATEST);
    var gd = cagrOf(d0, d1, LATEST - 2017), demT = d1 * Math.pow(1 + gd / 100, n);
    var genNeed = demT * v.target / 100, capNeed = genNeed / (8.76 * f / 100);
    return {
      figs: [F(t("شمسية " + LATEST, "Solar " + LATEST), g1, "TWh", EGY + ".solar.g." + LATEST),
             F(t("حصة الشمسية " + LATEST, "Solar share " + LATEST), share, "%", EGY + ".solar.s." + LATEST),
             F(t("الاستفادة الضمنية", "Implied utilisation"), f, "%", "", t("من القدرة المنشورة", "from published capacity")),
             F(t("الطلب " + v.ty, "Demand " + v.ty), demT, "TWh", "", t("تقدير", "projection")),
             F(t("التوليد الشمسي المطلوب", "Solar output needed"), genNeed, "TWh", "", t("تقدير", "projection")),
             F(t("القدرة المطلوبة", "Capacity needed"), capNeed, "GW", "", t("حساب عكسي", "reverse calculation")),
             F(t("القدرة الحالية", "Capacity today"), c1, "GW", EGY + ".solar.c." + LATEST),
             F(t("القدرة المطلوب إضافتها", "Capacity to add"), capNeed - c1, "GW")],
      f: t("الاستفادة = " + fmtM(g1, "g") + " ÷ (" + fmtM(c1, "c") + " × 8.76) × 100 = " + pct(f, 1) + "\nالتوليد المطلوب = " + fmtM(demT, "g") + " × " + fmt(v.target, 0) + " ÷ 100 = " + fmtM(genNeed, "g") + "\nالقدرة = " + fmtM(genNeed, "g") + " ÷ (8.76 × " + fmt(f / 100, 3) + ") = " + fmtM(capNeed, "c") + " جيجاواط",
           "Utilisation = " + fmtM(g1, "g") + " ÷ (" + fmtM(c1, "c") + " × 8.76) × 100 = " + pct(f, 1) + "\nOutput needed = " + fmtM(demT, "g") + " × " + fmt(v.target, 0) + " ÷ 100 = " + fmtM(genNeed, "g") + "\nCapacity = " + fmtM(genNeed, "g") + " ÷ (8.76 × " + fmt(f / 100, 3) + ") = " + fmtM(capNeed, "c") + " GW"),
      as: t("الاستفادة الضمنية لسنة " + LATEST + " مثبتة للسنوات القادمة، وهي تقريب من قدرة آخر السنة؛ ولو تحسنت الاستفادة بكفاءة أعلى أو تراجعت بشيخوخة الألواح تغيّرت القدرة المطلوبة.", "The " + LATEST + " implied utilisation is held for future years, an approximation from year-end capacity; better performance or panel ageing would change the capacity required."),
      cn: t("لتبلغ الشمسية " + pct(v.target, 0) + " من الطلب في " + v.ty + "، تحتاج مصر " + fmt(capNeed, 1) + " جيجاواط شمسية بدل " + fmt(c1, 2) + " اليوم، أي إضافة " + fmt(capNeed - c1, 1) + " جيجاواط، بمعدل استفادة " + pct(f, 1) + " مقاس في " + LATEST + " (مؤشرا Solar وCapacity، " + LATEST + ").",
            "To reach a " + pct(v.target, 0) + " solar share of demand by " + v.ty + ", Egypt needs " + fmt(capNeed, 1) + " GW of solar against " + fmt(c1, 2) + " today, an addition of " + fmt(capNeed - c1, 1) + " GW, at the " + pct(f, 1) + " utilisation measured in " + LATEST + " (indicators Solar and Capacity, " + LATEST + ").")
    };
  }
});

A({
  sec: "J", c: "scenario", inds: ["total", "clean", "gas"], years: [LATEST],
  ta: "انبعاثات سنة الهدف عند حصة نظيفة مستهدفة",
  te: "Emissions in the target year at a chosen clean share",
  ctl: [{ id: "target", la: "الحصة النظيفة المستهدفة %", le: "Target clean share %", def: 30, step: 1, min: 5, max: 90 },
        { id: "ty", la: "سنة الهدف", le: "Target year", def: 2030, step: 1, min: 2026, max: 2060 }],
  run: function (v) {
    var d1 = V("demand", LATEST), d0 = V("demand", 2017), e1 = V("total", LATEST, "e");
    var gas = V("gas", LATEST), oil = V("oil", LATEST), coal = V("coal", LATEST);
    var gi = V("gas", LATEST, "i"), oi = V("oil", LATEST, "i"), ci = V("coal", LATEST, "i");
    if (d1 === null || d0 === null || gas === null || gi === null) return noData("لا توجد أرقام منشورة كافية لكثافة الوقود.", "Not enough published figures for fuel intensities.");
    var fs = (gas || 0) + (oil || 0) + (coal || 0);
    var avg = fs > 0 ? ((gas || 0) * gi + (oil || 0) * (oi || 0) + (coal || 0) * (ci || 0)) / fs : null;
    if (!avg) return noData("لا يوجد وقود أحفوري منشور في سنة الأساس.", "No published fossil output in the base year.");
    var n = Math.max(1, v.ty - LATEST), gd = cagrOf(d0, d1, LATEST - 2017);
    var demT = d1 * Math.pow(1 + gd / 100, n), fossil = demT * (100 - v.target) / 100;
    var em = fossil * avg / 1000;
    return {
      figs: [F(t("الطلب " + v.ty, "Demand " + v.ty), demT, "TWh", "", t("تقدير", "projection")),
             F(t("الأحفوري " + v.ty, "Fossil " + v.ty), fossil, "TWh", "", t("تقدير", "projection")),
             F(t("كثافة الوقود الأحفوري " + LATEST, "Fossil intensity " + LATEST), avg, "gCO₂e/kWh", "", t("مقاسة من المزيج", "measured from the mix")),
             F(t("الانبعاثات " + v.ty, "Emissions " + v.ty), em, "MtCO₂e", "", t("تقدير", "projection")),
             F(t("الانبعاثات " + LATEST, "Emissions " + LATEST), e1, "MtCO₂e", EGY + ".total.e." + LATEST),
             F(t("التغيّر", "Change"), e1 === null ? null : em - e1, "MtCO₂e")],
      f: t("الطلب(" + v.ty + ") = " + fmtM(d1, "g") + " × (1 + " + fmt(gd / 100, 4) + ")^" + n + " = " + fmtM(demT, "g") +
           "\nالأحفوري = " + fmtM(demT, "g") + " × (100 − " + fmt(v.target, 0) + ") ÷ 100 = " + fmtM(fossil, "g") +
           "\nالكثافة الموزونة = (غاز × " + fmt(gi, 0) + " + سائل × " + fmt(oi, 0) + " + فحم × " + fmt(ci, 0) + ") ÷ مجموعها = " + fmt(avg, 1) +
           "\nالانبعاثات = " + fmtM(fossil, "g") + " × " + fmt(avg, 1) + " ÷ 1000 = " + fmt(em, 1) + " مليون طن",
           "Demand(" + v.ty + ") = " + fmtM(d1, "g") + " × (1 + " + fmt(gd / 100, 4) + ")^" + n + " = " + fmtM(demT, "g") +
           "\nFossil = " + fmtM(demT, "g") + " × (100 − " + fmt(v.target, 0) + ") ÷ 100 = " + fmtM(fossil, "g") +
           "\nWeighted intensity = (gas × " + fmt(gi, 0) + " + oil × " + fmt(oi, 0) + " + coal × " + fmt(ci, 0) + ") ÷ their sum = " + fmt(avg, 1) +
           "\nEmissions = " + fmtM(fossil, "g") + " × " + fmt(avg, 1) + " ÷ 1000 = " + fmt(em, 1) + " Mt"),
      as: t("تقسيم الوقود الأحفوري وكثافة كل وقود مثبتان على " + LATEST + "، والطلب ينمو بمعدل 2017–" + LATEST + " المقاس. أي تحسّن في كثافة الغاز أو تغيّر في التقسيم يغيّر النتيجة.", "The fossil split and each fuel's intensity are held at " + LATEST + ", and demand grows at the measured 2017–" + LATEST + " rate. Any change in gas intensity or in the split moves the result."),
      cn: t("بحصة نظيفة " + pct(v.target, 0) + " في " + v.ty + "، تصبح انبعاثات الكهرباء في مصر " + fmt(em, 1) + " مليون طن مقابل " + fmt(e1, 1) + " في " + LATEST + " (" + (e1 !== null && em < e1 ? "انخفاض" : "ارتفاع") + " " + fmt(e1 === null ? null : Math.abs(em - e1), 1) + ")، لأن الطلب يكبر مع الوقت؛ فالحصة النظيفة وحدها لا تخفض الانبعاثات إذا نما الطلب أسرع من إضافة النظيف (مؤشرات Demand وEmissions، " + LATEST + ").",
            "At a " + pct(v.target, 0) + " clean share in " + v.ty + ", Egypt's power emissions would be " + fmt(em, 1) + " Mt against " + fmt(e1, 1) + " in " + LATEST + " (" + (e1 !== null && em < e1 ? "a fall" : "a rise") + " of " + fmt(e1 === null ? null : Math.abs(em - e1), 1) + "), because demand keeps growing; a clean share alone does not cut emissions when demand outgrows the clean additions (indicators Demand and Emissions, " + LATEST + ").")
    };
  }
});

A({
  sec: "J", c: "scenario", inds: ["demand"], years: [LATEST],
  ta: "معدل نمو الطلب الذي يوصل إلى رقم مستهدف",
  te: "The demand growth rate that reaches a chosen figure",
  ctl: [{ id: "target", la: "الطلب المستهدف (تيراواط ساعة)", le: "Target demand (TWh)", def: 400, step: 5, min: 250, max: 2000 },
        { id: "ty", la: "سنة الهدف", le: "Target year", def: 2035, step: 1, min: 2026, max: 2060 }],
  run: function (v) {
    var d1 = V("demand", LATEST), d0 = V("demand", 2017);
    if (d1 === null || d0 === null) return noData("لا يوجد طلب منشور كافٍ.", "Not enough published demand.");
    var n = Math.max(1, v.ty - LATEST), meas = cagrOf(d0, d1, LATEST - 2017);
    var req = needCagr(d1, v.target, n);
    var dt = dbl(meas);
    return {
      figs: [F(t("الطلب " + LATEST, "Demand " + LATEST), d1, "TWh", EGY + ".demand.g." + LATEST),
             F(t("الهدف", "Target"), v.target, "TWh"),
             F(t("السنوات", "Years"), n, "years"),
             F(t("المعدل المطلوب", "Required growth"), req, "%", "", t("حساب عكسي", "reverse calculation")),
             F(t("المعدل المقاس 2017–" + LATEST, "Measured 2017–" + LATEST), meas, "%"),
             F(t("زمن التضاعف بالمعدل المقاس", "Doubling time at the measured rate"), dt, "years")],
      f: t("المعدل المطلوب = (الهدف ÷ الطلب الحالي)^(1 ÷ السنوات) − 1 = (" + fmt(v.target, 0) + " ÷ " + fmtM(d1, "g") + ")^(1 ÷ " + n + ") − 1 = " + pct(req, 2) +
           "\nزمن التضاعف = ln(2) ÷ ln(1 + " + fmt(meas / 100, 4) + ") = " + fmt(dt, 1) + " سنة",
           "Required growth = (target ÷ current demand)^(1 ÷ years) − 1 = (" + fmt(v.target, 0) + " ÷ " + fmtM(d1, "g") + ")^(1 ÷ " + n + ") − 1 = " + pct(req, 2) +
           "\nDoubling time = ln(2) ÷ ln(1 + " + fmt(meas / 100, 4) + ") = " + fmt(dt, 1) + " years"),
      as: t("الحساب عكسي من الهدف، ويفترض نمواً مركباً منتظماً. الطلب في إمبر هو التوليد + صافي الواردات، لا الاستهلاك النهائي.", "The calculation runs backwards from the target and assumes steady compound growth. Ember's demand is generation plus net imports, not final consumption."),
      cn: t("للوصول إلى " + fmt(v.target, 0) + " تيراواط ساعة في " + v.ty + "، يحتاج طلب مصر أن ينمو " + pct(req, 2) + " سنوياً من " + fmt(d1, 1) + " في " + LATEST + "، مقابل " + pct(meas, 2) + " مقاسة بين 2017 و" + LATEST + "؛ وبالمعدل المقاس يتضاعف الطلب كل " + fmt(dt, 1) + " سنة (مؤشر Demand، " + LATEST + " و" + v.ty + ").",
            "To reach " + fmt(v.target, 0) + " TWh in " + v.ty + ", Egypt's demand must grow " + pct(req, 2) + " a year from " + fmt(d1, 1) + " in " + LATEST + ", against " + pct(meas, 2) + " measured between 2017 and " + LATEST + "; at the measured rate demand doubles every " + fmt(dt, 1) + " years (indicator Demand, " + LATEST + " and " + v.ty + ").")
    };
  }
});

A({
  sec: "J", c: "sens", inds: ["clean", "total"], years: [LATEST],
  ta: "حساسية الانبعاثات لتغيّر الحصة النظيفة خمس نقاط",
  te: "How emissions move with each five points of clean share",
  ctl: [{ id: "ty", la: "سنة الهدف", le: "Target year", def: 2030, step: 1, min: 2026, max: 2060 }],
  run: function (v) {
    var d1 = V("demand", LATEST), d0 = V("demand", 2017), e1 = V("total", LATEST, "e");
    var gas = V("gas", LATEST), oil = V("oil", LATEST), coal = V("coal", LATEST);
    var gi = V("gas", LATEST, "i"), oi = V("oil", LATEST, "i"), ci = V("coal", LATEST, "i");
    if (d1 === null || d0 === null || gas === null || gi === null) return noData("لا توجد أرقام منشورة كافية.", "Not enough published figures.");
    var fs = (gas || 0) + (oil || 0) + (coal || 0);
    var avg = fs > 0 ? ((gas || 0) * gi + (oil || 0) * (oi || 0) + (coal || 0) * (ci || 0)) / fs : null;
    if (!avg) return noData("لا يوجد وقود أحفوري منشور في سنة الأساس.", "No published fossil output in the base year.");
    var n = Math.max(1, v.ty - LATEST), gd = cagrOf(d0, d1, LATEST - 2017);
    var demT = d1 * Math.pow(1 + gd / 100, n);
    var rows = [15, 20, 25, 30, 35, 40, 45].map(function (sh) {
      var fossil = demT * (100 - sh) / 100;
      return { sh: sh, fossil: fossil, em: fossil * avg / 1000 };
    });
    var per5 = (rows[0].em - rows[rows.length - 1].em) / ((rows[rows.length - 1].sh - rows[0].sh) / 5);
    return {
      figs: [F(t("الطلب " + v.ty, "Demand " + v.ty), demT, "TWh", "", t("تقدير", "projection")),
             F(t("كثافة الوقود الأحفوري", "Fossil intensity"), avg, "gCO₂e/kWh", "", t("مقاسة " + LATEST, "measured " + LATEST)),
             F(t("انبعاثات عند 30%", "Emissions at 30%"), rows[3].em, "MtCO₂e", "", t("تقدير", "projection")),
             F(t("الفرق لكل 5 نقاط", "Change per 5 points"), per5, "MtCO₂e"),
             F(t("انبعاثات عند 45%", "Emissions at 45%"), rows[rows.length - 1].em, "MtCO₂e", "", t("تقدير", "projection")),
             F(t("انبعاثات " + LATEST, "Emissions " + LATEST), e1, "MtCO₂e", EGY + ".total.e." + LATEST)],
      html: tblHtml([t("الحصة النظيفة %", "Clean share %"), t("أحفوري (تيراواط ساعة)", "Fossil (TWh)"), t("انبعاثات (مليون طن)", "Emissions (MtCO₂e)"), t("الفرق عن " + LATEST, "Against " + LATEST)],
        rows.map(function (r) { return [{ num: String(r.sh) }, { num: fmtM(r.fossil, "g") }, { num: fmtM(r.em, "e") }, { num: (e1 === null ? "—" : (r.em - e1 >= 0 ? "+" : "") + fmt(r.em - e1, 1)) }]; }),
        t("كل الصفوف تقديرات على طلب " + v.ty + " وكثافة " + LATEST + "؛ لا صف فيها مقاس.", "Every row is a projection on " + v.ty + " demand and " + LATEST + " intensity; no row is measured.")),
      f: t("لكل صف: الانبعاثات = الطلب(" + v.ty + ") × (100 − الحصة) ÷ 100 × الكثافة ÷ 1000\nالفرق لكل 5 نقاط = (انبعاثات 15% − انبعاثات 45%) ÷ 6 = " + fmt(per5, 1) + " مليون طن",
           "For each row: emissions = demand(" + v.ty + ") × (100 − share) ÷ 100 × intensity ÷ 1000\nChange per 5 points = (emissions at 15% − emissions at 45%) ÷ 6 = " + fmt(per5, 1) + " Mt"),
      as: t("الحساسية خطية لأن النموذج خطي في الحصة: كل خمس نقاط تُخرج نفس الكمية من الوقود الأحفوري. أي تغيّر في تقسيم الوقود أو كثافته يغيّر معامل التحويل.", "The sensitivity is linear because the model is linear in the share: each five points removes the same amount of fossil output. A change in the fuel split or its intensity changes the conversion."),
      cn: t("كل خمس نقاط من الحصة النظيفة في " + v.ty + " تعني " + fmt(Math.abs(per5), 1) + " مليون طن من الانبعاثات في هذا النموذج، وحصة 30% تعني " + fmt(rows[3].em, 1) + " مليون طن مقابل " + fmt(e1, 1) + " في " + LATEST + ". الحصة وحدها ليست كافية: الطلب في " + v.ty + " أكبر من طلب " + LATEST + " بـ " + pct((demT / d1 - 1) * 100, 1) + " (مؤشرات Demand وEmissions، " + LATEST + " و" + v.ty + ").",
            "Each five points of clean share in " + v.ty + " is worth " + fmt(Math.abs(per5), 1) + " Mt of emissions in this model, and a 30% share gives " + fmt(rows[3].em, 1) + " Mt against " + fmt(e1, 1) + " in " + LATEST + ". The share alone is not enough: demand in " + v.ty + " is " + pct((demT / d1 - 1) * 100, 1) + " above " + LATEST + " (indicators Demand and Emissions, " + LATEST + " and " + v.ty + ").")
    };
  }
});

A({
  sec: "J", c: "scenario", inds: ["total", "clean"], years: [LATEST],
  ta: "الحصة النظيفة المطلوبة لبلوغ سقف انبعاثات",
  te: "The clean share a emissions ceiling would require",
  ctl: [{ id: "target", la: "سقف الانبعاثات (مليون طن)", le: "Emissions ceiling (MtCO₂e)", def: 100, step: 5, min: 20, max: 200 },
        { id: "ty", la: "سنة الهدف", le: "Target year", def: 2030, step: 1, min: 2026, max: 2060 }],
  run: function (v) {
    var d1 = V("demand", LATEST), d0 = V("demand", 2017), s1 = V("clean", LATEST, "s");
    var gas = V("gas", LATEST), oil = V("oil", LATEST), coal = V("coal", LATEST);
    var gi = V("gas", LATEST, "i"), oi = V("oil", LATEST, "i"), ci = V("coal", LATEST, "i");
    if (d1 === null || d0 === null || gas === null || gi === null || s1 === null) return noData("لا توجد أرقام منشورة كافية.", "Not enough published figures.");
    var fs = (gas || 0) + (oil || 0) + (coal || 0);
    var avg = fs > 0 ? ((gas || 0) * gi + (oil || 0) * (oi || 0) + (coal || 0) * (ci || 0)) / fs : null;
    if (!avg) return noData("لا يوجد وقود أحفوري منشور في سنة الأساس.", "No published fossil output in the base year.");
    var n = Math.max(1, v.ty - LATEST), gd = cagrOf(d0, d1, LATEST - 2017);
    var demT = d1 * Math.pow(1 + gd / 100, n);
    var fossilAllowed = v.target * 1000 / avg;
    var cleanNeed = demT - fossilAllowed;
    var shareNeed = cleanNeed / demT * 100;
    return {
      figs: [F(t("الحصة النظيفة " + LATEST, "Clean share " + LATEST), s1, "%", EGY + ".clean.s." + LATEST),
             F(t("الطلب " + v.ty, "Demand " + v.ty), demT, "TWh", "", t("تقدير", "projection")),
             F(t("كثافة الوقود الأحفوري", "Fossil intensity"), avg, "gCO₂e/kWh", "", t("مقاسة " + LATEST, "measured " + LATEST)),
             F(t("الأحفوري المسموح", "Fossil allowed"), fossilAllowed, "TWh", "", t("حساب عكسي", "reverse calculation")),
             F(t("النظيف المطلوب", "Clean needed"), cleanNeed, "TWh", "", t("حساب عكسي", "reverse calculation")),
             F(t("الحصة المطلوبة", "Required share"), shareNeed, "%", "", t("حساب عكسي", "reverse calculation")),
             F(t("الفارق عن الحالي", "Gap to today"), shareNeed - s1, "pp")],
      f: t("الأحفوري المسموح = السقف × 1000 ÷ الكثافة = " + fmt(v.target, 0) + " × 1000 ÷ " + fmt(avg, 1) + " = " + fmtM(fossilAllowed, "g") + " تيراواط ساعة" +
           "\nالحصة المطلوبة = (" + fmtM(demT, "g") + " − " + fmtM(fossilAllowed, "g") + ") ÷ " + fmtM(demT, "g") + " × 100 = " + pct(shareNeed, 1),
           "Fossil allowed = ceiling × 1000 ÷ intensity = " + fmt(v.target, 0) + " × 1000 ÷ " + fmt(avg, 1) + " = " + fmtM(fossilAllowed, "g") + " TWh" +
           "\nRequired share = (" + fmtM(demT, "g") + " − " + fmtM(fossilAllowed, "g") + ") ÷ " + fmtM(demT, "g") + " × 100 = " + pct(shareNeed, 1)),
      as: t("الحساب عكسي: من سقف الانبعاثات إلى الحصة، بكثافة وقود مثبتة على " + LATEST + " وطلب ينمو بمعدل 2017–" + LATEST + ". لو تغيّرت كثافة الغاز تغيّرت الحصة المطلوبة.", "The calculation runs backwards from the ceiling to the share, with fuel intensity held at " + LATEST + " and demand growing at the 2017–" + LATEST + " rate. A different gas intensity gives a different required share."),
      cn: t("لبلوغ سقف " + fmt(v.target, 0) + " مليون طن في " + v.ty + "، تحتاج مصر حصة نظيفة " + pct(shareNeed, 1) + " بدل " + pct(s1, 1) + " في " + LATEST + "، أي " + fmt(shareNeed - s1, 1) + " نقطة إضافية، مع توليد نظيف " + fmt(cleanNeed, 1) + " تيراواط ساعة من أصل طلب " + fmt(demT, 1) + " (مؤشرا Clean share وDemand، " + LATEST + " و" + v.ty + ").",
            "To reach a " + fmt(v.target, 0) + " Mt ceiling in " + v.ty + ", Egypt needs a clean share of " + pct(shareNeed, 1) + " against " + pct(s1, 1) + " in " + LATEST + ", " + fmt(shareNeed - s1, 1) + " points more, with " + fmt(cleanNeed, 1) + " TWh of clean output out of " + fmt(demT, 1) + " TWh of demand (indicators Clean share and Demand, " + LATEST + " and " + v.ty + ").")
    };
  }
});

A({
  sec: "J", c: "scenario", inds: ["windsolar", "hydro"], years: [2015, LATEST],
  ta: "متى تتجاوز الرياح والشمسية المائية بالمعدلات المقاسة؟",
  te: "When does wind and solar pass hydro at the measured rates?",
  run: function () {
    var ws = V("windsolar", LATEST), hy = V("hydro", LATEST);
    var ws0 = V("windsolar", 2015), hy0 = V("hydro", 2015);
    if (ws === null || hy === null || ws0 === null || hy0 === null) return noData("لا توجد أرقام منشورة للمقارنة.", "No published figures for the comparison.");
    var gws = cagrOf(ws0, ws, LATEST - 2015), ghy = cagrOf(hy0, hy, LATEST - 2015);
    var ratio = (1 + gws / 100) / (1 + ghy / 100);
    var yrs = (ws >= hy) ? 0 : (ratio > 1 ? Math.log(hy / ws) / Math.log(ratio) : null);
    return {
      figs: [F(t("رياح وشمسية " + LATEST, "Wind and solar " + LATEST), ws, "TWh", EGY + ".windsolar.g." + LATEST),
             F(t("مائية " + LATEST, "Hydro " + LATEST), hy, "TWh", EGY + ".hydro.g." + LATEST),
             F(t("الفارق", "Gap"), hy - ws, "TWh"),
             F(t("نمو الرياح والشمسية", "Wind and solar growth"), gws, "%", "", t("معدل سنوي مركب 2015–" + LATEST, "CAGR 2015–" + LATEST)),
             F(t("نمو المائية", "Hydro growth"), ghy, "%", "", t("معدل سنوي مركب 2015–" + LATEST, "CAGR 2015–" + LATEST)),
             F(t("رياح وشمسية " + YEARS[YEARS.length - 1] + " (جزئية)", "Wind and solar " + YEARS[YEARS.length - 1] + " (partial)"), V("windsolar", YEARS[YEARS.length - 1]), "TWh", EGY + ".windsolar.g." + YEARS[YEARS.length - 1]),
             F(t("مائية " + YEARS[YEARS.length - 1] + " (جزئية)", "Hydro " + YEARS[YEARS.length - 1] + " (partial)"), V("hydro", YEARS[YEARS.length - 1]), "TWh", EGY + ".hydro.g." + YEARS[YEARS.length - 1]),
             F(t("السنوات حتى التقاطع", "Years to the crossing"), yrs, "years"),
             F(t("السنة", "Year"), yrs === null ? null : Math.round(LATEST + yrs), "", "", t("تقدير", "projection"))],
      f: t("السنوات = ln(المائية ÷ الرياح والشمسية) ÷ ln((1 + نمو الرياح والشمسية) ÷ (1 + نمو المائية)) = ln(" + fmt(hy, 1) + " ÷ " + fmt(ws, 1) + ") ÷ ln(" + fmt(1 + gws / 100, 4) + " ÷ " + fmt(1 + ghy / 100, 4) + ") = " + (yrs === null ? "غير محدد" : fmt(yrs, 1)),
           "Years = ln(hydro ÷ wind and solar) ÷ ln((1 + wind and solar growth) ÷ (1 + hydro growth)) = ln(" + fmt(hy, 1) + " ÷ " + fmt(ws, 1) + ") ÷ ln(" + fmt(1 + gws / 100, 4) + " ÷ " + fmt(1 + ghy / 100, 4) + ") = " + (yrs === null ? "undefined" : fmt(yrs, 1))),
      as: t("المعدلان مقاسان من 2015 إلى " + LATEST + " ويفترض استمرارهما؛ المائية محدودة بالمواقع والجفاف، ونموها المقاس لا يمثل سقفاً ولا ضمانة. رقم " + YEARS[YEARS.length - 1] + " معروض للمقارنة فقط ولا يدخل في المعدل.", "Both rates are measured 2015–" + LATEST + " and assumed to continue; hydro is limited by sites and drought, and its measured growth is neither a ceiling nor a guarantee. The " + YEARS[YEARS.length - 1] + " figure is shown for comparison only and plays no part in the rate."),
      cn: t("الرياح والشمسية " + fmt(ws, 1) + " تيراواط ساعة في " + LATEST + " مقابل " + fmt(hy, 1) + " للمائية، بفارق " + fmt(hy - ws, 1) + ". بالمعدلين المقاسين (" + pct(gws, 1) + " و" + pct(ghy, 1) + ") يتقاطعان بعد " + (yrs === null ? "أجل غير محدد" : fmt(yrs, 1) + " سنة، أي في نحو " + Math.round(LATEST + yrs)) + " (مؤشرا Wind and solar وHydro، 2015–" + LATEST + "). ورقم " + YEARS[YEARS.length - 1] + " الجزئي يظهر التقاطع فعلاً (" + fmt(V("windsolar", YEARS[YEARS.length - 1]), 1) + " مقابل " + fmt(V("hydro", YEARS[YEARS.length - 1]), 1) + ")، لكنه من سنة جزئية فلا يُستخدم معدلاً.",
            "Wind and solar produced " + fmt(ws, 1) + " TWh in " + LATEST + " against " + fmt(hy, 1) + " for hydro, a gap of " + fmt(hy - ws, 1) + ". At the measured rates (" + pct(gws, 1) + " and " + pct(ghy, 1) + ") they cross in " + (yrs === null ? "no computable time" : fmt(yrs, 1) + " years, around " + Math.round(LATEST + yrs)) + " (indicators Wind and solar and Hydro, 2015–" + LATEST + "). The partial " + YEARS[YEARS.length - 1] + " figure already shows the crossing (" + fmt(V("windsolar", YEARS[YEARS.length - 1]), 1) + " against " + fmt(V("hydro", YEARS[YEARS.length - 1]), 1) + "), but it comes from a partial year and is not used as a rate.")
    };
  }
});

A({
  sec: "J", c: "scenario", inds: ["gas", "total", "clean"], years: [LATEST],
  ta: "سقف توليد الغاز عند حصة نظيفة مستهدفة",
  te: "The gas ceiling at a target clean share",
  ctl: [{ id: "target", la: "الحصة النظيفة المستهدفة %", le: "Target clean share %", def: 30, step: 1, min: 5, max: 90 },
        { id: "ty", la: "سنة الهدف", le: "Target year", def: 2030, step: 1, min: 2026, max: 2060 }],
  run: function (v) {
    var d1 = V("demand", LATEST), d0 = V("demand", 2017);
    var gas = V("gas", LATEST), oil = V("oil", LATEST), coal = V("coal", LATEST);
    if (d1 === null || d0 === null || gas === null) return noData("لا توجد أرقام منشورة كافية.", "Not enough published figures.");
    var fs = (gas || 0) + (oil || 0) + (coal || 0);
    if (!fs) return noData("لا يوجد وقود أحفوري منشور في سنة الأساس.", "No published fossil output in the base year.");
    var gasShare = gas / fs;
    var n = Math.max(1, v.ty - LATEST), gd = cagrOf(d0, d1, LATEST - 2017);
    var demT = d1 * Math.pow(1 + gd / 100, n), fossil = demT * (100 - v.target) / 100, gasT = fossil * gasShare;
    return {
      figs: [F(t("غاز " + LATEST, "Gas " + LATEST), gas, "TWh", EGY + ".gas.g." + LATEST),
             F(t("حصة الغاز من الأحفوري", "Gas share of fossil"), gasShare * 100, "%", "", t("مقاسة " + LATEST, "measured " + LATEST)),
             F(t("الطلب " + v.ty, "Demand " + v.ty), demT, "TWh", "", t("تقدير", "projection")),
             F(t("الأحفوري " + v.ty, "Fossil " + v.ty), fossil, "TWh", "", t("تقدير", "projection")),
             F(t("سقف الغاز " + v.ty, "Gas ceiling " + v.ty), gasT, "TWh", "", t("تقدير", "projection")),
             F(t("التغيّر عن " + LATEST, "Change over " + LATEST), gasT - gas, "TWh")],
      f: t("حصة الغاز من الأحفوري = " + fmtM(gas, "g") + " ÷ (" + fmtM(gas, "g") + " + " + fmtM(oil, "g") + " + " + fmtM(coal, "g") + ") = " + pct(gasShare * 100, 1) +
           "\nالأحفوري(" + v.ty + ") = " + fmtM(demT, "g") + " × (100 − " + fmt(v.target, 0) + ") ÷ 100 = " + fmtM(fossil, "g") +
           "\nسقف الغاز = " + fmtM(fossil, "g") + " × " + fmt(gasShare, 4) + " = " + fmtM(gasT, "g") + " تيراواط ساعة",
           "Gas share of fossil = " + fmtM(gas, "g") + " ÷ (" + fmtM(gas, "g") + " + " + fmtM(oil, "g") + " + " + fmtM(coal, "g") + ") = " + pct(gasShare * 100, 1) +
           "\nFossil(" + v.ty + ") = " + fmtM(demT, "g") + " × (100 − " + fmt(v.target, 0) + ") ÷ 100 = " + fmtM(fossil, "g") +
           "\nGas ceiling = " + fmtM(fossil, "g") + " × " + fmt(gasShare, 4) + " = " + fmtM(gasT, "g") + " TWh"),
      as: t("يفترض أن تقسيم الوقود الأحفوري يبقى كما في " + LATEST + "، وأن الطلب ينمو بمعدله المقاس. تغيير التقسيم يغيّر سقف الغاز وحده دون أن يغيّر مجموع الأحفوري.", "It assumes the fossil split stays as in " + LATEST + " and demand grows at its measured rate. Changing the split moves the gas ceiling without moving the fossil total."),
      cn: t("بحصة نظيفة " + pct(v.target, 0) + " في " + v.ty + "، يبقى للأحفوري " + fmt(fossil, 1) + " تيراواط ساعة، ومنه للغاز " + fmt(gasT, 1) + " عند حصته الحالية " + pct(gasShare * 100, 1) + " من الأحفوري، أي " + (gasT >= gas ? "أعلى" : "أقل") + " من " + fmt(gas, 1) + " في " + LATEST + " بـ " + fmt(Math.abs(gasT - gas), 1) + " تيراواط ساعة (مؤشرا Gas وTotal generation، " + LATEST + " و" + v.ty + ").",
            "At a " + pct(v.target, 0) + " clean share in " + v.ty + ", " + fmt(fossil, 1) + " TWh is left for fossil fuels, of which gas gets " + fmt(gasT, 1) + " at its current " + pct(gasShare * 100, 1) + " share of fossil, " + (gasT >= gas ? "above" : "below") + " the " + fmt(gas, 1) + " of " + LATEST + " by " + fmt(Math.abs(gasT - gas), 1) + " TWh (indicators Gas and Total generation, " + LATEST + " and " + v.ty + ").")
    };
  }
});

A({
  sec: "J", c: "doubling", inds: ["clean"], years: [2017, LATEST],
  ta: "مضاعفة الكهرباء النظيفة: متى، وبأي معدل؟",
  te: "Doubling clean electricity: when, and at what rate?",
  ctl: [{ id: "ty", la: "السنة المستهدفة للمضاعفة", le: "Target year for doubling", def: 2030, step: 1, min: 2026, max: 2060 }],
  run: function (v) {
    var c0 = V("clean", 2017), c1 = V("clean", LATEST);
    if (c0 === null || c1 === null || c0 <= 0) return noData("لا توجد أرقام نظيفة منشورة كافية.", "Not enough published clean figures.");
    var g = cagrOf(c0, c1, LATEST - 2017), dt = dbl(g);
    var n = Math.max(1, v.ty - LATEST), req = needCagr(c1, c1 * 2, n);
    return {
      figs: [F(t("نظيف 2017", "Clean 2017"), c0, "TWh", EGY + ".clean.g.2017"),
             F(t("نظيف " + LATEST, "Clean " + LATEST), c1, "TWh", EGY + ".clean.g." + LATEST),
             F(t("المعدل المقاس", "Measured growth"), g, "%"),
             F(t("زمن التضاعف", "Doubling time"), dt, "years"),
             F(t("سنة المضاعفة", "Doubling year"), dt === null ? null : Math.round(LATEST + dt), "", "", t("تقدير", "projection")),
             F(t("المعدل المطلوب للمضاعفة حتى " + v.ty, "Growth needed to double by " + v.ty), req, "%", "", t("حساب عكسي", "reverse calculation")),
             F(t("الفارق عن المقاس", "Gap to measured"), req - g, "pp")],
      f: t("زمن التضاعف = ln(2) ÷ ln(1 + " + fmt(g / 100, 4) + ") = " + fmt(dt, 1) + " سنة\nالمعدل المطلوب = (2)^(1 ÷ " + n + ") − 1 = " + pct(req, 1),
           "Doubling time = ln(2) ÷ ln(1 + " + fmt(g / 100, 4) + ") = " + fmt(dt, 1) + " years\nRequired growth = (2)^(1 ÷ " + n + ") − 1 = " + pct(req, 1)),
      as: t("زمن التضاعف حساب على معدل مقاس 2017–" + LATEST + "؛ يحتاج أن يبقى المعدل ثابتاً، وهو ما لم يحدث في أي سلسلة طاقة لعشرين سنة.", "The doubling time is arithmetic on the measured 2017–" + LATEST + " rate; it needs that rate to hold, which no energy series has done for twenty years."),
      cn: t("نما النظيف في مصر بمعدل " + pct(g, 1) + " سنوياً بين 2017 و" + LATEST + "، أي أن مضاعفته تحتاج " + fmt(dt, 1) + " سنة (نحو " + (dt === null ? "—" : Math.round(LATEST + dt)) + "). وللمضاعفة حتى " + v.ty + " يلزم معدل " + pct(req, 1) + "، أي " + fmt(req - g, 1) + " نقطة أعلى من المقاس (مؤشر Clean generation، 2017–" + LATEST + ").",
            "Egypt's clean output grew " + pct(g, 1) + " a year between 2017 and " + LATEST + ", so doubling it takes " + fmt(dt, 1) + " years (around " + (dt === null ? "—" : Math.round(LATEST + dt)) + "). Doubling by " + v.ty + " would need " + pct(req, 1) + ", " + fmt(req - g, 1) + " points above the measured rate (indicator Clean generation, 2017–" + LATEST + ").")
    };
  }
});
