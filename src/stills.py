"""Turns 16 cut-out pictures into the stills beside the height meter.

python3 src/stills.py FOLDER
FOLDER holds boy-1.png to boy-8.png and girl-1.png to girl-8.png with a see-through background, any size:
1 = newborn (lying), 2 = 2 months (lying), 3 = 6 months (sitting), 4 = 1 year, 5 = 2 years, 6 = 5 years, 7 = 8 years, 8 = 15 years.
Each child is put on the same ground line, at the true height for the meter, with a soft shadow. Needs Pillow and numpy.
"""
import sys, pathlib
import numpy as np
from PIL import Image, ImageFilter
W, H, GROUND = 960, 1290, .085
VIEW = [.76, .86, .76, .94, 1.03, 1.27, 1.46, 1.93]            # metres from top to bottom, the same as in js/grow.js
CM = {"boy": [50, 58, 44, 76, 87, 110, 127, 169], "girl": [49, 57, 43, 74, 86, 109, 127, 162]}  # 1 and 2: length lying, 3: sitting height
OUT = pathlib.Path(__file__).resolve().parent.parent / "assets/grow"

def still(src, who, k):
    im = Image.open(src).convert("RGBA"); a = np.asarray(im)[..., 3]
    ys, xs = np.where(a > 128); im = im.crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))
    px = H / VIEW[k] / 100 * CM[who][k]; s = min(px / (im.width if k < 2 else im.height), W * .96 / im.width)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    ground = round(H * (1 - GROUND)); x, y = (W - im.width) // 2, ground - im.height + round(H * .004)
    # shadow: the lowest part of the figure, flattened on the floor and blurred
    low = im.getchannel("A").crop((0, round(im.height * (.45 if k < 3 else .93)), im.width, im.height)).resize((im.width, round(H * .022)))
    sh = Image.new("L", (W, H)); sh.paste(low, (x, ground - round(H * .012)))
    soft = np.asarray(sh.filter(ImageFilter.GaussianBlur(16))) * .55; tight = np.asarray(sh.filter(ImageFilter.GaussianBlur(5))) * .35
    c = np.zeros((H, W, 4), np.uint8); c[..., :3] = (6, 24, 34); c[..., 3] = np.clip(soft + tight, 0, 190)
    out = Image.fromarray(c, "RGBA"); layer = Image.new("RGBA", (W, H)); layer.paste(im, (x, y)); out.alpha_composite(layer)
    out.save(OUT / f"{who}-{k + 1}.webp", quality=86, method=6)

if __name__ == "__main__":
    d = pathlib.Path(sys.argv[1]); found = 0
    for who in CM:
        for k in range(8):
            f = d / f"{who}-{k + 1}.png"
            if f.exists(): still(f, who, k); found += 1
            else: print("missing", f.name)
    print(found, "pictures made")
