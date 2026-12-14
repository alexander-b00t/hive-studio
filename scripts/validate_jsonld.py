# SEO-FIXES §D: валидность каждого JSON-LD блока во всех страницах dist (json.loads),
# плюс базовая сверка типов и абсолютности URL.
import json, re, sys, pathlib

pages = sorted(pathlib.Path('dist').rglob('index.html'))
errors = 0
types_by_page = {}
for p in pages:
    html = p.read_text(encoding='utf-8')
    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
    if not blocks:
        print(f'FAIL {p}: нет JSON-LD'); errors += 1; continue
    types = []
    for b in blocks:
        try:
            data = json.loads(b)
        except Exception as e:
            print(f'FAIL {p}: json.loads: {e}'); errors += 1; continue
        graph = data.get('@graph', [data])
        for node in graph:
            types.append(node.get('@type'))
            # валідні вкладені вузли (Service.offers=Offer, Offer.priceSpecification)
            offs = node.get('offers') if isinstance(node.get('offers'), dict) else None
            if offs:
                types.append(offs.get('@type'))
                ps = offs.get('priceSpecification')
                if isinstance(ps, dict):
                    types.append(ps.get('@type'))
            urls = re.findall(r'"(?:url|logo|item|image)":\s*"([^"]+)"', json.dumps(node))
            for u in urls:
                if not u.startswith('https://alexander-b00t.github.io/hive-studio/') and not u.startswith('https://t.me/'):
                    print(f'FAIL {p}: неабсолютный/чужой URL: {u}'); errors += 1
            # цены: только сущестующие на странице
        types_by_page[str(p)] = types
    print(f'OK   {p}: {",".join(t for t in types if t)}')

home = types_by_page.get('dist\\index.html') or types_by_page.get('dist/index.html')
all_types = set()
for ts in types_by_page.values():
    all_types.update(ts)
need = {'Organization', 'WebSite', 'FAQPage', 'Service', 'Offer', 'BreadcrumbList'}
print('\nТипы всего:', sorted(all_types))
missing = need - all_types
if missing:
    print('FAIL нет типов:', missing); errors += 1
pkg = 'dist\\packages\\rost/index.html'.replace('\\', '/')
print('\nИТОГ errors =', errors)
sys.exit(1 if errors else 0)
