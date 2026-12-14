# СРАВНИВАЕМ классы CSS: дизайн-макет vs прод (для синхронизации премиум-крафта)
import re, sys

def load(p):
    css = open(p, encoding='utf-8').read()
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    return css

def selector_text(css):
    # всё, что стоит перед { и не является телом
    parts = re.findall(r'([^{}]+)\{', css)
    keep = []
    for s in parts:
        s = s.strip().splitlines()[-1].strip() if s.strip() else ''
        if s and not s.startswith('@'):
            keep.append(s)
    return ' '.join(keep)

def cls_of(text):
    return set(re.findall(r'\.([A-Za-z][\w-]*)', text))

d = load(sys.argv[1]); p = load(sys.argv[2])
dc = cls_of(selector_text(d)); pc = cls_of(selector_text(p))
print('DESIGN-only classes:', sorted(dc - pc))
print()
print('PROD-only classes:', sorted(pc - dc))
print()
print('COMMON:', len(dc & pc))
