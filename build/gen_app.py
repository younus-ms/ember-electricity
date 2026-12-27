#!/usr/bin/env python3
"""Assemble the single-file app: head + embedded snapshot + scripts."""
import os, json, datetime

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(HERE, "src")
OUT = os.path.join(HERE, "Ember.html")

JS = ["names.js", "core.js", "charts.js", "ana_core.js", "ana_a.js", "ana_b.js",
      "ana_c.js", "ana_d.js", "ana_e.js", "ana_f.js", "ana_g.js", "ana_h.js",
      "ana_i.js", "ana_j.js", "screens1.js", "screens2.js"]


def main():
    head = open(os.path.join(SRC, "head.html"), encoding="utf-8").read()
    snap = open(os.path.join(HERE, "data", "snapshot.json"), encoding="utf-8").read()
    parts = [head, snap, "\n</script>\n"]
    verify_path = os.path.join(HERE, "data", "verify.json")
    if os.path.exists(verify_path):
        v = open(verify_path, encoding="utf-8").read()
        parts.append('<script type="application/json" id="verify-data">' + v + "</script>\n")
    parts.append("<script>\n")
    for f in JS:
        parts.append("/* ===== " + f + " ===== */\n")
        parts.append(open(os.path.join(SRC, "js", f), encoding="utf-8").read())
        parts.append("\n")
    parts.append("</script>\n<script>\n")
    parts.append("try{if(document.getElementById('verify-data')){var VERIFY=JSON.parse(document.getElementById('verify-data').textContent);}}catch(e){var VERIFY=[];}\n")
    parts.append("boot();\n</script>\n</body>\n</html>\n")
    html = "".join(parts)
    open(OUT, "w", encoding="utf-8").write(html)
    print("wrote", OUT, len(html), "bytes")


if __name__ == "__main__":
    main()
