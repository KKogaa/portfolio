"""Make the comecuenta screenshot WebP sizes and the Open Graph card (public/og.png).
Usage: python3 scripts/raster-images.py SCREENSHOT.png src/assets/projects public   (needs Pillow and the Inter font)
"""
import sys
from PIL import Image, ImageDraw, ImageFont
src, assets, public = sys.argv[1:4]
im = Image.open(src).convert('RGB')
for w in (800, 1560):
    r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    r.save(f'{assets}/comecuenta-{w}.webp', 'WEBP', quality=82, method=6)
    print(w, r.size)

F = '/usr/share/fonts/opentype/inter/'
W, H = 1200, 630
og = Image.new('RGB', (W, H), '#0a0a0b')
d = ImageDraw.Draw(og)
for x in range(30, W, 30):
    for y in range(30, H, 30):
        d.point((x, y), fill='#1c1c20')
d.rectangle([80, 120, 88, 300], fill='#2997ff')
d.text((116, 112), 'Andrés Koga', font=ImageFont.truetype(F + 'InterDisplay-Bold.otf', 96), fill='#f2f2f3')
d.text((120, 236), 'Backend Software Engineer', font=ImageFont.truetype(F + 'InterDisplay-Medium.otf', 48), fill='#a1a1aa')
mono = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 28)
x = 120
for chip in ['Java', 'Quarkus', 'Python', 'Azure']:
    w = d.textlength(chip, font=mono) + 40
    d.rounded_rectangle([x, 400, x + w, 452], radius=26, outline='#34343a', width=2)
    d.text((x + 20, 410), chip, font=mono, fill='#d4d4d8')
    x += w + 16
d.text((120, 520), 'Fintech · Lima, Peru', font=ImageFont.truetype(F + 'Inter-Medium.otf', 30), fill='#2997ff')
og.save(f'{public}/og.png', optimize=True)
print('og', og.size)
