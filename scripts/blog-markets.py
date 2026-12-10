"""One-off: tag each imported post as UK-only or for all markets, drop old-site inline images,
and point featured images at the new branded ones in /public/blog/."""
import json, re, sys
path = sys.argv[1]
posts = json.load(open(path))
UK = r'\bHMRC|\bUK\b|United Kingdom|Making Tax Digital|\bMTD\b|Companies House|Self.?Assessment|PAYE|Britain|British|£|\bVAT\b|National Insurance|Corporation Tax'
for p in posts:
    text = p['title'] + ' ' + re.sub('<[^>]+>', ' ', p['html'])
    p['market'] = 'uk' if len(re.findall(UK, text)) >= 4 or re.search(r'\bUK\b', p['title']) else 'all'
    html = re.sub(r'<figure[^>]*>\s*(<a[^>]*>)?\s*<img[^>]*>\s*(</a>)?\s*(<figcaption[\s\S]*?</figcaption>)?\s*</figure>', '', p['html'])
    html = re.sub(r'<img[^>]*stellarwiz\.com[^>]*>', '', html)
    p['html'] = html
    p['image'] = f"/blog/{p['slug']}.jpg"
    p['imageAlt'] = p['title']
json.dump(posts, open(path, 'w'), ensure_ascii=False, indent=1)
print(sum(p['market'] == 'uk' for p in posts), 'UK-only,', sum(p['market'] == 'all' for p in posts), 'all markets,', sum(len(re.findall('<img', p['html'])) for p in posts), 'inline images left')
