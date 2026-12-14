# Проверка no-CJK в отчётных файлах и dist (U+4E00-9FFF, 3040-30FF, 3400-4DBF, AC00-D7AF)
import re, pathlib
pat = re.compile('[\u4e00-\u9fff\u3400-\u4dbf\u3040-\u30ff\uac00-\ud7af]')
base = pathlib.Path('.')
files = [base / 'qa-shots/WEB-REBUILD-REPORT.txt', base / 'qa-shots/gates_final.txt',
         base / 'qa-shots/design_lint_build.txt', base / 'qa-shots/verify_dist.txt',
         base / 'qa-shots/jsonld_validate.txt']
bad = 0
for f in files:
    t = f.read_text(encoding='utf-8')
    m = pat.findall(t)
    print(f, 'CJK=', len(m))
    bad += len(m)
d = sum(len(pat.findall(p.read_text(encoding='utf-8', errors='replace'))) for p in (base / 'dist').rglob('*.html'))
print('dist html CJK=', d)
raise SystemExit(1 if bad + d else 0)
