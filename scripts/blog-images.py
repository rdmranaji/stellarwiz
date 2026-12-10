"""Render branded 1200x630 featured images for every blog post into public/blog/<slug>.jpg.
Run: python3 -I scripts/blog-images.py <repo-root>"""
import json, re, sys, html, random, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(sys.argv[1]).resolve()
posts = json.load(open(root / 'data/blog-posts.json'))
out = root / 'public/blog'; out.mkdir(parents=True, exist_ok=True)
RULES = [('VAT & indirect tax', r'\bvat\b|making tax digital|\bmtd\b'), ('Payroll', r'payroll'),
         ('Year-end & tax', r'year[- ]end|self[- ]assessment|corporat(e|ion) tax|tax return|tax deadline|tax planning|tax calendar'),
         ('Software & AI', r'xero|quickbooks|sage|software|\bai\b|automation|power bi'),
         ('Bookkeeping', r'bookkeep|management account|accounts receivable|accounts payable|cash flow|inventory')]
ACCENT = {'VAT & indirect tax': '#5ED3E3', 'Payroll': '#7FE0B5', 'Year-end & tax': '#FFC86B', 'Software & AI': '#B9A7FF', 'Bookkeeping': '#5ED3E3', 'Outsourcing': '#7FD8E5'}
F = (root / 'app/fonts').as_uri()
logo = (root / 'public/brand/stellarwiz-logo-white.png').as_uri()
star = (root / 'public/brand/stellarwiz-star-white.png').as_uri()
flag = (root / 'public/flags/gb.svg').as_uri()

def page(p):
    topic = next((t for t, r in RULES if re.search(r, p['title'], re.I)), 'Outsourcing')
    acc = ACCENT[topic]
    rnd = random.Random(p['slug'])
    pts = [(rnd.randint(640, 1180), rnd.randint(30, 600)) for _ in range(9)]
    lines = ''.join(f'<line x1="{a[0]}" y1="{a[1]}" x2="{b[0]}" y2="{b[1]}"/>' for a, b in zip(pts, pts[1:]))
    dots = ''.join(f'<circle cx="{x}" cy="{y}" r="{rnd.choice([2.5,3.5,5])}"/>' for x, y in pts)
    title = html.unescape(p['title'])
    size = 64 if len(title) < 55 else 54 if len(title) < 80 else 46
    market = f'<span class="mk"><img src="{flag}"/>UK</span>' if p['market'] == 'uk' else '<span class="mk">All markets</span>'
    return f'''<html><head><style>
@font-face{{font-family:Sora;src:url({F}/Sora.woff2);font-weight:100 800}}
@font-face{{font-family:Jak;src:url({F}/PlusJakartaSans.woff2);font-weight:200 800}}
*{{margin:0;box-sizing:border-box}}
body{{width:1200px;height:630px;overflow:hidden;background:radial-gradient(900px 500px at 85% 20%,#24539E 0%,#1C4281 35%,#0E2350 100%);font-family:Jak;color:#fff;position:relative}}
svg{{position:absolute;inset:0}} svg line{{stroke:rgba(127,216,229,.28);stroke-width:1.5}} svg circle{{fill:{acc};opacity:.75}}
.star{{position:absolute;right:70px;top:150px;width:300px;opacity:.13}}
.bar{{position:absolute;left:0;top:0;bottom:0;width:14px;background:linear-gradient({acc},#0098AF)}}
.box{{position:absolute;left:78px;top:70px;right:300px;bottom:70px;display:flex;flex-direction:column}}
.tags{{display:flex;gap:12px;align-items:center}}
.pill{{background:{acc};color:#0E2350;font-weight:800;font-size:20px;letter-spacing:.4px;padding:9px 20px;border-radius:99px;text-transform:uppercase}}
.mk{{display:inline-flex;gap:9px;align-items:center;border:1.5px solid rgba(255,255,255,.35);font-weight:700;font-size:19px;padding:8px 16px;border-radius:99px}}
.mk img{{width:26px;height:19px;border-radius:3px}}
h1{{font-family:Sora;font-weight:800;font-size:{size}px;line-height:1.12;letter-spacing:-1px;margin-top:34px;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}}
.foot{{margin-top:auto;display:flex;align-items:center;gap:22px}}
.foot img{{height:46px}} .foot span{{color:#AFC0DE;font-size:19px;font-weight:600;border-left:1.5px solid rgba(255,255,255,.25);padding-left:22px}}
</style></head><body><div class="bar"></div><svg width="1200" height="630">{lines}{dots}</svg><img class="star" src="{star}"/>
<div class="box"><div class="tags"><span class="pill">{html.escape(topic)}</span>{market}</div><h1>{html.escape(title)}</h1>
<div class="foot"><img src="{logo}"/><span>Insights for accounting firms</span></div></div></body></html>'''

with sync_playwright() as pw:
    b = pw.chromium.launch(); pg = b.new_page(viewport={'width': 1200, 'height': 630})
    tmp = pathlib.Path('/tmp/blogimg.html')
    for p in posts:
        tmp.write_text(page(p)); pg.goto(tmp.as_uri()); pg.wait_for_timeout(60)
        pg.screenshot(path=str(out / f"{p['slug']}.jpg"), type='jpeg', quality=82)
    b.close()
print(len(posts), 'images')
