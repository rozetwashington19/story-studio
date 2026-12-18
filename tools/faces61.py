# Giant faces for episode 061 (512x512 transparent; eyes ~y 200, mouth ~y 330).
# Run from the repo root: python3 tools/faces61.py [preview_dir]  -> engine/faces/{oneeye,oneeyetalk,goldgrin,goldgap,goldbite}.png
import os, sys
from PIL import Image, ImageDraw
S = 512; K = (20, 20, 20, 255); W = (255, 255, 255, 255); GOLD = (246, 196, 40, 255); GOLD2 = (255, 236, 130, 255); GD = (150, 100, 10, 255); RED = (200, 70, 80, 255)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "engine", "faces")
def base(): im = Image.new("RGBA", (S, S), (0, 0, 0, 0)); return im, ImageDraw.Draw(im)
def openeye(d, cx, cy=200, look=(10, 6)):
    d.ellipse([cx - 44, cy - 50, cx + 44, cy + 50], fill=K); d.ellipse([cx - 35, cy - 41, cx + 35, cy + 41], fill=W)
    d.ellipse([cx + look[0] - 19, cy + look[1] - 19, cx + look[0] + 19, cy + look[1] + 19], fill=K); d.ellipse([cx + look[0] - 12, cy + look[1] - 14, cx + look[0] - 2, cy + look[1] - 4], fill=W)
def shut(d, cx, cy=206): d.arc([cx - 42, cy - 26, cx + 42, cy + 26], 15, 165, fill=K, width=13)
def happy(d, cx, cy=206): d.arc([cx - 42, cy - 22, cx + 42, cy + 34], 195, 345, fill=K, width=14)
def brow(d, cx, y, tilt): d.line([cx - 46, y + tilt, cx + 46, y - tilt], fill=K, width=13)
def grin(d, gap=None, y0=292, y1=392, x0=140, x1=372, n=7):
    d.rounded_rectangle([x0 - 10, y0 - 10, x1 + 10, y1 + 10], radius=46, fill=K); d.rounded_rectangle([x0, y0, x1, y1], radius=38, fill=GOLD)
    d.rounded_rectangle([x0 + 8, y0 + 6, x1 - 8, y0 + 26], radius=10, fill=GOLD2)
    for i in range(1, n): x = x0 + (x1 - x0) * i / n; d.line([x, y0 + 2, x, y1 - 2], fill=GD, width=6)
    d.line([x0 + 4, (y0 + y1) / 2, x1 - 4, (y0 + y1) / 2], fill=GD, width=6)
    if gap is not None:
        w = (x1 - x0) / n; d.rectangle([x0 + w * gap + 3, y0 + 2, x0 + w * (gap + 1) - 3, (y0 + y1) / 2 - 3], fill=K)
    for (sx, sy) in ((x0 + 40, y0 + 30), (x1 - 52, y0 + 62)):
        d.polygon([(sx, sy - 16), (sx + 5, sy - 5), (sx + 16, sy), (sx + 5, sy + 5), (sx, sy + 16), (sx - 5, sy + 5), (sx - 16, sy), (sx - 5, sy - 5)], fill=W)
F = {}
im, d = base(); openeye(d, 176); shut(d, 336); brow(d, 176, 128, -10); brow(d, 336, 160, 0); d.line([212, 346, 300, 346], fill=K, width=13); F["oneeye"] = im
im, d = base(); openeye(d, 176); shut(d, 336); brow(d, 176, 128, -10); brow(d, 336, 160, 0); d.chord([206, 316, 306, 392], 0, 180, fill=K); d.chord([226, 356, 286, 390], 0, 180, fill=RED); F["oneeyetalk"] = im
im, d = base(); happy(d, 176); happy(d, 336); grin(d); F["goldgrin"] = im
im, d = base(); happy(d, 176); happy(d, 336); grin(d, gap=2); F["goldgap"] = im
im, d = base(); openeye(d, 176, look=(0, 14)); openeye(d, 336, look=(0, 14)); brow(d, 176, 120, 8); brow(d, 336, 120, -8); grin(d, y0=310, y1=384, x0=160, x1=352, n=6); F["goldbite"] = im
for k, im in F.items(): im.save(os.path.join(OUT, k + ".png"))
if len(sys.argv) > 1:
    sh = Image.new("RGB", (S * 5, S), (240, 200, 150))
    for i, (k, im) in enumerate(F.items()): sh.paste(im, (i * S, 0), im); ImageDraw.Draw(sh).text((i * S + 10, 10), k, fill=(0, 0, 0))
    sh.resize((S * 5 // 2, S // 2)).save(os.path.join(sys.argv[1], "faces61_preview.png"))
