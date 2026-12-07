"""Pick-a-path quiz overlays (owner request 2026-12-07: "WHAT ___ WOULD YOU BE?" quiz episodes on Mon/Wed/Fri). Reusable: every quiz episode
only writes quiz.json; engine/captions.py calls draw() for each frame when the file exists.

quiz.json (line numbers are script lines, 1-based):
  {"title": ["WHAT WIZARD", "WOULD YOU BE?"],          # big title question on line 1 (and faded back in at the very end, so the video loops)
   "ask": {"line": 9, "text": ["WHAT DO", "YOU DO?"]},  # end of the setup
   "options": [                                           # exactly four: A red, B blue, C yellow, D green
     {"text": "FIGHT IT", "card": 10,                     # line of its option card (label + progress dots over a 2-3 s preview clip)
      "path": [15, 21],                                   # first..last line of its path: the coloured label stays pinned at the top
      "unlock": 21, "name": "TITAN", "power": "GIANT MAGIC UNLOCKED",   # payoff title card on line `unlock` (name pops on its first word, banner on the power)
      "name_word": "Titan", "power_word": "Giant"}, ...], # optional: the spoken words that trigger the two parts (default: 25 % / 55 % of the line)
   "pick": {"line": 14, "count": 5},                      # PICK ONE! 2x2 grid + ring countdown; it starts when the narrator stops (use `[hold 5.3]` on that script line)
   "end": {"line": 43, "text": ["WHICH ONE", "DID YOU GET?"]},          # recap of the four names
   "comment": {"line": 44, "text": ["COMMENT", "YOUR LETTER!"]},        # last line; fades into `title` over the final second (loop)
   "colors": {"guardian": "villain", "Pip": "hero"},      # caption word colours: villain red, hero cyan, A/B/C/D, or "#rrggbb" (exact word, then lower-case)
   "line_colors": {"21": {"Giant": "A", "magic": "A"}}}   # per-line caption colours (powers in their option colour)
sfx: engine/sfx.py has `tick` (one per countdown second) and `unlock` (payoff sting); episodes time them from out/timing.json (see episodes/044-wizardquiz/mksfx.py).
Preview all cards without rendering 3D: python3 engine/quiz.py episodes/NNN-slug  -> out/quiz_cards.jpg"""
import json, os, math, re
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, H = 1080, 1920
FONT = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
COL = {"A": (232, 48, 58), "B": (42, 122, 242), "C": (250, 196, 28), "D": (40, 188, 92), "villain": (255, 70, 70), "hero": (70, 225, 255)}
LET = "ABCD"
_fc, _lc = {}, {}
def F(size):
    if size not in _fc: _fc[size] = ImageFont.truetype(FONT, size)
    return _fc[size]
def ease(x): x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def back(x):
    if x <= 0: return 0.0
    if x >= 1: return 1.0
    c = 1.9; u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u
def dark(c, k=0.62): return tuple(int(v * k) for v in c[:3])
def color_of(v):
    if v in COL: return COL[v] + (255,)
    if isinstance(v, str) and v.startswith("#"): return tuple(int(v[i:i + 2], 16) for i in (1, 3, 5)) + (255,)
    return (255, 255, 255, 255)
def fit(text, size, maxw, lo=34):
    while F(size).getlength(text) > maxw and size > lo: size -= 4
    return F(size)
def cached(key, make):
    if key not in _lc:
        if len(_lc) > 80: _lc.clear()
        _lc[key] = make()
    return _lc[key]
def faded(lay, a):
    if a >= 1: return lay
    out = lay.copy(); out.putalpha(lay.getchannel("A").point(lambda v: int(v * max(0.0, a)))); return out
def scaled(lay, s):
    if abs(s - 1) < 0.004: return lay
    return lay.resize((max(2, int(lay.width * s)), max(2, int(lay.height * s))), Image.BILINEAR)
def paste_c(fr, lay, cx, cy): fr.alpha_composite(lay, (int(cx - lay.width / 2), int(cy - lay.height / 2)))
def shadowed(draw_fn, size, blur=10, off=(6, 10), alpha=150):
    """render draw_fn(ImageDraw, layer) with a soft drop shadow underneath"""
    lay = Image.new("RGBA", size, (0, 0, 0, 0)); draw_fn(ImageDraw.Draw(lay), lay)
    sh = Image.new("RGBA", size, (0, 0, 0, 0)); sh.paste((0, 0, 0, alpha), off, lay.getchannel("A")); sh = sh.filter(ImageFilter.GaussianBlur(blur)); sh.alpha_composite(lay); return sh

# ---------- pieces ----------
def option_card(k, text):
    """big coloured option card: letter block + label (lines 'card')"""
    col = COL[LET[k]]; bw, bh = int(W * 0.88), 200; pad = 30
    def d(dr, lay):
        dr.rounded_rectangle([pad, pad, pad + bw, pad + bh], radius=40, fill=col + (255,), outline=(255, 255, 255, 255), width=8)
        dr.rounded_rectangle([pad + 22, pad + 22, pad + bh - 22, pad + bh - 22], radius=28, fill=dark(col) + (255,))
        dr.text((pad + bh / 2, pad + bh / 2 - 4), LET[k], font=F(128), fill=(255, 255, 255, 255), anchor="mm")
        f = fit(text, 96, bw - bh - 50)
        dr.text((pad + bh + 8 + (bw - bh - 30) / 2, pad + bh / 2 - 2), text, font=f, fill=(255, 255, 255, 255), anchor="mm", stroke_width=7, stroke_fill=dark(col, 0.32) + (255,))
    return shadowed(d, (bw + 2 * pad, bh + 2 * pad))
def dots(k):
    """progress dots: options seen so far in their colour, the current one bigger, the rest grey"""
    lay = Image.new("RGBA", (520, 110), (0, 0, 0, 0)); dr = ImageDraw.Draw(lay)
    for j in range(4):
        cx = 80 + j * 120; r = 38 if j == k else 25
        dr.ellipse([cx - r - 7, 55 - r - 7, cx + r + 7, 55 + r + 7], fill=(12, 12, 18, 235))
        dr.ellipse([cx - r, 55 - r, cx + r, 55 + r], fill=(COL[LET[j]] + (255,)) if j <= k else (130, 130, 140, 255), outline=(255, 255, 255, 255) if j == k else None, width=7)
    return lay
def path_label(k, text):
    """the option's label pinned at the top of the frame for its whole path"""
    col = COL[LET[k]]; f = fit(text, 60, W * 0.56); tw = int(f.getlength(text)); bw, bh = tw + 170, 108; pad = 20
    def d(dr, lay):
        dr.rounded_rectangle([pad, pad, pad + bw, pad + bh], radius=54, fill=col + (255,), outline=(255, 255, 255, 255), width=6)
        dr.ellipse([pad + 12, pad + 12, pad + bh - 12, pad + bh - 12], fill=(255, 255, 255, 255))
        dr.text((pad + bh / 2, pad + bh / 2 - 2), LET[k], font=F(70), fill=dark(col, 0.8) + (255,), anchor="mm")
        dr.text((pad + bh + 8, pad + bh / 2 - 2), text, font=f, fill=(255, 255, 255, 255), anchor="lm", stroke_width=5, stroke_fill=dark(col, 0.32) + (255,))
    return shadowed(d, (bw + 2 * pad, bh + 2 * pad), blur=7, off=(4, 7))
def tile(k, text, w=486, h=214):
    col = COL[LET[k]]; pad = 16
    def d(dr, lay):
        dr.rounded_rectangle([pad, pad, pad + w, pad + h], radius=34, fill=col + (255,), outline=(255, 255, 255, 255), width=7)
        dr.text((pad + 70, pad + h / 2 - 4), LET[k], font=F(118), fill=(255, 255, 255, 255), anchor="mm", stroke_width=6, stroke_fill=dark(col, 0.4) + (255,))
        words = text.split(); lines = [text] if F(62).getlength(text) <= w - 170 or len(words) < 2 else [" ".join(words[:(len(words) + 1) // 2]), " ".join(words[(len(words) + 1) // 2:])]
        f = fit(max(lines, key=lambda l: F(62).getlength(l)), 62, w - 170)
        for n, l in enumerate(lines): dr.text((pad + 130 + (w - 146) / 2, pad + h / 2 + (n - (len(lines) - 1) / 2) * f.size * 1.08 - 2), l, font=f, fill=(255, 255, 255, 255), anchor="mm", stroke_width=5, stroke_fill=dark(col, 0.32) + (255,))
    return shadowed(d, (w + 2 * pad, h + 2 * pad), blur=8, off=(5, 8))
def big_text(lines, size=150, fill=(255, 214, 0, 255), stroke=(12, 10, 16, 255), maxw=0.9, last=None):
    """bold stacked title (all lines `fill`, or the last one `last`)"""
    if isinstance(lines, str): lines = [lines]
    f = fit(max(lines, key=lambda l: F(size).getlength(l)), size, W * maxw, 60); lh = int(f.size * 1.1); bw = int(max(f.getlength(l) for l in lines)) + 100; bh = lh * len(lines) + 80
    def d(dr, lay):
        for n, l in enumerate(lines): dr.text((bw / 2, 40 + n * lh + lh / 2), l, font=f, fill=(last if (last and n == len(lines) - 1) else fill), anchor="mm", stroke_width=max(8, f.size // 9), stroke_fill=stroke)
    return shadowed(d, (bw, bh), blur=9, off=(6, 11), alpha=175)
def ring(frac, n, col):
    """countdown ring: `frac` of the circle left, number n inside"""
    R, th, S = 128, 30, 340; lay = Image.new("RGBA", (S * 2, S * 2), (0, 0, 0, 0)); dr = ImageDraw.Draw(lay); c = S
    dr.ellipse([c - 2 * R - 24, c - 2 * R - 24, c + 2 * R + 24, c + 2 * R + 24], fill=(10, 10, 16, 215))
    dr.arc([c - 2 * R, c - 2 * R, c + 2 * R, c + 2 * R], 0, 360, fill=(70, 70, 82, 255), width=2 * th)
    if frac > 0.002: dr.arc([c - 2 * R, c - 2 * R, c + 2 * R, c + 2 * R], -90, -90 + 360 * frac, fill=col + (255,), width=2 * th)
    lay = lay.resize((S, S), Image.LANCZOS); ImageDraw.Draw(lay).text((S / 2, S / 2 - 6), str(n), font=F(170), fill=(255, 255, 255, 255), anchor="mm", stroke_width=8, stroke_fill=dark(col, 0.35) + (255,)); return lay
def unlock_name(name, col):
    lines = [name] if F(150).getlength(name) <= W * 0.9 or " " not in name else name.split(" ", 1)   # long two-word names stack
    f = fit(max(lines, key=lambda l: F(190).getlength(l)), 190, W * 0.9, 80); lh = int(f.size * 1.04)
    def d(dr, lay):
        for n, l in enumerate(lines): dr.text((lay.width / 2, lay.height / 2 + (n - (len(lines) - 1) / 2) * lh), l, font=f, fill=(255, 255, 255, 255), anchor="mm", stroke_width=max(12, f.size // 8), stroke_fill=dark(col, 0.55) + (255,))
    bw = int(max(f.getlength(l) for l in lines)) + 140; core = shadowed(d, (bw, int(f.size * 0.5) + lh * len(lines)), blur=9, off=(6, 12), alpha=190)
    glow = Image.new("RGBA", core.size, (0, 0, 0, 0)); glow.paste(col + (255,), (0, 0), core.getchannel("A")); glow = glow.filter(ImageFilter.GaussianBlur(26))
    out = Image.new("RGBA", core.size, (0, 0, 0, 0)); out.alpha_composite(faded(glow, 0.85)); out.alpha_composite(core); return out
def unlock_banner(text, col):
    f = fit(text, 74, W * 0.8, 40); bw = int(f.getlength(text)) + 90; bh = 118; pad = 20
    def d(dr, lay):
        dr.rounded_rectangle([pad, pad, pad + bw, pad + bh], radius=22, fill=col + (255,), outline=(255, 255, 255, 255), width=6)
        dr.text((pad + bw / 2, pad + bh / 2 - 3), text, font=f, fill=(255, 255, 255, 255), anchor="mm", stroke_width=5, stroke_fill=dark(col, 0.32) + (255,))
    return shadowed(d, (bw + 2 * pad, bh + 2 * pad), blur=8, off=(5, 9))
def result_row(k, name):
    col = COL[LET[k]]; bw, bh = int(W * 0.8), 132; pad = 16
    def d(dr, lay):
        dr.rounded_rectangle([pad, pad, pad + bw, pad + bh], radius=30, fill=(16, 16, 24, 235), outline=col + (255,), width=8)
        dr.rounded_rectangle([pad + 16, pad + 16, pad + bh - 16, pad + bh - 16], radius=20, fill=col + (255,))
        dr.text((pad + bh / 2, pad + bh / 2 - 3), LET[k], font=F(76), fill=(255, 255, 255, 255), anchor="mm")
        dr.text((pad + bh + 14, pad + bh / 2 - 3), name, font=fit(name, 70, bw - bh - 40), fill=(255, 255, 255, 255), anchor="lm")
    return shadowed(d, (bw + 2 * pad, bh + 2 * pad), blur=7, off=(4, 7))
def letters_row():
    lay = Image.new("RGBA", (800, 190), (0, 0, 0, 0)); dr = ImageDraw.Draw(lay)
    for k in range(4):
        x = 20 + k * 195; dr.rounded_rectangle([x + 5, 23, x + 175, 185], radius=30, fill=(0, 0, 0, 110))
        dr.rounded_rectangle([x, 12, x + 170, 172], radius=30, fill=COL[LET[k]] + (255,), outline=(255, 255, 255, 255), width=7)
        dr.text((x + 85, 88), LET[k], font=F(112), fill=(255, 255, 255, 255), anchor="mm", stroke_width=5, stroke_fill=dark(COL[LET[k]], 0.4) + (255,))
    return lay
def scrim(fr, a):
    if a > 0: fr.alpha_composite(Image.new("RGBA", fr.size, (6, 6, 14, int(a))))

# ---------- per-frame ----------
def word_time(E, i, word, default):
    """start time (s after the line's shot starts) of the first caption word on line i (0-based) matching `word`"""
    s = E.spans[i][0]
    if word:
        for ws, we, wd, li in E.words:
            if li == i and wd.lower().strip("\"'") == word.lower(): return ws - s
    return (E.timing[i]["start"] - s) + (E.timing[i]["end"] - E.timing[i]["start"]) * default
def caption_fill(E, i, word):
    q = E.quiz; m = dict(q.get("colors", {})); m.update(q.get("line_colors", {}).get(str(i + 1), {}))
    v = m.get(word, m.get(word.lower())); return color_of(v) if v else (255, 255, 255, 255)
def draw(E, fr, t, i):
    """fr: RGBA frame, t: global time, i: 0-based script line"""
    q = E.quiz; s, e = E.spans[i]; age = t - s; ln = i + 1; opts = q["options"]
    title = q.get("title")
    if title and ln == 1:
        a = min(1.0, max(0.0, (e - t) / 0.2)); lay = cached(("title",), lambda: big_text(title, 158, fill=(255, 255, 255, 255), last=(255, 214, 0, 255)))
        paste_c(fr, faded(scaled(lay, 1 + 0.18 * max(0.0, 1 - age / 0.16)), a), W / 2, H * 0.185)
    ask = q.get("ask")
    if ask and ln == ask["line"]:
        lay = cached(("ask",), lambda: big_text(ask["text"], 190)); paste_c(fr, scaled(lay, 0.6 + 0.4 * back(age / 0.2)), W / 2, H * 0.25)
    for k, o in enumerate(opts):
        if ln == o["card"]:
            a = back(age / 0.24); lay = cached(("card", k), lambda: option_card(k, o["text"]))
            paste_c(fr, faded(lay, min(1.0, age / 0.1)), W / 2 + (1 - a) * (260 if k % 2 else -260), H * 0.155)
            paste_c(fr, cached(("dots", k), lambda: dots(k)), W / 2, H * 0.262)
        p0, p1 = o["path"]
        if p0 <= ln <= p1:
            lay = cached(("label", k), lambda: path_label(k, o["text"])); first = age if ln == p0 else 9.0
            paste_c(fr, scaled(lay, 1 + 0.3 * max(0.0, 1 - first / 0.18)), W / 2, 104)
        if ln == o["unlock"]:
            tn = word_time(E, i, o.get("name_word"), 0.25); tp = word_time(E, i, o.get("power_word"), 0.55); col = COL[LET[k]]
            if age >= tn:
                u = age - tn; scrim(fr, 70 * ease(u / 0.2))
                if u < 0.14: fr.alpha_composite(Image.new("RGBA", fr.size, (255, 255, 255, int(150 * (1 - u / 0.14)))))
                nm = cached(("uname", k), lambda: unlock_name(o["name"], col)); paste_c(fr, scaled(nm, 0.5 + 0.5 * back(u / 0.22) + 0.012 * math.sin(u * 5)), W / 2, H * 0.335 - (nm.height - 285) / 2)
            if age >= tp:
                u = age - tp; bn = cached(("uban", k), lambda: unlock_banner(o["power"], col)); paste_c(fr, faded(scaled(bn, 0.7 + 0.3 * back(u / 0.2)), min(1.0, u / 0.08)), W / 2, H * 0.335 + 190)
    pick = q.get("pick")
    if pick and ln == pick["line"]:
        scrim(fr, 105 * ease(age / 0.25)); n = int(pick.get("count", 5))
        paste_c(fr, scaled(cached(("pick",), lambda: big_text("PICK ONE!", 170)), 0.6 + 0.4 * back(age / 0.2)), W / 2, H * 0.105)
        for k, o in enumerate(opts):
            a = back((age - 0.12 - 0.08 * k) / 0.22)
            if a <= 0: continue
            paste_c(fr, scaled(cached(("tile", k), lambda: tile(k, o["text"])), 0.5 + 0.5 * a), W / 2 + (-1 if k % 2 == 0 else 1) * 256, H * 0.245 + (k // 2) * 240)
        t0 = E.count_start; el = t - t0
        if el >= -0.3:
            el = max(0.0, el); left = max(0.0, n - el); num = max(0 if left <= 0 else 1, math.ceil(left - 1e-6)); col = COL["D"] if left > n * 0.6 else COL["C"] if left > n * 0.25 else COL["A"]
            sub = el - math.floor(el); lay = ring(left / n, num, col); paste_c(fr, scaled(lay, 1 + 0.16 * max(0.0, 1 - sub / 0.16) * (1 if left > 0 else 0)), W / 2, H * 0.555)
    end = q.get("end")
    if end and ln == end["line"]:
        scrim(fr, 90 * ease(age / 0.25)); paste_c(fr, scaled(cached(("end",), lambda: big_text(end["text"], 130)), 0.6 + 0.4 * back(age / 0.2)), W / 2, H * 0.125)
        for k, o in enumerate(opts):
            a = back((age - 0.15 - 0.1 * k) / 0.22)
            if a > 0: paste_c(fr, faded(cached(("row", k), lambda: result_row(k, o["name"])), min(1.0, a)), W / 2 + (1 - a) * (200 if k % 2 else -200), H * 0.245 + k * 150)
    com = q.get("comment")
    if com and ln == com["line"]:
        out = ease((E.total - 0.15 - t) / 0.6)    # fades out over the last second while the title question comes back (loop)
        if out > 0:
            paste_c(fr, faded(scaled(cached(("com",), lambda: big_text(com["text"], 150)), 0.6 + 0.4 * back(age / 0.2)), out), W / 2, H * 0.15)
            paste_c(fr, faded(cached(("letters",), letters_row), out * min(1.0, max(0.0, (age - 0.2) / 0.15))), W / 2, H * 0.30)
        if title and out < 1:
            paste_c(fr, faded(cached(("title",), lambda: big_text(title, 158, fill=(255, 255, 255, 255), last=(255, 214, 0, 255))), 1 - out), W / 2, H * 0.185)
    return fr

if __name__ == "__main__":   # contact sheet of every card on a grey frame: python3 engine/quiz.py episodes/NNN-slug
    import sys
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from captions import Episode
    ep = sys.argv[1]; E = Episode(ep); q = E.quiz; picks = []
    for o in q["options"]: picks += [(o["card"], 0.6), (o["path"][0] + 1, 0.5), (o["unlock"], 0.95)]
    picks += [(1, 0.5), (q["ask"]["line"], 0.6), (q["pick"]["line"], 0.35), (q["pick"]["line"], 0.75), (q["pick"]["line"], 0.97), (q["end"]["line"], 0.9), (q["comment"]["line"], 0.3), (q["comment"]["line"], 0.995)]
    picks.sort(); ims = []
    for ln, f in picks:
        s, e = E.spans[ln - 1]; t = s + (e - s) * f; bg = Image.new("RGB", (W, H), (96, 110, 128)); ims.append(E.overlay(bg, t, ln - 1).resize((270, 480)))
    cols = 7; sheet = Image.new("RGB", (270 * cols, 480 * ((len(ims) + cols - 1) // cols)))
    for j, im in enumerate(ims): sheet.paste(im, ((j % cols) * 270, (j // cols) * 480))
    out = os.path.join(ep, "out", "quiz_cards.jpg"); sheet.save(out, quality=90); print("cards ->", out)
