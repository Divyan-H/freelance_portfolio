"""Makes the web images and fonts in site/assets from assets/ (screenshots) and the headshot."""
import os
import numpy as np, onnxruntime as ort
from PIL import Image, ImageDraw, ImageFont
from fontTools import subset

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BRAND = r"D:\Editor\brand"
SRC, OUT = os.path.join(ROOT, "assets"), os.path.join(ROOT, "site", "assets")
os.makedirs(OUT, exist_ok=True)


def cutout(path):
    """Background removal with the brand's RobustVideoMatting model (still frame: warm the recurrent state)."""
    rgb = np.array(Image.open(path).convert("RGB"))
    sess = ort.InferenceSession(os.path.join(BRAND, "models", "rvm_mobilenetv3_fp32.onnx"), providers=["CPUExecutionProvider"])
    src = rgb.transpose(2, 0, 1)[None].astype(np.float32) / 255
    rec = [np.zeros([1, 1, 1, 1], np.float32)] * 4
    for _ in range(6):
        _, pha, *rec = sess.run(None, {"src": src, "r1i": rec[0], "r2i": rec[1], "r3i": rec[2], "r4i": rec[3],
                                       "downsample_ratio": np.array([0.4], np.float32)})
    a = np.clip((pha[0, 0] - 0.04) / 0.94, 0, 1)
    return Image.fromarray(np.dstack([rgb, (a * 255).astype(np.uint8)]), "RGBA")


me = cutout(os.path.join(SRC, "headshot.jpg"))
for size in (900, 660, 560):
    me.resize((size, size), Image.LANCZOS).save(os.path.join(OUT, f"divyan-h-{size}.webp"), quality=84, method=6)

for name, out in [("messedup", "messed-up-game"), ("suhail", "mohamad-suhail-portfolio"), ("albert", "albert-digital-alchemy")]:
    im = Image.open(os.path.join(SRC, name + ".png")).convert("RGB")
    for w in (1280, 720):
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(os.path.join(OUT, f"{out}-{w}.webp"), quality=80, method=6)

# social share card
W, H = 1200, 630
card = Image.new("RGB", (W, H), (11, 26, 58))
d = ImageDraw.Draw(card)
d.rectangle([700, 0, W, H], fill=(71, 123, 199))
head = me.resize((640, 640), Image.LANCZOS)
card.paste(head, (630, 20), head)
anton = lambda s: ImageFont.truetype(os.path.join(BRAND, "fonts", "Anton-Regular.ttf"), s)
urb = ImageFont.truetype(os.path.join(BRAND, "fonts", "Urbanist.ttf"), 36)
urb.set_variation_by_axes([700])
d.text((64, 110), "DIVYAN H", font=anton(132), fill=(255, 255, 255))
d.text((64, 290), "FREELANCE WEB", font=anton(84), fill=(255, 122, 89))
d.text((64, 392), "& AI DEVELOPER", font=anton(84), fill=(255, 122, 89))
d.text((64, 520), "Websites · AI automations · Worldwide", font=urb, fill=(222, 231, 222))
card.save(os.path.join(OUT, "og.jpg"), quality=88)

icon = Image.new("RGB", (180, 180), (11, 26, 58))
ImageDraw.Draw(icon).text((90, 90), "DH", font=anton(96), fill=(255, 122, 89), anchor="mm")
icon.save(os.path.join(OUT, "icon.png"))

for src, out in [("Anton-Regular.ttf", "anton.woff"), ("Urbanist.ttf", "urbanist.woff"), ("BowlbyOne-Regular.ttf", "bowlby.woff")]:
    subset.main([os.path.join(BRAND, "fonts", src), "--unicodes=U+0020-00FF,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+20B9,U+2192,U+2197",
                 "--flavor=woff", "--layout-features=*", "--output-file=" + os.path.join(OUT, out)])
print(sorted((f, os.path.getsize(os.path.join(OUT, f)) // 1024) for f in os.listdir(OUT)))
