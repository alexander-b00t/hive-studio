# Перф (SEO-FIXES гейт Lighthouse image-delivery): ресайз фото-карточек до ширины
# рендера на десктопе (max 760px), JPEG q70 progressive. Оригиналы — в public-src бэкап.
import pathlib, shutil, sys
try:
    from PIL import Image
except ImportError:
    sys.exit("NO_PIL")

src = pathlib.Path('public/photos')
bak = pathlib.Path('.bak-photos')
bak.mkdir(exist_ok=True)
total_before = total_after = 0
for f in sorted(src.glob('*.jpg')):
    if not (bak / f.name).exists():
        shutil.copy2(f, bak / f.name)
    im = Image.open(bak / f.name).convert('RGB')
    w, h = im.size
    scale = min(1.0, 760.0 / w)
    if scale < 1.0:
        im = im.resize((int(w * scale), int(h * scale)), Image.LANCZOS)
    im.save(f, 'JPEG', quality=70, optimize=True, progressive=True)
    b, a = (bak / f.name).stat().st_size, f.stat().st_size
    total_before += b
    total_after += a
    print(f'{f.name}: {b//1024}KB -> {a//1024}KB ({im.size[0]}x{im.size[1]})')
print(f'ИТОГ: {total_before//1024}KB -> {total_after//1024}KB')
