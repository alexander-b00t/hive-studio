#!/usr/bin/env python3
"""Re-embed i18n/en.json + uk.json into site.js (the `var I18N = { en: {...}, uk: {...} };` line).
Usage: python i18n/embed.py   (run from site/ or anywhere; paths are relative to this file)"""
import json, os, re, hashlib
D = os.path.dirname(os.path.abspath(__file__))
def compact(f):
    with open(os.path.join(D, f + '.json'), encoding='utf-8') as fh:
        return json.dumps(json.load(fh), ensure_ascii=False, separators=(',', ':'))
p = os.path.join(D, '..', 'site.js')
src = open(p, encoding='utf-8').read()
m = re.search(r'var I18N = \{ en: .*?, uk: .*? \};\n', src, re.S)
if not m:
    raise SystemExit('I18N line not found in site.js')
new = 'var I18N = { en: %s, uk: %s };\n' % (compact('en'), compact('uk'))
out = src[:m.start()] + new + src[m.end():]
with open(p, 'w', encoding='utf-8', newline='\n') as fh:
    fh.write(out)
print('site.js size', len(out.encode('utf-8')), 'md5', hashlib.md5(out.encode('utf-8')).hexdigest())
