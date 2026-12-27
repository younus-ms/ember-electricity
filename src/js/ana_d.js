/* Section D: emissions and intensity (31-40) */
sec("D", "الانبعاثات والكثافة", "Emissions and intensity");

A({
  sec: "D", c: "growth", inds: ["total"], years: [FIRST, LATEST],
  ta: "انبعاثات قطاع الكهرباء من " + FIRST + " إلى " + LATEST,
  te: "Power sector emissions from " + FIRST + " to " + LATEST,
  run: function () {
    var a = V("total", FIRST, "e"), b = V("total", LATEST, "e");
    return {
      figs: [F(t("انبعاثات " + FIRST, "Emissions " + FIRST), a, "MtCO₂e", EGY + ".total.e." + FIRST),
             F(t("انبعاثات " + LATEST, "Emissions " + LATEST), b, "MtCO₂e", EGY + ".total.e." + LATEST),
             F(t("الزيادة", "Increase"), b - a, "MtCO₂e"),
             F(t("نسبة الزيادة", "Increase %"), (a ? (b / a - 1) * 100 : null), "%"),
             F(t("مضاعفات النمو", "Growth multiple"), a ? b / a : null, "×")],
      f: t("النسبة = (انبعاثات " + LATEST + " ÷ انبعاثات " + FIRST + " − 1) × 100.", "Change = (emissions " + LATEST + " ÷ emissions " + FIRST + " − 1) × 100."),
      as: t("انبعاثات إمبر بدورة حياة كاملة وبمعاملات من دراسات منشورة، وهي تقديرية بطبيعتها.", "Ember's emissions are full-lifecycle and use published factors; they are estimates by nature."),
      cn: t("ارتفعت انبعاثات قطاع الكهرباء في مصر من " + fmtM(a, "g") + " مليون طن مكافئ في " + FIRST + " إلى " + fmtM(b, "g") + " في " + LATEST + "، أي " + pct(a ? (b / a - 1) * 100 : null, 0) + " (مؤشر Emissions).",
            "Egypt's power sector emissions rose from " + fmtM(a, "g") + " MtCO₂e in " + FIRST + " to " + fmtM(b, "g") + " in " + LATEST + ", a change of " + pct(a ? (b / a - 1) * 100 : null, 0) + " (indicator Emissions).")
    };
  }
});

A({
  sec: "D", c: "intensity", inds: ["total"], years: [FIRST, LATEST],
  ta: "كثافة الانبعاثات: هل صارت الكهرباء أنظف لكل كيلوواط ساعة؟",
  te: "Emissions intensity: did each kWh get cleaner?",
  run: function () {
    var a = V("total", FIRST, "i"), b = V("total", LATEST, "i");
    return {
      figs: [F(t("الكثافة " + FIRST, "Intensity " + FIRST), a, "gCO₂e/kWh", EGY + ".total.i." + FIRST),
             F(t("الكثافة " + LATEST, "Intensity " + LATEST), b, "gCO₂e/kWh", EGY + ".total.i." + LATEST),
             F(t("الفرق", "Change"), b - a, "gCO₂e/kWh"),
             F(t("نسبة التغيّر", "Change %"), (a ? (b / a - 1) * 100 : null), "%")],
      f: t("الكثافة = الانبعاثات ÷ التوليد. نسبة التغيّر = (الكثافة₂ ÷ الكثافة₁ − 1) × 100.", "Intensity = emissions ÷ generation. Change = (intensity₂ ÷ intensity₁ − 1) × 100."),
      as: t("الكثافة تقيس المزيج لا الحجم: شبكة كبيرة بنفس المزيج لها نفس الكثافة.", "Intensity measures the mix, not the size: a large grid with the same mix has the same intensity."),
      cn: t("تحركت كثافة الانبعاثات من " + fmtM(a, 0) + " جم لكل كيلوواط ساعة في " + FIRST + " إلى " + fmtM(b, 0) + " في " + LATEST + "، أي " + (b > a ? "ارتفاع" : "انخفاض") + " بنسبة " + pct(Math.abs(a ? (b / a - 1) * 100 : null), 1) + " (مؤشر Emissions intensity). الكهرباء المولّدة في " + LATEST + " ليست أنظف لكل وحدة مما كانت في " + FIRST + (b > a ? "" : " بل أنظف") + ".",
            "Emissions intensity moved from " + fmtM(a, 0) + " gCO₂e/kWh in " + FIRST + " to " + fmtM(b, 0) + " in " + LATEST + ", " + (b > a ? "up" : "down") + " " + pct(Math.abs(a ? (b / a - 1) * 100 : null), 1) + " (indicator Emissions intensity). A kWh generated in " + LATEST + " is " + (b > a ? "not cleaner" : "cleaner") + " than one in " + FIRST + ".")
    };
  }
});

A({
  sec: "D", c: "growth", inds: ["total"], years: [FIRST, LATEST],
  ta: "ذروة الانبعاثات وأعلى كثافة",
  te: "The emissions peak and the highest intensity",
  run: function () {
    var mx = maxYear("total", EGY, "e"), mi = maxYear("total", EGY, "i");
    return {
      figs: [F(t("أعلى انبعاثات", "Highest emissions"), mx.v, "MtCO₂e", EGY + ".total.e." + mx.y, t("سنة " + mx.y, "year " + mx.y)),
             F(t("انبعاثات " + LATEST, "Emissions " + LATEST), V("total", LATEST, "e"), "MtCO₂e", EGY + ".total.e." + LATEST),
             F(t("أعلى كثافة", "Highest intensity"), mi.v, "gCO₂e/kWh", EGY + ".total.i." + mi.y, t("سنة " + mi.y, "year " + mi.y))],
      f: t("أعلى قيمة في سلسلتي الانبعاثات والكثافة بين " + FIRST + " و" + YEARS[YEARS.length - 1] + ".", "The highest value in the emissions and intensity series from " + FIRST + " to " + YEARS[YEARS.length - 1] + "."),
      as: t("الذروة تعني أعلى رقم منشور، ولا تعني أن ما بعدها هبوط مستمر.", "A peak is the highest published figure; it does not mean everything after it falls."),
      cn: t("أعلى انبعاثات منشورة لمصر " + fmtM(mx.v, "g") + " مليون طن في " + mx.y + "، وأعلى كثافة " + fmtM(mi.v, 0) + " جم لكل كيلوواط ساعة في " + mi.y + " (مؤشرا Emissions وEmissions intensity).",
            "Egypt's highest published emissions are " + fmtM(mx.v, "g") + " MtCO₂e in " + mx.y + ", and its highest intensity is " + fmtM(mi.v, 0) + " gCO₂e/kWh in " + mi.y + " (indicators Emissions and Emissions intensity).")
    };
  }
});

A({
  sec: "D", c: "growth", inds: ["total"], years: [FIRST, LATEST],
  ta: "الانبعاثات مقابل التوليد: أيهما نما أسرع؟",
  te: "Emissions against generation: which grew faster?",
  run: function () {
    var g0 = V("total", FIRST), g1 = V("total", LATEST), e0 = V("total", FIRST, "e"), e1 = V("total", LATEST, "e");
    var gg = cagrOf(g0, g1, LATEST - FIRST), ge = cagrOf(e0, e1, LATEST - FIRST);
    return {
      figs: [F(t("نمو التوليد سنوياً", "Generation a year"), gg, "%"),
             F(t("نمو الانبعاثات سنوياً", "Emissions a year"), ge, "%"),
             F(t("الفرق", "Difference"), ge - gg, t("نقطة", "pp")),
             F(t("نسبة الانبعاثات إلى التوليد " + FIRST, "Emissions per TWh " + FIRST), e0 / g0, "tCO₂e/TWh"),
             F(t("نسبة الانبعاثات إلى التوليد " + LATEST, "Emissions per TWh " + LATEST), e1 / g1, "tCO₂e/TWh")],
      f: t("المعدل السنوي المركب لكل سلسلة على حدة، والفرق بينهما بالنقاط.\nنسبة الانبعاثات إلى التوليد = الانبعاثات (مليون طن) ÷ التوليد (تيراواط ساعة).",
           "A CAGR for each series separately, and the difference in points.\nEmissions per TWh = emissions (MtCO₂e) ÷ generation (TWh)."),
      as: t("الفرق بين المعدلين وصف حسابي؛ البرنامج لا يقول إن أحدهما سبب الآخر.", "The difference between the rates is arithmetic; the app does not say one caused the other."),
      cn: t("نما التوليد بمعدل " + pct(gg, 1) + " سنوياً ونمت الانبعاثات بمعدل " + pct(ge, 1) + " بين " + FIRST + " و" + LATEST + "، أي أن الانبعاثات " + (ge > gg ? "أسرع" : "أبطأ") + " من التوليد بـ " + fmtM(Math.abs(ge - gg), 1) + " نقطة (مؤشرا Total generation وEmissions).",
            "Generation grew " + pct(gg, 1) + " a year and emissions " + pct(ge, 1) + " between " + FIRST + " and " + LATEST + ", so emissions grew " + (ge > gg ? "faster" : "slower") + " than generation by " + fmtM(Math.abs(ge - gg), 1) + " points (indicators Total generation and Emissions).")
    };
  }
});

A({
  sec: "D", c: "gap", inds: ["total"], years: [LATEST],
  ta: "كثافة مصر مقابل المنطقة والعالم",
  te: "Egypt's intensity against the region and the world",
  run: function () {
    var e = V("total", EGY, LATEST, "i"), m = V("total", "RG:MENA", LATEST, "i"), w = V("total", "RG:World", LATEST, "i"), u = V("total", "RG:EU", LATEST, "i");
    return {
      figs: [F(t("مصر", "Egypt"), e, "gCO₂e/kWh", EGY + ".total.i." + LATEST),
             F(t("الشرق الأوسط وشمال أفريقيا", "MENA"), m, "gCO₂e/kWh", "RG:MENA.total.i." + LATEST),
             F(t("العالم", "World"), w, "gCO₂e/kWh", "RG:World.total.i." + LATEST),
             F(t("الاتحاد الأوروبي", "EU"), u, "gCO₂e/kWh", "RG:EU.total.i." + LATEST),
             F(t("فرق مصر عن العالم", "Egypt minus world"), e - w, "gCO₂e/kWh")],
      f: t("الفرق = كثافة مصر − كثافة المقارنة، بنفس الوحدة.", "Difference = Egypt's intensity − the comparator's, in the same unit."),
      as: t("الكثافة تتأثر بمعاملات الانبعاث المستخدمة، وإمبر نفسها تذكر أن الغاز يحمل أكبر غموض.", "Intensity depends on the emission factors used, and Ember itself notes gas carries the largest uncertainty."),
      cn: t("كثافة الانبعاثات في مصر " + LATEST + " هي " + fmtM(e, 0) + " جم لكل كيلوواط ساعة، مقابل " + fmtM(m, 0) + " للمنطقة و" + fmtM(w, 0) + " للعالم و" + fmtM(u, 0) + " للاتحاد الأوروبي (مؤشر Emissions intensity).",
            "Egypt's emissions intensity in " + LATEST + " is " + fmtM(e, 0) + " gCO₂e/kWh, against " + fmtM(m, 0) + " for MENA, " + fmtM(w, 0) + " for the world and " + fmtM(u, 0) + " for the EU (indicator Emissions intensity).")
    };
  }
});

A({
  sec: "D", c: "rank", inds: ["total"], years: [LATEST],
  ta: "ترتيب مصر في كثافة الانبعاثات",
  te: "Egypt's rank on emissions intensity",
  run: function () {
    var r = rankOf("total", EGY, LATEST, "i");
    var top = rankAt("total", LATEST, "i").slice(0, 5);
    return {
      figs: [F(t("ترتيب مصر", "Egypt's rank"), r ? r.rank : null, t("من " + (r ? r.of : 0), "of " + (r ? r.of : 0))),
             F(t("كثافة مصر", "Egypt's intensity"), V("total", EGY, LATEST, "i"), "gCO₂e/kWh", EGY + ".total.i." + LATEST),
             F(t("أعلى كثافة", "Highest intensity"), top[0] ? top[0].v : null, "gCO₂e/kWh", top[0] ? top[0].id + ".total.i." + LATEST : "", top[0] ? areaName(top[0].id) : "")],
      html: tblHtml([t("الدولة", "Country"), t("الكثافة", "Intensity")], top.map(function (o) { return [areaName(o.id), { num: fmtM(o.v, 0) }]; }),
        t("أعلى خمس دول لها رقم منشور في " + LATEST + ".", "The five highest countries with a published figure in " + LATEST + ".")),
      f: t("الترتيب بين الدول المنشورة، من أعلى كثافة إلى أدنى.", "Rank among published countries, highest intensity first."),
      as: t("الترتيب يتأثر بمعاملات الانبعاث لكل وقود، فلا يُقرأ كحكم على أداء التشغيل.", "The rank depends on per-fuel emission factors, so it is not a verdict on operating performance."),
      cn: t("كثافة الانبعاثات في مصر (" + fmtM(V("total", EGY, LATEST, "i"), 0) + " جم لكل كيلوواط ساعة في " + LATEST + ") تضعها في المرتبة " + (r ? r.rank : "—") + " من " + (r ? r.of : "—") + " دولة (مؤشر Emissions intensity).",
            "Egypt's intensity (" + fmtM(V("total", EGY, LATEST, "i"), 0) + " gCO₂e/kWh in " + LATEST + ") places it " + (r ? r.rank : "—") + " of " + (r ? r.of : "—") + " countries (indicator Emissions intensity).")
    };
  }
});

A({
  sec: "D", c: "share", inds: ["gas", "total"], years: [LATEST],
  ta: "من يصنع انبعاثات الكهرباء في مصر؟",
  te: "What makes Egypt's power emissions?",
  run: function () {
    var tot = V("total", LATEST, "e");
    var gas = V("gas", LATEST, "e"), oil = V("oil", LATEST, "e"), coal = V("coal", LATEST, "e");
    return {
      figs: [F(t("إجمالي الانبعاثات", "Total emissions"), tot, "MtCO₂e", EGY + ".total.e." + LATEST),
             F(t("من الغاز", "From gas"), gas, "MtCO₂e", EGY + ".gas.e." + LATEST),
             F(t("حصة الغاز", "Gas share"), tot ? gas / tot * 100 : null, "%"),
             F(t("من الوقود السائل", "From oil"), oil, "MtCO₂e", EGY + ".oil.e." + LATEST),
             F(t("حصة الوقود السائل", "Oil share"), tot ? oil / tot * 100 : null, "%"),
             F(t("من الفحم", "From coal"), coal, "MtCO₂e", EGY + ".coal.e." + LATEST)],
      f: t("الحصة = انبعاثات المصدر ÷ إجمالي انبعاثات القطاع × 100.", "Share = the source's emissions ÷ total power emissions × 100."),
      as: t("انبعاثات كل مصدر منشورة من إمبر، وليست حساباً هنا.", "Per-source emissions are published by Ember, not computed here."),
      cn: t("من " + fmtM(tot, "g") + " مليون طن انبعاثات لقطاع الكهرباء في " + LATEST + "، جاء " + pct(tot ? gas / tot * 100 : null, 1) + " من الغاز و" + pct(tot ? oil / tot * 100 : null, 1) + " من الوقود السائل (مؤشر Emissions لكل مصدر، " + LATEST + ").",
            "Of " + fmtM(tot, "g") + " MtCO₂e of power sector emissions in " + LATEST + ", " + pct(tot ? gas / tot * 100 : null, 1) + " came from gas and " + pct(tot ? oil / tot * 100 : null, 1) + " from oil (indicator Emissions per source, " + LATEST + ").")
    };
  }
});

A({
  sec: "D", c: "scenario", inds: ["gas", "total"], years: [LATEST],
  ta: "لو انتقلت نقاط من الغاز إلى النظيف: كم تنخفض الانبعاثات؟",
  te: "If points moved from gas to clean: how much would emissions fall?",
  ctl: [{ id: "pts", la: "نقاط تُنقل من الغاز إلى النظيف", le: "Points moved from gas to clean", def: 10, step: 1, min: 0, max: 60 }],
  run: function (v) {
    var tot = V("total", LATEST, "g"), gasI = V("gas", LATEST, "i"), em = V("total", LATEST, "e");
    var pts = +v.pts;
    var moved = tot * pts / 100;
    var saved = moved * gasI / 1000;
    return {
      figs: [F(t("نقاط منقولة", "Points moved"), pts, t("نقطة", "pp")),
             F(t("كهرباء تنتقل من الغاز", "Electricity moved off gas"), moved, "TWh"),
             F(t("انبعاثات مُوفَّرة", "Emissions avoided"), saved, "MtCO₂e"),
             F(t("الانبعاثات بعد النقل", "Emissions afterwards"), em - saved, "MtCO₂e"),
             F(t("نسبة التخفيض", "Reduction"), em ? saved / em * 100 : null, "%")],
      f: t("الكهرباء المنقولة = إجمالي التوليد × النقاط ÷ 100\nالانبعاثات الموفرة = الكهرباء المنقولة × كثافة الغاز ÷ 1000\n(كثافة الغاز " + fmtM(gasI, 0) + " جم/كيلوواط ساعة في " + LATEST + ")",
           "Electricity moved = total generation × points ÷ 100\nEmissions avoided = electricity moved × gas intensity ÷ 1000\n(gas intensity " + fmtM(gasI, 0) + " g/kWh in " + LATEST + ")"),
      as: t("حساب «لو»: يفترض أن النظيف الجديد يولّد بلا انبعاثات، وأن إجمالي التوليد لا يتغير، وأن كثافة الغاز تبقى كما هي. ليس توقعاً.", "A “what if”: it assumes the new clean electricity emits nothing, total generation stays the same, and gas intensity is unchanged. It is not a forecast."),
      cn: t("لو انتقلت " + fmtM(pts, 0) + " نقطة من الغاز إلى النظيف عند إجمالي توليد " + fmtM(tot, "g") + " تيراواط ساعة في " + LATEST + "، لانتقل " + fmtM(moved, "g") + " تيراواط ساعة، ولانخفضت الانبعاثات بنحو " + fmtM(saved, "g") + " مليون طن، أي " + pct(em ? saved / em * 100 : null, 1) + " من انبعاثات القطاع (تقدير حسابي من مؤشري Emissions وEmissions intensity).",
            "Moving " + fmtM(pts, 0) + " points off gas at " + fmtM(tot, "g") + " TWh of generation in " + LATEST + " would shift " + fmtM(moved, "g") + " TWh and cut emissions by about " + fmtM(saved, "g") + " MtCO₂e, " + pct(em ? saved / em * 100 : null, 1) + " of the sector's emissions (an arithmetic projection from Emissions and Emissions intensity).")
    };
  }
});

A({
  sec: "D", c: "identity", inds: ["total"], years: [FIRST, LATEST],
  ta: "تفكيك تغيّر الانبعاثات: حجم أكبر أم كثافة أعلى؟",
  te: "Breaking down the emissions change: more electricity, or dirtier electricity?",
  run: function () {
    var g0 = V("total", FIRST), g1 = V("total", LATEST), i0 = V("total", FIRST, "i"), i1 = V("total", LATEST, "i");
    var e0 = V("total", FIRST, "e"), e1 = V("total", LATEST, "e");
    var sizeEffect = (g1 - g0) * i0 / 1000;
    var intEffect = (i1 - i0) * g1 / 1000;
    return {
      figs: [F(t("تغيّر الانبعاثات الفعلي", "Actual emissions change"), e1 - e0, "MtCO₂e"),
             F(t("أثر حجم التوليد", "Effect of generation size"), sizeEffect, "MtCO₂e"),
             F(t("أثر الكثافة", "Effect of intensity"), intEffect, "MtCO₂e")],
      f: t("الانبعاثات = التوليد × الكثافة ÷ 1000\nالتغيّر ≈ (التوليد₂ − التوليد₁) × الكثافة₁ ÷ 1000 + (الكثافة₂ − الكثافة₁) × التوليد₂ ÷ 1000",
           "Emissions = generation × intensity ÷ 1000\nChange ≈ (gen₂ − gen₁) × int₁ ÷ 1000 + (int₂ − int₁) × gen₂ ÷ 1000"),
      as: t("تفكيك تقريبي؛ مجموع الأثرين قد يختلف قليلاً عن التغيّر الفعلي بسبب التقريب.", "An approximate decomposition; the two effects can differ slightly from the actual change because of rounding."),
      cn: t("من تغيّر قدره " + fmtM(e1 - e0, "g") + " مليون طن بين " + FIRST + " و" + LATEST + "، يعود " + fmtM(sizeEffect, "g") + " إلى كبر حجم التوليد و" + fmtM(intEffect, "g") + " إلى تغيّر الكثافة (مؤشرا Emissions وEmissions intensity).",
            "Of a " + fmtM(e1 - e0, "g") + " MtCO₂e change between " + FIRST + " and " + LATEST + ", " + fmtM(sizeEffect, "g") + " comes from a larger generation volume and " + fmtM(intEffect, "g") + " from the intensity change (indicators Emissions and Emissions intensity).")
    };
  }
});

A({
  sec: "D", c: "corr", inds: ["total"], years: [FIRST, LATEST],
  ta: "هل تتحرك الانبعاثات مع التوليد؟",
  te: "Do emissions move with generation?",
  run: function () {
    var pairs = [];
    YEARS.forEach(function (y) {
      var g = V("total", y), e = V("total", y, "e");
      if (g !== null && e !== null) pairs.push([g, e]);
    });
    var rho = spearman(pairs);
    return {
      figs: [F(t("معامل ارتباط الرتب", "Spearman rank correlation"), rho, ""),
             F(t("قوة الحركة المشتركة", "Strength of co-movement"), strength(rho || 0), ""),
             F(t("عدد السنوات", "Years"), pairs.length, "")],
      f: t("معامل سبيرمان لرتب الزوج (توليد، انبعاثات) على كل سنة لها رقمان منشوران.", "Spearman's rank correlation of the pair (generation, emissions) across every year with both figures."),
      as: t("الارتباط يصف الحركة المشتركة فقط. لا يقول إن التوليد سبب الانبعاثات ولا العكس، ولا يقيس مقدار الأثر.", "Correlation describes co-movement only. It does not say generation caused emissions or the reverse, and it does not measure the size of any effect."),
      cn: t("معامل الارتباط بين التوليد والانبعاثات على " + pairs.length + " سنة هو " + fmtM(rho, 2) + "، أي حركة مشتركة " + strength(rho || 0) + ". هذا وصف للتزامن ولا يقول سبباً (مؤشرا Total generation وEmissions).",
            "The correlation between generation and emissions across " + pairs.length + " years is " + fmtM(rho, 2) + ", a " + strength(rho || 0) + " co-movement. That describes synchrony, not cause (indicators Total generation and Emissions).")
    };
  }
});
