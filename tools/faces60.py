# One-eyed alien faces for episode 060 (512x512 transparent; the eye at (256, 195), mouth ~y 345).
# Run from the repo root: python3 tools/faces60.py [preview_dir]  -> engine/faces/zeye*.png
import os, sys
from PIL import Image, ImageDraw
S = 512; K = (20, 20, 20, 255); W = (255, 255, 255, 255); IR = (176, 74, 232, 255); RED = (226, 80, 96, 255); TEAR = (120, 195, 255, 240)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "engine", "faces")
def base(): im = Image.new("RGBA", (S, S), (0, 0, 0, 0)); return im, ImageDraw.Draw(im)
def eye(d, rx=92, ry=78, iris=44, pupil=22, look=(0, 0), cy=195):
    cx = 256
    d.ellipse([cx - rx - 9, cy - ry - 9, cx + rx + 9, cy + ry + 9], fill=K); d.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=W)
    ix, iy = cx + look[0], cy + look[1]
    d.ellipse([ix - iris, iy - iris, ix + iris, iy + iris], fill=IR, outline=K, width=6); d.ellipse([ix - pupil, iy - pupil, ix + pupil, iy + pupil], fill=K)
    d.ellipse([ix - iris * 0.7, iy - iris * 0.8, ix - iris * 0.15, iy - iris * 0.25], fill=W)
def lid(d, y, cy=195, rx=101, ry=87):            # skin-coloured cut above y is not possible on transparent art: use a black lid bar instead
    d.chord([256 - rx, cy - ry, 256 + rx, cy + ry], 180 + y, 360 - y, fill=K)
def teeth(d, box, rows=1):
    x0, y0, x1, y1 = box; d.rounded_rectangle(box, radius=18, fill=W, outline=K, width=10)
    n = 6
    for i in range(1, n): x = x0 + (x1 - x0) * i / n; d.line([x, y0 + 6, x, y1 - 6], fill=K, width=5)
    if rows > 1: d.line([x0 + 6, (y0 + y1) / 2, x1 - 6, (y0 + y1) / 2], fill=K, width=5)
F = {}
# zeye: smug conqueror — half lid, small smirk
im, d = base(); eye(d, look=(6, 8)); lid(d, 38); d.arc([196, 300, 330, 372], 20, 150, fill=K, width=13); d.line([326, 330, 340, 318], fill=K, width=11); F["zeye"] = im
# zeyetalk: declaiming — open eye, open mouth with teeth
im, d = base(); eye(d, look=(0, 2)); lid(d, 62); d.chord([188, 300, 324, 400], 0, 180, fill=K); d.chord([214, 352, 298, 398], 0, 180, fill=RED); d.rectangle([200, 348, 312, 360], fill=W); F["zeyetalk"] = im
# zeyelaugh: eye squeezed into a happy arc, huge laughing mouth, joy tears
im, d = base(); d.arc([170, 150, 342, 290], 200, 340, fill=K, width=20); d.chord([166, 286, 346, 430], 0, 180, fill=K); d.chord([204, 366, 308, 428], 0, 180, fill=RED); d.rectangle([184, 356, 328, 372], fill=W)
for x in (150, 362): d.polygon([(x, 196), (x - 13, 226), (x + 13, 226)], fill=TEAR); d.ellipse([x - 13, 214, x + 13, 240], fill=TEAR)
F["zeyelaugh"] = im
# zeyemad: slanted heavy brow across the eye, gritted teeth
im, d = base(); eye(d, iris=38, pupil=16, look=(0, 10)); d.polygon([(150, 104), (256, 150), (362, 104), (362, 134), (256, 180), (150, 134)], fill=K); teeth(d, [186, 316, 326, 376]); F["zeyemad"] = im
# zeyeshock: huge round eye, pin pupil, small o mouth
im, d = base(); eye(d, rx=100, ry=96, iris=30, pupil=10, cy=190); d.ellipse([228, 330, 284, 398], fill=K); d.ellipse([240, 356, 272, 392], fill=RED); F["zeyeshock"] = im
# zeyesad: drooping lid, looking down, wobbly frown, one tear
im, d = base(); eye(d, look=(-4, 24)); lid(d, 20)
d.arc([200, 336, 312, 404], 200, 340, fill=K, width=13); d.polygon([(330, 262), (316, 296), (344, 296)], fill=TEAR); d.ellipse([316, 282, 344, 312], fill=TEAR); F["zeyesad"] = im
# zeyeflat: official / unimpressed — half lid, straight mouth
im, d = base(); eye(d, look=(0, 6), iris=40, pupil=18); lid(d, 30); d.line([208, 346, 304, 346], fill=K, width=13); F["zeyeflat"] = im
# zeyebite: chomping — eye squeezed shut hard, wide gritted teeth
im, d = base(); d.line([176, 172, 256, 206, 336, 172], fill=K, width=20, joint="curve"); d.line([176, 236, 256, 206], fill=K, width=20); d.line([336, 236, 256, 206], fill=K, width=20); teeth(d, [170, 300, 342, 388], rows=2); F["zeyebite"] = im
for k, im in F.items(): im.save(os.path.join(OUT, k + ".png"))
if len(sys.argv) > 1:
    sh = Image.new("RGB", (S * 4, S * 2), (110, 200, 90))
    for i, (k, im) in enumerate(F.items()): sh.paste(im, ((i % 4) * S, (i // 4) * S), im); ImageDraw.Draw(sh).text(((i % 4) * S + 10, (i // 4) * S + 10), k, fill=(0, 0, 0))
    sh.resize((S * 2, S)).save(os.path.join(sys.argv[1], "faces60_preview.png"))
