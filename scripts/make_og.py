# OG-картинка 1200x630: графит #0E1116 + cyan #22D3EE, логотип-соты, бренд + слоган
# (SEO-FIXES §A3). Рисуем programmatically (PIL), без внешних ассетов.
import sys
try:
    from PIL import Image, ImageDraw, ImageFont
except ImportError:
    sys.exit("NO_PIL")

W, H = 1200, 630
BG = (14, 17, 22)
INK = (232, 236, 241)
CY = (34, 211, 238)
CY2 = (103, 232, 249)
LINE = (35, 43, 54)

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)

def hexpts(cx, cy, r, rot=0):
    import math
    return [(cx + r * math.cos(math.radians(a + rot)), cy + r * math.sin(math.radians(a + rot)))
            for a in range(0, 360, 60)]

# фон: соты-паттерн справа, тонкие линии
for cx, cy, r in [(980, 150, 170), (1120, 330, 120), (940, 470, 90), (1080, 610, 150), (860, 300, 60)]:
    d.polygon(hexpts(cx, cy, r, 90), outline=(34, 211, 238), width=2)
# затенение дальних сот: поверх паттерна — полупрозрачный слой
overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
od = ImageDraw.Draw(overlay)
for cx, cy, r, a in [(1120, 330, 120, 120), (940, 470, 90, 140), (1080, 610, 150, 130), (860, 300, 60, 150)]:
    od.polygon(hexpts(cx, cy, r, 90), outline=(34, 211, 238, a), width=2)
img.paste(Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB"), (0, 0))
d = ImageDraw.Draw(img)

# верхняя и нижняя cyan-полосы (как .offer на сайте)
d.rectangle([0, 0, W, 6], fill=CY)
d.rectangle([0, H - 6, W, H], fill=(34, 211, 238))

def font(size, bold=True):
    for name in ("segoeuib.ttf" if bold else "segoeui.ttf", "arialbd.ttf" if bold else "arial.ttf"):
        try:
            return ImageFont.truetype("C:/Windows/Fonts/" + name, size)
        except OSError:
            continue
    return ImageFont.load_default()

# логотип-соты слева сверху
lx, ly, lr = 96, 118, 54
d.polygon(hexpts(lx, ly, lr, 90), fill=(11, 15, 20))
d.polygon(hexpts(lx, ly, lr, 90), outline=CY, width=4)
d.polygon(hexpts(lx, ly, int(lr * 0.55), 90), fill=(14, 17, 22), outline=CY2)
d.line([lx - 26, ly - 14, lx - 2, ly + 1], fill=CY2, width=3)
d.line([lx + 2, ly - 1, lx + 26, ly + 14], fill=CY2, width=3)

# бренд
f_brand = font(58)
d.text((176, ly - 44), "THE HIVE ", font=f_brand, fill=INK)
tw = d.textlength("THE HIVE ", font=f_brand)
d.text((176 + tw, ly - 44), "STUDIO", font=f_brand, fill=CY)

# заголовок-оффер (EN-канон COPY-FINAL: facts)
f_h1 = font(64)
d.text((92, 250), "Clients book you —", font=f_h1, fill=INK)
d.text((92, 330), "even while you sleep", font=f_h1, fill=CY2)

# слоган-строка (COPY-FINAL: не менять, в обоих языках EN)
f_sub = font(30, bold=False)
d.text((94, 438), "capture your leads  ·  Websites + Telegram bots for small business", font=f_sub, fill=(201, 210, 220))

# цена/факты плашкой
f_chip = font(30)
chip_w = 640
d.rounded_rectangle([92, 496, 92 + chip_w, 496 + 64], radius=14, outline=(34, 211, 238), width=2)
d.text((112, 508), "from $100  ·  live in 3–7 days  ·  HIVE15 −15%", font=f_chip, fill=(143, 233, 248))

img.save("public/og.png", optimize=True)
print("saved public/og.png", img.size)
