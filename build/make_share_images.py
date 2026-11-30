#!/usr/bin/python3
"""Link-preview image and icons for the camp list.

    /usr/bin/python3 build/make_share_images.py

Needs Pillow, which on this Mac only /usr/bin/python3 has. Re-run it when the
year changes. It writes:

    deploy-folder/og-summer-camps-2027.jpg   1200x630, what WhatsApp and iMessage show
    deploy-folder/apple-touch-icon.png       180x180, home-screen icon
    build/src/favicon.txt                    32x32 PNG as a data URI, inlined by the build

Colors and type follow the page header: red #B80620, yellow #FCD34D, Calistoga.
"""
import base64, io, os, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
DRAGON = os.path.expanduser('~/Desktop/Claude/jqes/jubilee-hoodie/dragon-vector-3786px.png')
CALISTOGA = os.path.expanduser('~/Library/Fonts/Calistoga-Regular.ttf')
AVENIR = '/System/Library/Fonts/Avenir Next.ttc'

RED_DK, RED, YELLOW, WHITE = (184, 6, 32), (224, 8, 39), (252, 211, 77), (255, 255, 255)
YEAR = '2027'

def white_dragon(width):
    d = Image.open(DRAGON).convert('RGBA')
    d = d.crop(d.getchannel('A').getbbox())
    h = round(d.height * width / d.width)
    d = d.resize((width, h), Image.LANCZOS)
    out = Image.new('RGBA', d.size, WHITE + (0,))
    out.putalpha(d.getchannel('A'))
    return out

def avenir(size, bold=True):
    # index 0 of the collection is Bold, 7 is Regular on current macOS; fall back if not
    for idx in ((0, 8, 10) if bold else (7, 5, 0)):
        try: return ImageFont.truetype(AVENIR, size, index=idx)
        except Exception: pass
    return ImageFont.load_default()

def og():
    W, H = 1200, 630
    im = Image.new('RGB', (W, H), RED_DK)
    dr = ImageDraw.Draw(im)
    dr.rectangle([0, 0, W, 58], fill=RED)
    dr.text((72, 14), 'JOSIAH QUINCY ELEMENTARY SCHOOL', font=avenir(24), fill=WHITE)
    big = ImageFont.truetype(CALISTOGA, 116)
    dr.text((68, 150), 'Boston Summer', font=big, fill=WHITE)
    dr.text((68, 280), 'Camps ', font=big, fill=WHITE)
    x = 68 + dr.textlength('Camps ', font=big)
    dr.text((x, 280), YEAR, font=big, fill=YELLOW)
    dr.text((72, 452), 'A camp list for JQES families', font=avenir(40, bold=False), fill=WHITE)
    dr.text((72, 512), 'Filter by age, price, area and week', font=avenir(30, bold=False), fill=(255, 226, 226))
    d = white_dragon(350)
    im.paste(d, (W - d.width - 60, 376), d)
    out = os.path.join(ROOT, 'deploy-folder', 'og-summer-camps-%s.jpg' % YEAR)
    im.save(out, 'JPEG', quality=88, optimize=True)
    return out

def icon(size):
    s = size * 4
    im = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    dr.rounded_rectangle([0, 0, s - 1, s - 1], radius=round(s * 0.2), fill=RED_DK + (255,))
    d = white_dragon(round(s * 0.84))
    im.paste(d, ((s - d.width) // 2, (s - d.height) // 2), d)
    return im.resize((size, size), Image.LANCZOS)

if __name__ == '__main__':
    for p in (DRAGON, CALISTOGA):
        if not os.path.exists(p): sys.exit('missing: ' + p)
    print('wrote', og())
    touch = os.path.join(ROOT, 'deploy-folder', 'apple-touch-icon.png')
    bg = Image.new('RGB', (180, 180), RED_DK); ic = icon(180); bg.paste(ic, (0, 0), ic)
    bg.save(touch, 'PNG', optimize=True); print('wrote', touch)
    buf = io.BytesIO(); icon(32).save(buf, 'PNG', optimize=True)
    fav = os.path.join(HERE, 'src', 'favicon.txt')
    open(fav, 'w').write('data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode())
    print('wrote', fav, len(buf.getvalue()), 'bytes')
