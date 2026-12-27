#!/usr/bin/env python3
"""Build the embedded data snapshot for the Ember app from Ember's yearly CSV.

Input : data/release_generation_yearly_global.csv (Ember, CC BY 4.0)
Output: data/snapshot.json  (compact, offline, one file)

Snapshot keeps, for every area (209 countries + 15 published regions) and every
year 2000-2025, five metrics per electricity source:
  g = Generation (TWh)            s = Share of generation (%)
  c = Capacity (GW)               e = Emissions (MtCO2e)
  i = Emissions intensity (gCO2e/kWh)
Nothing is interpolated: a cell the source leaves empty stays null.
"""
import csv, json, hashlib, datetime, os, sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV = os.path.join(HERE, "data", "release_generation_yearly_global.csv")
OUT = os.path.join(HERE, "data", "snapshot.json")
Y0, Y1 = 2000, 2025

# Ember label -> internal id. Order matters: it is the order used in the UI.
SRC = [
    ("total",     "Total generation",      "إجمالي التوليد",              True),
    ("demand",    "Demand",                "الطلب",                       True),
    ("fossil",    "Fossil",                "الوقود الأحفوري",             True),
    ("coal",      "Coal",                  "الفحم",                       False),
    ("gas",       "Gas",                   "الغاز",                       False),
    ("oil",       "Other fossil",          "وقود سائل وأخرى أحفورية",     False),
    ("nuclear",   "Nuclear",               "النووي",                      False),
    ("clean",     "Clean",                 "النظيف",                      True),
    ("renewables", "Renewables",           "المتجددة",                    True),
    ("hydro",     "Hydro",                 "المائية",                     False),
    ("bio",       "Bioenergy",             "الكتلة الحيوية",              False),
    ("solar",     "Solar",                 "الشمسية",                     False),
    ("wind",      "Wind",                  "الرياح",                      False),
    ("windsolar", "Wind and solar",        "الرياح والشمسية",             True),
    ("otherren",  "Other renewables",      "متجددة أخرى",                 False),
    ("imports",   "Net imports",           "صافي الواردات",               False),
]
BY_LABEL = {lbl: sid for sid, lbl, ar, agg in SRC}

# Metrics kept per source. Emissions/intensity are only needed where the source
# itself emits, plus the area-level totals; keeping them everywhere only bloats
# the file.
METRIC_SRC = {"total", "fossil", "coal", "gas", "oil"}
FIELDS = [
    ("g", "Generation (TWh)", 3),
    ("s", "Share of generation (%)", 2),
    ("c", "Capacity (GW)", 3),
    ("e", "Emissions (MtCO2e)", 3),
    ("i", "Emissions intensity (gCO2e/kWh)", 1),
]


def num(s):
    s = (s or "").strip()
    if not s:
        return None
    try:
        return float(s)
    except ValueError:
        return None


def main():
    raw = open(CSV, "rb").read()
    sha = hashlib.sha256(raw).hexdigest()
    rows = list(csv.DictReader(raw.decode("utf-8").splitlines()))
    years = list(range(Y0, Y1 + 1))
    yi = {y: i for i, y in enumerate(years)}

    areas = {}
    data = {}
    for r in rows:
        y = int(r["Year"])
        if y < Y0 or y > Y1:
            continue
        sid = BY_LABEL.get(r["Electricity source"])
        if not sid:
            continue
        code = (r["ISO 3 code"] or "").strip()
        if not code:
            code = "RG:" + r["Area"]
        a = areas.get(code)
        if a is None:
            a = areas[code] = {
                "id": code,
                "en": r["Area"],
                "type": "country" if r["Area type"] == "Country or economy" else "region",
                "continent": r["Continent"] or None,
                "region": r["Ember region"] or None,
                "eu": r["EU member"] == "True",
                "oecd": r["OECD member"] == "True",
                "g20": r["G20 member"] == "True",
            }
        store = data.setdefault(code, {})
        s = store.get(sid)
        if s is None:
            s = store[sid] = {"g": [None] * len(years), "s": [None] * len(years),
                              "c": [None] * len(years), "e": [None] * len(years),
                              "i": [None] * len(years)}
        for key, col, dec in FIELDS:
            if key in ("e", "i") and sid not in METRIC_SRC:
                continue
            v = num(r[col])
            if v is None:
                continue
            s[key][yi[y]] = round(v, dec)

    # Trailing all-null metric arrays are dropped to keep the file small.
    for code, srcs in data.items():
        for sid, s in srcs.items():
            for key in list(s):
                if all(v is None for v in s[key]):
                    del s[key]

    # Coverage: how many countries published a total-generation figure each year.
    cover = {}
    for y in years:
        i = yi[y]
        cover[str(y)] = sum(
            1 for code, a in areas.items()
            if a["type"] == "country" and code in data
            and data[code].get("total", {}).get("g", [None] * len(years))[i] is not None
        )

    snap = {
        "meta": {
            "title_en": "Ember Yearly Electricity Data",
            "title_ar": "بيانات إمبر السنوية للكهرباء",
            "publisher_en": "Ember",
            "publisher_ar": "إمبر (Ember)",
            "license": "CC BY 4.0",
            "url": "https://ember-energy.org/data/yearly-electricity-data/",
            "csv_url": "https://files.ember-energy.org/public-downloads/generation/outputs/release_generation_yearly_global.csv",
            "method_url": "https://files.ember-energy.org/public-downloads/ember_electricity_data_methodology.pdf",
            "source_last_updated": "2026-12-01",
            "retrieved_utc": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "csv_sha256": sha,
            "year_min": Y0, "year_max": Y1,
            "years": years,
            "coverage": cover,
        },
        "sources": [{"id": sid, "en": en, "ar": ar, "agg": agg} for sid, en, ar, agg in SRC],
        "areas": sorted(areas.values(), key=lambda a: (a["type"] != "country", a["en"])),
        "data": data,
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(snap, f, ensure_ascii=False, separators=(",", ":"))
    size = os.path.getsize(OUT)
    print("areas", len(areas), "countries", sum(1 for a in areas.values() if a["type"] == "country"))
    print("snapshot bytes", size)
    print("coverage tail", {k: cover[k] for k in [str(y) for y in years[-4:]]})
    print("sha256", sha)
    # quick sanity
    eg = data["EGY"]
    print("EGY total g 2024", eg["total"]["g"][yi[2024]], "share gas 2024", eg["gas"]["s"][yi[2024]])
    print("EGY intensity 2024", eg["total"].get("i", [None]*len(years))[yi[2024]])
    print("World total g 2024", data["RG:World"]["total"]["g"][yi[2024]])


if __name__ == "__main__":
    main()
