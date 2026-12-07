# builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.9, "roofcreak", -2], [1, 1.5, "gasp", -2]]
INDOOR = {37, 38, 39}; CROWD = {3, 7, 21, 35}
for l in range(2, 45):
    OUT.append([l, 0.0, "roomtone" if l in INDOOR else "wind", -10 if l in INDOOR else (-10 if l == 25 else -8)])
    if l in CROWD: OUT.append([l, 0.0, "crowd", -7])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4),
 (3, 0.2, "steps", -5), (3, 1.5, "steps", -4), (3, 0.9, "chime", -7),
 (4, 0.45, "pop", -2), (4, 0.5, "sparkle", -4), (4, 0.95, "pop", -2), (4, 1.0, "chime", -5), (4, "66%", "boing", -6),
 (5, 0.2, "scribble", -4), (5, "45%", "glow", -1), (5, "80%", "chime", -4),
 (6, 0.1, "rumble", 0), (6, 0.3, "roofcreak", -1), (6, 1.3, "gasp", -2), (6, 1.78, "thud", 2), (6, 1.8, "rumble", 0),
 (7, 0.0, "breath", 2), (7, 0.05, "rumble", 1), (7, 1.0, "steps", -1), (7, 1.3, "woodsteps", -3), (7, 1.6, "steps", -2), (7, 1.2, "gasp", -3), (7, 1.5, "swoosh_up", -5),
 (8, 0.0, "heartbeat", -2), (8, 0.87, "thud", 0), (8, 0.9, "rumble", -3), (8, 2.6, "thud", 1), (8, 2.62, "rumble", -1),
 (9, 0.05, "gasp", -1), (9, "55%", "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.1, "steps", -3), (10, 1.2, "swoosh_up", -2), (10, 1.5, "sparkle", -2),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -3), (11, 0.9, "steps", -3), (11, 1.4, "whoosh", -2),
 (12, 0.0, "pop", -2), (12, 0.2, "steps", -4), (12, 1.2, "steps", -4), (12, 0.6, "rumble", -6),
 (13, 0.0, "pop", -2), (13, 0.3, "zip", -1), (13, 0.5, "steps", -2), (13, 1.3, "steps", -2), (13, 2.0, "steps", -3),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 2.2, "heartbeat", -3), (14, 4.2, "heartbeat", -2), (14, 6.0, "heartbeat", -1),
 (15, 0.0, "whoosh", -1), (15, 0.1, "steps", -2), (15, 1.15, "tap", 0), (15, 1.4, "swoosh_up", -3), (15, 1.6, "glow", -2),
 (16, 0.42, "swoosh_up", -1), (16, 0.52, "pop", -1), (16, 1.1, "pop", -3), (16, 1.2, "drip", -4),
 (17, 0.3, "creak", -2), (17, 0.5, "twang", -2), (17, 1.0, "bigwhoosh", 1), (17, 1.0, "thud", 0), (17, 1.1, "sparkle", -2),
 (18, 0.0, "glow", -1), (18, 0.2, "swoosh_up", -1), (18, 0.6, "roofcreak", -3), (18, 1.15, "swoosh_up", 0), (18, 1.3, "rumble", -1), (18, 2.0, "gasp", -3),
 (19, 0.1, "roofcreak", -3), (19, 1.2, "boing", -2), (19, 1.25, "drip", -1), (19, 1.75, "bigwhoosh", -3),
 (20, 0.0, "bigwhoosh", -2), (20, 0.42, "thud", 2), (20, 0.44, "rumble", -1), (20, 0.72, "knock", -3),
 (21, 0.0, "rumble", -3), (21, 0.45, "swoosh_up", -2),
 (22, 0.0, "whoosh", -1), (22, 0.05, "steps", -2), (22, 0.7, "steps", -2), (22, 1.25, "skid", -3), (22, 1.5, "whoosh", -2),
 (23, 0.1, "roofcreak", -1), (23, 0.2, "rumble", -2), (23, 1.2, "heartbeat", -2), (23, 1.6, "bigwhoosh", 1), (23, 2.0, "rumble", 0),
 (24, 0.0, "heartbeat", -1), (24, 0.1, "rumble", -3), (24, 0.3, "gasp", -2), (24, 1.75, "glass", 2), (24, 1.75, "hiss", 0), (24, 1.85, "chime", -1),
 (25, 0.4, "chime", -8), (25, 0.5, "hiss", -9), (25, 1.5, "hiss", -9), (25, 1.2, "glass", -7),
 (26, 1.0, "pop", -4), (26, 1.35, "swoosh_up", -4), (26, 1.6, "sparkle", -3), (26, 2.2, "glass", -4),
 (27, 0.2, "glow", -3), (27, 0.9, "glass", -4), (27, 1.75, "tap", 0), (27, 2.1, "tap", 0), (27, 2.45, "tap", 0), (27, 2.8, "glass", -5),
 (28, 0.3, "hiss", -5), (28, 1.6, "glass", -2), (28, 1.7, "swoosh_up", -3), (28, 2.2, "sparkle", -4),
 (29, 0.0, "breath", 0), (29, 0.1, "rumble", -3), (29, 0.2, "steps", -3), (29, 1.0, "steps", -3), (29, 1.6, "steps", -3), (29, 2.5, "step", -2),
 (30, 0.2, "pop", -3), (30, 0.25, "whoosh", -4), (30, 1.2, "roofcreak", -2), (30, 1.6, "twang", -4),
 (31, 0.3, "roofcreak", -1), (31, 0.7, "rumble", -3), (31, 1.35, "thud", 2), (31, 1.36, "thunder", -2), (31, 1.4, "rumble", 1), (31, 1.7, "glass", -4), (31, 1.8, "gasp", -3), (31, 2.9, "rumble", -1), (31, 3.2, "creak", -5),
 (32, 0.2, "rustle", -2), (32, 0.5, "coins", -5), (32, 0.9, "tap", -2), (32, 1.2, "tap", -3), (32, 1.6, "rustle", -3), (32, 1.9, "tap", -2), (32, 2.48, "knock", 0), (32, 2.6, "boing", -5),
 (33, 0.3, "flap", -5), (33, 0.5, "chirp", -4), (33, 1.3, "roofcreak", -5), (33, 1.7, "chirp", -6), (33, 2.0, "glow", -7),
 (34, 0.1, "steps", -5), (34, 0.72, "thud", 0), (34, 0.74, "rumble", -5), (34, 1.0, "steps", -5),
 (35, 0.3, "thud", -1), (35, 0.3, "flap", -5), (35, 2.2, "thud", -2), (35, 4.1, "thud", -3),
 (36, 0.0, "zip", -1), (36, 0.05, "steps", -1), (36, 0.7, "steps", -1), (36, 1.3, "steps", -2), (36, 0.3, "gasp", -3),
 (37, 0.0, "door", 1), (37, 0.55, "thud", -1), (37, 0.57, "rumble", -4), (37, 0.75, "roofcreak", -4), (37, 1.3, "rustle", -3), (37, 2.1, "thud", -5),
 (38, 0.3, "glow", 0), (38, 1.0, "rustle", -2), (38, 1.0, "sparkle", -2), (38, 1.3, "swoosh_up", -3), (38, 2.0, "chime", -4), (38, 2.4, "glow", -4),
 (39, 0.0, "whoosh", 0), (39, 0.3, "boing", -2), (39, 0.35, "gasp", -2),
 (40, 0.14, "thud", 2), (40, 0.14, "bigwhoosh", 1), (40, 0.2, "glass", -1), (40, 0.3, "swoosh_up", 0), (40, 0.5, "sparkle", -2), (40, 1.3, "whoosh", -2), (40, 1.8, "sparkle", -5),
 (41, 0.1, "bigwhoosh", 0), (41, 0.62, "pop", -1), (41, 0.65, "swoosh_up", -2), (41, 1.5, "roofcreak", -1), (41, 1.75, "twang", -4), (41, 2.33, "thud", 2), (41, 2.35, "rumble", 1), (41, 2.5, "glass", -5),
 (42, 0.0, "bigwhoosh", -1), (42, 0.5, "swoosh_up", -3), (42, 2.3, "sparkle", -5),
 (43, 0.0, "pop", -3), (43, 0.15, "pop", -4), (43, 0.25, "pop", -4), (43, 0.35, "pop", -4), (43, 0.45, "pop", -4), (43, 0.5, "sparkle", -5),
 (44, 0.0, "ding", -2), (44, 0.3, "pop", -4), (44, 2.3, "whoosh", -5), (44, 2.9, "roofcreak", -3), (44, 3.2, "rumble", -3),
]
OUT += [list(a) for a in A]
# countdown: one tick per second, exactly when the ring changes number; a rising heartbeat under it
pk = Q["pick"]["line"]; n = int(Q["pick"].get("count", 5)); t0 = E.count_start - span(pk)[0]
for k in range(n): OUT.append([pk, round(t0 + k, 3), "tick", 2])
OUT.append([pk, round(t0 + n - 0.12, 3), "whoosh", -2])
# unlock stings: power-up on the name, tada on the power banner
for k, o in enumerate(Q["options"]):
    l = o["unlock"]; tn = quiz.word_time(E, l - 1, o.get("name_word"), 0.25); tp = quiz.word_time(E, l - 1, o.get("power_word"), 0.55)
    OUT += [[l, round(tn, 3), "powerup", 1], [l, round(tn, 3), "thud", -3], [l, round(tp, 3), "tada", 0]]
for c in OUT:
    if not isinstance(c[1], str) and c[1] > dur(c[0]) - 0.02: print("late cue", c, round(dur(c[0]), 2))
json.dump(OUT, open(os.path.join(here, "sfx.json"), "w")); print(len(OUT), "cues;", len(OUT) - 43 - len(CROWD), "action cues")
