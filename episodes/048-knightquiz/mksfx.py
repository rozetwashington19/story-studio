# Episode 048: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.6, "bigwhoosh", -3], [1, 1.2, "roofcreak", -3], [1, 1.6, "gasp", -2]]
INDOOR = {37}; CROWD = {3, 5, 6, 7, 10, 11, 12, 13, 29}
for l in range(2, 45):
    OUT.append([l, 0.0, "roomtone" if l in INDOOR else "wind", -10 if l in INDOOR else -8])
    if l in CROWD: OUT.append([l, 0.0, "crowd", -7])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.2, "flap", -6), (3, 1.3, "steps", -2), (3, 1.4, "thud", -5), (3, 1.9, "steps", -2), (3, 2.2, "whoosh", -4),
 (4, 0.2, "splash", -6), (4, 0.9, "thud", -4), (4, 1.4, "rustle", -4), (4, "70%", "boing", -6),
 (5, 0.1, "bigwhoosh", 0), (5, 0.4, "flap", -2), (5, 0.9, "flap", -2), (5, 1.4, "flap", -3), (5, 1.6, "gasp", -2),
 (6, 0.2, "flap", -1), (6, 0.7, "flap", -1), (6, 1.35, "thud", 2), (6, 1.36, "rumble", 1), (6, 1.5, "gasp", -3),
 (7, 0.2, "rumble", -2), (7, 0.4, "heartbeat", -3), (7, 1.4, "hiss", -2), (7, 2.0, "hiss", -3), (7, 2.6, "roofcreak", -4),
 (8, 0.0, "heartbeat", -2), (8, 0.6, "hiss", -4), (8, 1.5, "gasp", -2),
 (9, 0.05, "rumble", -2), (9, "55%", "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.1, "steps", -3), (10, 1.0, "creak", -2), (10, 1.3, "swoosh_up", -2),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -3), (11, 0.8, "steps", -3), (11, 1.4, "steps", -3),
 (12, 0.0, "pop", -2), (12, 0.2, "steps", -3), (12, 1.0, "whoosh", -2), (12, 1.4, "thud", -3),
 (13, 0.0, "pop", -2), (13, 0.2, "zip", -1), (13, 0.5, "steps", -2), (13, 1.3, "steps", -2), (13, 1.9, "steps", -3),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 2.2, "heartbeat", -3), (14, 4.2, "heartbeat", -2), (14, 6.0, "heartbeat", -1),
 (15, 0.0, "whoosh", -1), (15, 0.1, "steps", -2), (15, 0.7, "swoosh_up", -2), (15, 1.05, "thud", -2), (15, 1.4, "boing", -5), (15, 1.8, "steps", -3),
 (16, 0.0, "steps", 0), (16, 0.4, "steps", 0), (16, 0.8, "steps", 0), (16, 1.2, "steps", 0), (16, 0.6, "bigwhoosh", -3),
 (17, 0.0, "steps", -1), (17, 0.4, "steps", -1), (17, 0.6, "whoosh", -1), (17, 0.75, "snap", 2), (17, 0.78, "thud", 0), (17, 1.2, "twang", -4), (17, 2.2, "boing", -5),
 (18, 0.2, "wind", -4), (18, 0.6, "rumble", -2), (18, 1.6, "thunder", 1), (18, 1.62, "impact", -3), (18, 1.7, "buzz", -2), (18, 2.2, "sparkle", -3),
 (19, 0.0, "buzz", -4), (19, 0.6, "sparkle", -3), (19, 1.2, "swoosh_up", -4), (19, 1.8, "buzz", -5),
 (20, 0.3, "swoosh_up", -2), (20, 0.55, "thunder", 0), (20, 0.58, "buzz", 0), (20, 1.0, "gasp", -3), (20, 1.6, "flap", -1), (20, 2.1, "flap", -2), (20, 2.6, "flap", -3),
 (21, 0.0, "buzz", -5), (21, 1.1, "thunder", -5), (21, 2.2, "thunder", -6),
 (22, 0.0, "whoosh", -1), (22, 0.1, "steps", -2), (22, 0.7, "steps", -2), (22, 1.3, "steps", -2), (22, 2.0, "skid", -3),
 (23, 0.2, "roofcreak", -2), (23, 0.5, "breath", 0), (23, 1.4, "rumble", -2), (23, 1.9, "heartbeat", -2),
 (24, 0.0, "bigwhoosh", 1), (24, 0.1, "hiss", 0), (24, 0.8, "rumble", -2), (24, 1.4, "creak", -2), (24, 2.0, "snap", -1),
 (25, 0.0, "hiss", -3), (25, 0.6, "glow", -1), (25, 1.2, "chime", -2), (25, 1.8, "sparkle", -3),
 (26, 0.0, "hiss", -5), (26, 0.4, "boing", -5), (26, 1.4, "sparkle", -6),
 (27, 0.2, "hiss", -6), (27, 0.9, "knock", -4), (27, 1.4, "knock", -4), (27, 2.0, "boing", -3), (27, 2.6, "pop", -4),
 (29, 0.1, "woodsteps", -2), (29, 0.7, "woodsteps", -2), (29, 1.4, "woodsteps", -2), (29, 2.1, "woodsteps", -2),
 (30, 0.3, "swoosh_up", -1), (30, 0.6, "bigwhoosh", -2), (30, 1.6, "thud", -1),
 (31, 0.2, "roofcreak", -2), (31, 0.5, "thud", 0), (31, 1.0, "thud", 0), (31, 1.3, "whoosh", -1), (31, 1.8, "whoosh", -1), (31, 2.2, "bigwhoosh", 1), (31, 2.3, "rumble", 0), (31, 2.4, "flap", 0),
 (32, 0.0, "wind", -2), (32, 0.3, "flap", -3), (32, 0.9, "flap", -3), (32, 1.5, "flap", -3), (32, 0.8, "gasp", -4),
 (33, 0.0, "wind", -6), (33, 0.8, "rumble", -6), (33, 1.4, "rumble", -6),
 (34, 0.3, "tap", -4), (34, 0.7, "tap", -4), (34, 1.4, "rumble", -6), (34, 1.8, "chime", -6),
 (35, 0.0, "flap", -3), (35, 0.6, "sparkle", -4),
 (36, 0.0, "zip", -1), (36, 0.05, "steps", -1), (36, 0.6, "steps", -1), (36, 1.1, "steps", -2), (36, 0.3, "rumble", -4),
 (37, 0.0, "rustle", 0), (37, 0.6, "thud", -1), (37, 1.4, "creak", -3), (37, 2.2, "knock", -3),
 (38, 0.3, "rumble", -2), (38, 0.8, "rustle", 0), (38, 1.0, "snap", 0), (38, 1.2, "bigwhoosh", -1),
 (39, 0.2, "hiss", -5), (39, 0.9, "hiss", -5), (39, 1.2, "glow", -2), (39, 1.6, "sparkle", -3),
 (40, 0.2, "sparkle", -3), (40, 1.0, "glow", -4), (40, 1.9, "chime", -3), (40, 2.2, "gasp", -4),
 (41, 0.2, "whoosh", -3), (41, 0.6, "steps", -4), (41, 1.0, "steps", -4), (41, 1.5, "rustle", -4), (41, 2.1, "boing", -5), (41, 2.65, "bigwhoosh", 2), (41, 2.66, "impact", -2), (41, 2.8, "rumble", 0),
 (42, 0.3, "sparkle", -4), (42, 1.2, "glow", -5),
 (43, 0.0, "pop", -3), (43, 0.15, "pop", -4), (43, 0.25, "pop", -4), (43, 0.35, "pop", -4), (43, 0.45, "pop", -4), (43, 0.5, "sparkle", -5),
 (44, 0.0, "ding", -2), (44, 0.3, "pop", -4), (44, 0.8, "roofcreak", -4),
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
