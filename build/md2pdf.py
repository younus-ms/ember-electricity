#!/usr/bin/env python3
"""Render README.md to README.pdf through headless Chrome.

Only the Markdown this README uses is supported: headings, tables, images,
fenced code, bullet lists, rules, bold, inline code. Each block gets dir="auto"
so Arabic paragraphs lay out right-to-left and English ones left-to-right.
"""
import html, os, re, subprocess, sys

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(HERE, "README.md")
HTML = os.path.join(HERE, "build", "_readme.html")
PDF = os.path.join(HERE, "README.pdf")


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"`([^`]+)`", r"<code>\1</code>", s)
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", lambda m: '<img src="file://%s/%s" alt="%s">' % (HERE, m.group(2), m.group(1)), s)
    s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r'<a href="\2">\1</a>', s)
    return s


def convert(md):
    lines = md.split("\n")
    out, i = [], 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith("```"):
            i += 1
            buf = []
            while i < len(lines) and not lines[i].startswith("```"):
                buf.append(lines[i]); i += 1
            out.append("<pre>" + html.escape("\n".join(buf)) + "</pre>")
            i += 1
            continue
        if re.match(r"^#{1,4} ", ln):
            lvl = len(ln) - len(ln.lstrip("#"))
            out.append('<h%d dir="auto">%s</h%d>' % (lvl, inline(ln[lvl + 1:]), lvl))
            i += 1
            continue
        if ln.strip() == "---":
            out.append("<hr>"); i += 1; continue
        if ln.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|$", lines[i + 1].strip()):
            head = [c.strip() for c in ln.strip().strip("|").split("|")]
            i += 2
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            t = ["<table><thead><tr>"] + ['<th dir="auto">%s</th>' % inline(c) for c in head] + ["</tr></thead><tbody>"]
            for r in rows:
                t.append("<tr>" + "".join('<td dir="auto">%s</td>' % inline(c) for c in r) + "</tr>")
            t.append("</tbody></table>")
            out.append("".join(t))
            continue
        if re.match(r"^\s*[-*] ", ln):
            items = []
            while i < len(lines) and re.match(r"^\s*[-*] ", lines[i]):
                items.append("<li dir=\"auto\">%s</li>" % inline(re.sub(r"^\s*[-*] ", "", lines[i])))
                i += 1
            out.append("<ul>" + "".join(items) + "</ul>")
            continue
        if re.match(r"^\s*\d+\. ", ln):
            items = []
            while i < len(lines) and re.match(r"^\s*\d+\. ", lines[i]):
                items.append("<li dir=\"auto\">%s</li>" % inline(re.sub(r"^\s*\d+\. ", "", lines[i])))
                i += 1
            out.append("<ol>" + "".join(items) + "</ol>")
            continue
        if ln.strip() == "":
            i += 1
            continue
        buf = []
        while i < len(lines) and lines[i].strip() and not re.match(r"^(#{1,4} |\||```|\s*[-*] |\s*\d+\. |---)", lines[i]):
            buf.append(lines[i]); i += 1
        out.append('<p dir="auto">%s</p>' % inline(" ".join(buf)))
    return "\n".join(out)


def main():
    md = open(SRC, encoding="utf-8").read()
    body = convert(md)
    doc = """<!DOCTYPE html><html><head><meta charset="utf-8"><title>Ember README</title>
<style>
body{font-family:"Segoe UI","Tahoma","Noto Naskh Arabic",Arial,sans-serif;font-size:11pt;line-height:1.6;margin:0;color:#12212b}
h1{font-size:20pt;margin:0 0 6pt} h2{font-size:15pt;margin:16pt 0 6pt;border-bottom:1px solid #dde3e8;padding-bottom:3pt}
h3{font-size:12.5pt;margin:12pt 0 4pt} h4{font-size:11.5pt;margin:10pt 0 4pt}
p{margin:6pt 0} table{width:100%;border-collapse:collapse;font-size:9pt;margin:6pt 0}
th,td{border:1px solid #dde3e8;padding:3pt 5pt;text-align:start;vertical-align:top}
th{background:#f4f6f8} code{background:#f1f4f6;padding:0 2pt;border-radius:3px;font-size:9pt;direction:ltr;display:inline-block}
pre{background:#f6f8f9;border:1px solid #dde3e8;padding:6pt;font-size:8.5pt;direction:ltr;text-align:left;white-space:pre-wrap}
img{max-width:100%;border:1px solid #dde3e8;border-radius:4px;margin:6pt 0}
ul,ol{margin:6pt 0;padding-inline-start:18pt} hr{border:0;border-top:1px solid #dde3e8;margin:14pt 0}
</style></head><body>__BODY__</body></html>""".replace("__BODY__", body)
    open(HTML, "w", encoding="utf-8").write(doc)
    subprocess.run(["google-chrome", "--headless", "--disable-gpu", "--no-sandbox",
                    "--no-pdf-header-footer", "--print-to-pdf=" + PDF,
                    "file://" + HTML], check=True, capture_output=True)
    print("wrote", PDF, os.path.getsize(PDF), "bytes")


if __name__ == "__main__":
    main()
