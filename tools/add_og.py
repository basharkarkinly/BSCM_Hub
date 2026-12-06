#!/usr/bin/env python3
"""يضيف وسوم المعاينة (Open Graph) لكل صفحات الموقع، لحتى يطلع للرابط معاينة (صورة وعنوان ووصف) بتلغرام وواتساب.
التشغيل من جذر الريبو:  python3 tools/add_og.py
آمن للتكرار: بيبدّل الكتلة القديمة بين <!-- og --> و <!-- /og --> إذا موجودة."""
import html, os, re, sys

BASE = "https://basharkarkinly.github.io/BSCM_Hub/"
IMG = BASE + "assets/img/og-cover.jpg?v=2"
HUB_DESC = "ملخصات علوم الإدارة مبسّطة ومجانية: شرح بالعامية، تدريب، وامتحانات تفاعلية لكل فصل — Support Channel."
COURSE_DESC = "شرح مبسّط، تدريب وامتحانات تفاعلية لمقرر {code} — مجاناً على Support Channel."
BLOCK = re.compile(r"\n?<!-- og -->.*?<!-- /og -->", re.S)

def block(title, desc, url):
    e = lambda s: html.escape(s, quote=True)
    return ("\n<!-- og -->\n"
            f'<meta name="description" content="{e(desc)}">\n'
            '<meta property="og:type" content="website">\n'
            '<meta property="og:site_name" content="Support Channel">\n'
            f'<meta property="og:title" content="{e(title)}">\n'
            f'<meta property="og:description" content="{e(desc)}">\n'
            f'<meta property="og:url" content="{e(url)}">\n'
            f'<meta property="og:image" content="{IMG}">\n'
            '<meta property="og:image:width" content="1200">\n'
            '<meta property="og:image:height" content="630">\n'
            '<meta property="og:locale" content="ar_AR">\n'
            '<meta name="twitter:card" content="summary_large_image">\n'
            "<!-- /og -->")

def main(root="."):
    n = 0
    for d, dirs, files in os.walk(root):
        dirs[:] = [x for x in dirs if not x.startswith(".") and x not in ("node_modules", "tools", "server")]
        for f in files:
            if not f.endswith(".html"):
                continue
            p = os.path.join(d, f)
            rel = os.path.relpath(p, root).replace(os.sep, "/")
            s = open(p, encoding="utf-8").read()
            m = re.search(r"<title>(.*?)</title>", s, re.S)
            if not m:
                continue
            title = html.unescape(re.sub(r"\s+", " ", m.group(1)).strip())
            mc = re.match(r"courses/([^/]+)/", rel)
            desc = COURSE_DESC.format(code=mc.group(1)) if mc else HUB_DESC
            url = BASE + (rel[:-len("index.html")] if rel.endswith("index.html") else rel)
            s2 = BLOCK.sub("", s)
            s2 = s2.replace(m.group(0), m.group(0) + block(title, desc, url), 1)
            if s2 != s:
                open(p, "w", encoding="utf-8").write(s2); n += 1
    print("updated", n, "pages")

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else ".")
