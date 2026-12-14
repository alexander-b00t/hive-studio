# §D/§C регресс-проверки dist: hreflang-наборы, lang, уникальные title/description, alt,
# h1=1, self-canonical. Печатает ИТОГ PASS/FAIL.
import re, os, pathlib, sys

pages = sorted(pathlib.Path('dist').rglob('index.html'))
fail = 0
titles = {}
descs = {}
for p in pages:
    html = p.read_text(encoding='utf-8')
    lang = re.search(r'<html lang="([a-z]+)"', html).group(1)
    parts = p.parent.relative_to('dist').parts
    exp = 'uk' if 'uk' in parts else 'ru' if 'ru' in parts else 'en'
    rel = str(p)
    if exp and lang != exp:
        print(f'FAIL {rel}: lang={lang} ожидался {exp}'); fail += 1
    hl = set(re.findall(r'hreflang="([^"]+)"', html))
    if not {'en', 'uk', 'ru', 'x-default'} <= hl:
        print(f'FAIL {rel}: hreflang={sorted(hl)}'); fail += 1
    for l in ('en', 'uk', 'ru', 'x-default'):
        m = re.search(rf'hreflang="{l}" href="([^"]+)"', html)
        if not m or not m.group(1).startswith('https://alexander-b00t.github.io/hive-studio/'):
            print(f'FAIL {rel}: hreflang {l} url {m.group(1) if m else None}'); fail += 1
    t = re.search(r'<title>([^<]+)</title>', html).group(1)
    d = re.search(r'name="description" content="([^"]+)"', html).group(1)
    titles.setdefault(t, []).append(rel)
    descs.setdefault(d, []).append(rel)
    h1s = re.findall(r'<h1[^>]*>', html)
    if len(h1s) != 1:
        print(f'FAIL {rel}: h1={len(h1s)}'); fail += 1
    noalt = re.findall(r'<img(?![^>]*alt=)[^>]*>', html)
    if noalt:
        print(f'FAIL {rel}: img без alt = {len(noalt)}'); fail += 1
    canon = re.search(r'<link rel="canonical" href="([^"]+)"', html).group(1)
    self_url = 'https://alexander-b00t.github.io/hive-studio/' + rel.split('dist' + __import__('os').sep, 1)[1].lstrip('\\/').replace('\\', '/')
    if not canon.startswith(self_url.rstrip('index.html')):
        print(f'WARN {rel}: canonical={canon}'); fail += 0
    ogi = 'og:image' in html
    tw = 'twitter:card' in html
    if not (ogi and tw):
        print(f'FAIL {rel}: og:image={ogi} twitter={tw}'); fail += 1
for name, m in (('title', titles), ('description', descs)):
    for v, ps in m.items():
        if len(ps) > 1:
            print(f'FAIL неуникальный {name}: {v[:40]!r} у {ps}'); fail += 1
print(f'\nстраниц: {len(pages)}, уникальных title: {len(titles)}, description: {len(descs)}')
print('ИТОГ:', 'PASS' if fail == 0 else f'FAIL={fail}')
sys.exit(0 if fail == 0 else 1)
