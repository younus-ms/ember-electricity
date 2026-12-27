#!/usr/bin/env python3
"""Independent verification: raw Ember CSV  vs  what the app puts on screen.

Reads the CSV with its own parser (a different code path from snapshot.py),
recomputes each checked figure, then asks a headless browser to read the figure
the app actually displays for the same area / indicator / year - both in the
time-series table and inside the numbered analyses.

Three kinds of check:
  SERIES     a cell of the time-series table
  ANA_RAW    a figure printed inside analysis n (same value, read from its card)
  ANA_DERIVED a figure the analysis computes (a ratio, a product, a sum), recomputed
              here from the CSV and compared with the number the page prints

Outputs data/verify.json, which the app embeds and shows on its sources screen.
"""
import csv, json, os, subprocess, sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV = os.path.join(HERE, "data", "release_generation_yearly_global.csv")
SPEC = os.path.join(HERE, "build", "_verify_spec.json")
OUTRAW = os.path.join(HERE, "build", "_verify_app.json")
OUT = os.path.join(HERE, "data", "verify.json")

COL = {
    "g": "Generation (TWh)",
    "s": "Share of generation (%)",
    "c": "Capacity (GW)",
    "e": "Emissions (MtCO2e)",
    "i": "Emissions intensity (gCO2e/kWh)",
}
LABEL = {
    "total": "Total generation", "demand": "Demand", "fossil": "Fossil", "coal": "Coal",
    "gas": "Gas", "oil": "Other fossil", "nuclear": "Nuclear", "clean": "Clean",
    "renewables": "Renewables", "hydro": "Hydro", "bio": "Bioenergy", "solar": "Solar",
    "wind": "Wind", "windsolar": "Wind and solar", "otherren": "Other renewables",
    "imports": "Net imports",
}
AREA_EN = {"EGY": "Egypt", "MAR": "Morocco", "ARE": "United Arab Emirates", "SAU": "Saudi Arabia",
           "TUR": "Türkiye", "ZAF": "South Africa", "RG:World": "World", "RG:Africa": "Africa",
           "RG:MENA": "MENA", "RG:EU": "EU"}
REGIONS = {"World", "Africa", "MENA", "EU", "Europe", "Asia", "ASEAN", "G20", "G7", "OECD",
           "North America", "Latin America and Caribbean", "Middle East", "Oceania", "AU"}

# (area, source, metric, year, Arabic label, English label)
SERIES_CHECKS = [
    ("EGY", "total", "g", 2000, "إجمالي التوليد في مصر", "Egypt total generation"),
    ("EGY", "total", "g", 2024, "إجمالي التوليد في مصر", "Egypt total generation"),
    ("EGY", "total", "g", 2025, "إجمالي التوليد في مصر (سنة جزئية)", "Egypt total generation (partial year)"),
    ("EGY", "demand", "g", 2024, "الطلب في مصر", "Egypt demand"),
    ("EGY", "imports", "g", 2024, "صافي الواردات", "Net imports"),
    ("EGY", "gas", "g", 2024, "توليد الغاز", "Gas generation"),
    ("EGY", "gas", "s", 2024, "حصة الغاز", "Gas share"),
    ("EGY", "fossil", "s", 2024, "حصة الوقود الأحفوري", "Fossil share"),
    ("EGY", "clean", "s", 2024, "الحصة النظيفة", "Clean share"),
    ("EGY", "windsolar", "s", 2024, "حصة الرياح والشمسية", "Wind and solar share"),
    ("EGY", "windsolar", "g", 2024, "توليد الرياح والشمسية", "Wind and solar generation"),
    ("EGY", "hydro", "g", 2000, "التوليد المائي", "Hydro generation"),
    ("EGY", "hydro", "s", 2024, "حصة المائية", "Hydro share"),
    ("EGY", "solar", "g", 2024, "التوليد الشمسي", "Solar generation"),
    ("EGY", "solar", "s", 2024, "حصة الشمسية", "Solar share"),
    ("EGY", "wind", "g", 2024, "توليد الرياح", "Wind generation"),
    ("EGY", "coal", "g", 2024, "توليد الفحم", "Coal generation"),
    ("EGY", "total", "e", 2024, "انبعاثات قطاع الكهرباء", "Power sector emissions"),
    ("EGY", "total", "i", 2024, "كثافة الانبعاثات", "Emissions intensity"),
    ("EGY", "total", "c", 2024, "إجمالي القدرة", "Total capacity"),
    ("EGY", "gas", "c", 2024, "قدرة الغاز", "Gas capacity"),
    ("EGY", "solar", "c", 2024, "قدرة الشمسية", "Solar capacity"),
    ("MAR", "windsolar", "s", 2024, "حصة الرياح والشمسية في المغرب", "Morocco wind and solar share"),
    ("ARE", "clean", "s", 2024, "الحصة النظيفة في الإمارات", "UAE clean share"),
    ("ARE", "nuclear", "s", 2024, "حصة النووي في الإمارات", "UAE nuclear share"),
    ("SAU", "clean", "s", 2024, "الحصة النظيفة في السعودية", "Saudi clean share"),
    ("TUR", "clean", "s", 2024, "الحصة النظيفة في تركيا", "Türkiye clean share"),
    ("RG:World", "total", "g", 2024, "إجمالي التوليد في العالم", "World total generation"),
    ("RG:World", "clean", "s", 2024, "الحصة النظيفة في العالم", "World clean share"),
    ("RG:Africa", "total", "g", 2024, "إجمالي التوليد في أفريقيا", "Africa total generation"),
    ("RG:MENA", "clean", "s", 2024, "الحصة النظيفة في الشرق الأوسط وشمال أفريقيا", "MENA clean share"),
    # --- added with the 104-analysis build ---
    ("EGY", "clean", "s", 2017, "قاع الحصة النظيفة في مصر", "Egypt clean-share trough"),
    ("EGY", "clean", "g", 2017, "التوليد النظيف في 2017", "Clean generation 2017"),
    ("EGY", "gas", "g", 2019, "توليد الغاز في سنة قمة الحصة", "Gas output at the share peak"),
    ("EGY", "total", "i", 2017, "قمة كثافة الانبعاثات", "Emissions intensity peak"),
    ("EGY", "total", "c", 2015, "القدرة المركّبة 2015", "Installed capacity 2015"),
    ("EGY", "bio", "c", 2024, "قدرة الكتلة الحيوية بلا توليد", "Bioenergy capacity without output"),
    ("EGY", "wind", "g", 2025, "توليد الرياح (سنة جزئية)", "Wind generation (partial year)"),
    ("EGY", "windsolar", "g", 2025, "الرياح والشمسية (سنة جزئية)", "Wind and solar (partial year)"),
    ("EGY", "hydro", "g", 2025, "المائية (سنة جزئية)", "Hydro (partial year)"),
    ("RG:Africa", "clean", "g", 2024, "النظيف في أفريقيا", "Africa clean generation"),
    ("RG:MENA", "total", "e", 2024, "انبعاثات المنطقة", "MENA emissions"),
    ("RG:World", "total", "e", 2024, "انبعاثات العالم", "World emissions"),
    ("RG:World", "total", "g", 2025, "توليد العالم (سنة جزئية)", "World generation (partial year)"),
]

# (analysis number, area, source, metric, year, Arabic label, English label)
ANA_RAW = [
    (64, "EGY", "total", "g", 2024, "تحليل 64: توليد مصر", "analysis 64: Egypt generation"),
    (73, "EGY", "gas", "s", 2019, "تحليل 73: قمة حصة الغاز", "analysis 73: gas share peak"),
    (74, "EGY", "total", "i", 2017, "تحليل 74: قمة الكثافة", "analysis 74: intensity peak"),
    (77, "EGY", "solar", "g", 2020, "تحليل 77: قفزة الشمسية", "analysis 77: solar step"),
    (83, "RG:World", "total", "g", 2025, "تحليل 83: توليد العالم الجزئي", "analysis 83: partial world figure"),
    (102, "EGY", "windsolar", "g", 2025, "تحليل 102: الرياح والشمسية 2025", "analysis 102: wind and solar 2025"),
]

# (analysis number, derived id, unit, Arabic label, English label, function(get))
ANA_DERIVED = [
    (61, "EGY_SHARE_WORLD_2024", "%", "تحليل 61: حصة مصر من العالم", "analysis 61: Egypt's share of the world",
     lambda g: g("EGY", 2024, "total", "g") / g("RG:World", 2024, "total", "g") * 100),
    (62, "EGY_SHARE_AFRICA_2024", "%", "تحليل 62: حصة مصر من أفريقيا", "analysis 62: Egypt's share of Africa",
     lambda g: g("EGY", 2024, "total", "g") / g("RG:Africa", 2024, "total", "g") * 100),
    (67, "CLEAN_NEEDED_WORLD_2024", "TWh", "تحليل 67: النظيف المطلوب لمتوسط العالم", "analysis 67: clean needed for the world share",
     lambda g: g("RG:World", 2024, "clean", "s") * g("EGY", 2024, "total", "g") / 100),
    (67, "CLEAN_ADD_WORLD_2024", "TWh", "تحليل 67: الإضافة المطلوبة", "analysis 67: the addition needed",
     lambda g: g("RG:World", 2024, "clean", "s") * g("EGY", 2024, "total", "g") / 100 - g("EGY", 2024, "clean", "g")),
    (70, "EGY_EMIS_SHARE_MENA_2024", "%", "تحليل 70: حصة مصر من انبعاثات المنطقة", "analysis 70: Egypt's share of MENA emissions",
     lambda g: g("EGY", 2024, "total", "e") / g("RG:MENA", 2024, "total", "e") * 100),
    (74, "INTENSITY_AVOIDED_2024", "MtCO₂e", "تحليل 74: الانبعاثات التي يعادلها هبوط الكثافة", "analysis 74: emissions the intensity fall is worth",
     lambda g: g("EGY", 2024, "total", "g") * (g("EGY", 2017, "total", "i") - g("EGY", 2024, "total", "i")) / 1000),
    (79, "CF_2024", "%", "تحليل 79: الاستفادة الضمنية 2024", "analysis 79: implied utilisation 2024",
     lambda g: g("EGY", 2024, "total", "g") / (g("EGY", 2024, "total", "c") * 8.76) * 100),
    (88, "SUM_COUNTRIES_2024", "TWh", "تحليل 88: مجموع الدول", "analysis 88: sum of countries",
     lambda g: g(None, 2024, "total", "g")),
    (90, "EGY_EMIS_FROM_INTENSITY_2024", "MtCO₂e", "تحليل 90: الانبعاثات من الكثافة × التوليد", "analysis 90: emissions from intensity × generation",
     lambda g: g("EGY", 2024, "total", "i") * g("EGY", 2024, "total", "g") / 1000),
]


def fmt_auto(v):
    a = abs(v)
    if a >= 1000:
        return "{:,.0f}".format(v)
    if a >= 100:
        return "{:,.1f}".format(v)
    if a >= 1:
        return "{:,.2f}".format(v)
    if a >= 0.01:
        return "{:,.3f}".format(v)
    return "{:,.4f}".format(v)


FIG_DEC = {"%": 1, "pp": 1, "TWh": 1, "MtCO₂e": 1, "×": 1, "tCO₂e/TWh": 1, "GW": 2, "gCO₂e/kWh": 0}


def fig_text(v, unit):
    if v is None:
        return "—"
    if unit in FIG_DEC:
        return "{:,.{}f}".format(v, FIG_DEC[unit])
    if float(v).is_integer():
        return str(int(v))
    return fmt_auto(v)


def text_matches(shown, v, dec):
    """True when the printed string is the value formatted to `dec` places.
    Compared numerically so that Python's and JavaScript's half-way rounding
    (85.55 -> 85.5 vs 85.6) do not count as a display error."""
    if shown in (None, "—", ""):
        return v is None
    try:
        s = float(str(shown).replace(",", ""))
    except ValueError:
        return False
    return abs(s - v) <= 0.5 * 10 ** (-dec) + 1e-9


def main():
    rows = {}
    country_sum = {}
    with open(CSV, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            if r["Electricity source"] not in LABEL.values():
                continue
            area, year = r["Area"], int(r["Year"])
            rows[(area, year, r["Electricity source"])] = r
            if area not in REGIONS and r["Electricity source"] == LABEL["total"]:
                cell = (r.get(COL["g"]) or "").strip()
                if cell:
                    country_sum[(area, year)] = float(cell)

    def get(area, year, src, metric):
        """Value from the raw CSV. area=None sums every country for that year."""
        if area is None:
            return sum(v for (a, y), v in country_sum.items() if y == year) if year else None
        raw = rows.get((AREA_EN[area], year, LABEL[src]))
        if raw is None:
            return None
        cell = (raw.get(COL[metric]) or "").strip()
        return float(cell) if cell else None

    spec, wanted = [], []
    for area, src, m, year, ar, en in SERIES_CHECKS:
        spec.append({"kind": "series", "area": area, "src": src, "metric": m})
    for n, area, src, m, year, ar, en in ANA_RAW:
        spec.append({"kind": "ana", "n": n})
    for n, did, unit, ar, en, fn in ANA_DERIVED:
        spec.append({"kind": "ana", "n": n})
    json.dump(spec, open(SPEC, "w"), ensure_ascii=False)

    subprocess.run(["node", os.path.join(HERE, "build", "read_app.js"), SPEC, OUTRAW], check=True)
    app = json.load(open(OUTRAW))
    if app.get("errors"):
        print("PAGE ERRORS:", app["errors"])

    out, ok_all = [], True

    def record(key, ar, en, area, year, csv_val, cell, dec, show_dec):
        nonlocal ok_all
        app_val = None
        if cell and cell.get("v") not in ("", None):
            try:
                app_val = float(cell["v"])
            except ValueError:
                app_val = None
        ok = (csv_val is None and app_val is None) or (
            csv_val is not None and app_val is not None
            and round(csv_val, dec) == round(app_val, dec)
            and abs(csv_val - app_val) <= 10 ** (-dec))
        shown = (cell or {}).get("t")
        # The text check proves the printed string is the formatting of the value the
        # page holds; the value check above proves that value is the CSV figure.
        text_ok = text_matches(shown, app_val, show_dec)
        ok = ok and text_ok
        ok_all = ok_all and ok
        out.append({"key": key, "ar": ar, "en": en, "area": area, "year": year, "csv": csv_val,
                    "app": app_val, "shown": shown, "text_ok": bool(text_ok), "ok": bool(ok)})

    for area, src, m, year, ar, en in SERIES_CHECKS:
        key = "%s.%s.%s.%d" % (area, src, m, year)
        dec = {"g": 3, "c": 3, "e": 3, "s": 2, "i": 1}[m]
        show_dec = {"g": 1, "e": 1, "s": 1, "c": 2, "i": 0}[m]
        cv = get(area, year, src, m)
        if m in ("g", "e") and cv is not None:
            show_dec = 3 if abs(cv) < 0.1 else (2 if abs(cv) < 1 else 1)
        record(key, ar, en, area, year, cv, app["series"].get(key), dec, show_dec)

    for n, area, src, m, year, ar, en in ANA_RAW:
        key = "%s.%s.%s.%d" % (area, src, m, year)
        dec = {"g": 3, "c": 3, "e": 3, "s": 2, "i": 1}[m]
        show_dec = {"g": 1, "e": 1, "s": 1, "c": 2, "i": 0}[m]
        cv = get(area, year, src, m)
        if m in ("g", "e") and cv is not None:
            show_dec = 3 if abs(cv) < 0.1 else (2 if abs(cv) < 1 else 1)
        record(key, ar, en, area, year, cv, app["ana"].get(str(n), {}).get(key), dec, show_dec)

    for n, did, unit, ar, en, fn in ANA_DERIVED:
        try:
            cv = fn(get)
        except Exception:
            cv = None
        cell = app["ana"].get(str(n), {}).get(did)
        shown = (cell or {}).get("t")
        app_val = None
        if cell and cell.get("v") not in ("", None):
            try:
                app_val = float(cell["v"])
            except ValueError:
                app_val = None
        dec = FIG_DEC.get(unit, 4)
        ok = cv is not None and app_val is not None and abs(cv - app_val) <= 10 ** (-dec) * 1.5
        text_ok = text_matches(shown, app_val, dec)
        ok = ok and text_ok
        ok_all = ok_all and ok
        out.append({"key": did, "ar": ar, "en": en, "area": "EGY", "year": 2024, "csv": cv,
                    "app": app_val, "shown": shown, "text_ok": bool(text_ok), "ok": bool(ok)})

    json.dump(out, open(OUT, "w"), ensure_ascii=False, indent=1)
    bad = [o for o in out if not o["ok"]]
    print("checks:", len(out), "matching:", len(out) - len(bad))
    for o in bad:
        print("MISMATCH", o)
    print("all match:", ok_all)
    return 0 if ok_all else 1


if __name__ == "__main__":
    sys.exit(main())
