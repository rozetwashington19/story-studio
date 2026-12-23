# Bear faces for episode 066 (512x512 transparent; eyes ~y 196, a pale muzzle with a black nose, mouth ~y 350).
# Run from the repo root: python3 tools/faces66.py [preview_dir]  -> engine/faces/bear*.png
import os, sys
from PIL import Image, ImageDraw
S = 512; K = (24, 18, 14, 255); W = (255, 255, 255, 255); MZ = (226, 190, 140, 255); RED = (214, 84, 92, 255); TNG = (240, 130, 140, 255)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "engine", "faces")
def base(muzzle=True):
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if muzzle: d.ellipse([146, 250, 366, 430], fill=MZ)
    return im, d
def nose(d, y=272): d.rounded_rectangle([216, y, 296, y + 46], radius=22, fill=K); d.ellipse([232, y + 6, 256, y + 18], fill=(90, 80, 76, 255)); d.line([256, y + 44, 256, y + 66], fill=K, width=8)
def eyes(d, r=24, dy=0, look=0):
    for x in (176, 336): d.ellipse([x - r, 196 + dy - r, x + r, 196 + dy + r], fill=K); d.ellipse([x - r * 0.55 + look, 196 + dy - r * 0.6, x - r * 0.05 + look, 196 + dy - r * 0.1], fill=W)
def closed(d, up=False):
    for x in (176, 336): d.arc([x - 30, 176, x + 30, 220], 200 if up else 20, 340 if up else 160, fill=K, width=11)
def brows(d, a=0, y=150):
    d.line([140, y + a, 208, y - a], fill=K, width=13); d.line([304, y - a, 372, y + a], fill=K, width=13)
def smile(d, w=44): d.arc([256 - w, 322, 256, 366], 20, 160, fill=K, width=9); d.arc([256, 322, 256 + w, 366], 20, 160, fill=K, width=9)
def fangs(d, y0, y1):
    for x in (212, 284): d.polygon([(x, y0), (x + 18, y0), (x + 9, y0 + 30)], fill=W)
    for x in (224, 272): d.polygon([(x, y1), (x + 16, y1), (x + 8, y1 - 22)], fill=W)
F = {}
im, d = base(); eyes(d); nose(d); smile(d); F["bear"] = im                                              # calm, friendly
im, d = base(); closed(d, up=True); nose(d); d.chord([206, 318, 306, 404], 0, 180, fill=K); d.chord([228, 362, 284, 402], 0, 180, fill=TNG); F["bearhappy"] = im   # eyes shut, open grin
im, d = base(); eyes(d, r=20); d.rectangle([140, 160, 372, 190], fill=(0, 0, 0, 0)); d.line([146, 190, 206, 190], fill=K, width=11); d.line([306, 190, 366, 190], fill=K, width=11); nose(d); d.line([226, 352, 286, 352], fill=K, width=9); F["bearflat"] = im   # half-lidded deadpan
im, d = base(); eyes(d, r=22, dy=6); brows(d, a=14, y=146); nose(d); d.arc([222, 346, 290, 386], 200, 340, fill=K, width=9); F["bearsad"] = im   # sad brows, small frown
im, d = base(); closed(d); nose(d); d.arc([232, 340, 280, 366], 20, 160, fill=K, width=8); F["bearsleep"] = im                    # asleep
im, d = base(muzzle=False); d.ellipse([136, 236, 376, 470], fill=MZ); eyes(d, r=20); brows(d, a=-20, y=146); nose(d, y=250)
d.ellipse([176, 308, 336, 460], fill=K); d.ellipse([196, 388, 316, 462], fill=RED); d.ellipse([222, 404, 290, 458], fill=TNG); fangs(d, 312, 452); F["bearroar"] = im   # the roar
im, d = base(); eyes(d, r=28); brows(d, a=8, y=138); nose(d); d.ellipse([234, 340, 278, 384], fill=K); F["bearooh"] = im             # surprised little o
im, d = base(); closed(d, up=True); nose(d); smile(d, 50); d.ellipse([268, 356, 300, 396], fill=TNG, outline=K, width=5)
for x, y in ((190, 330), (322, 344), (250, 396)): d.ellipse([x, y, x + 18, y + 22], fill=(246, 178, 40, 255))
F["beareat"] = im                                                                                         # honey on the muzzle, tongue out
im, d = base(); eyes(d, r=22); brows(d, a=-16, y=150); nose(d); d.line([222, 356, 290, 356], fill=K, width=10); d.line([286, 356, 300, 346], fill=K, width=9); F["bearmad"] = im   # determined: low brows, set mouth
os.makedirs(OUT, exist_ok=True)
for n, im in F.items(): im.save(os.path.join(OUT, n + ".png"))
if len(sys.argv) > 1:
    os.makedirs(sys.argv[1], exist_ok=True); sheet = Image.new("RGBA", (S * 5, S * 2), (138, 90, 46, 255))
    for i, (n, im) in enumerate(F.items()): sheet.alpha_composite(im, ((i % 5) * S, (i // 5) * S))
    sheet.convert("RGB").resize((1280, 512)).save(os.path.join(sys.argv[1], "bearfaces.jpg"))
print("wrote", ", ".join(F))
