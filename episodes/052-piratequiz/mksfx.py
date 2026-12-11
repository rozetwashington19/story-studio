# Episode 052: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.5, "splash", -3], [1, 1.0, "roofcreak", -2], [1, 1.7, "gasp", -2]]
INDOOR = {40}; CREAK = {7, 10, 13, 14, 15, 18, 22, 29, 36, 38}
for l in range(2, 45):
    OUT.append([l, 0.0, "roomtone" if l in INDOOR else "wind", -10 if l in INDOOR else -8])
    if l in CREAK: OUT.append([l, 0.3, "roofcreak", -6])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.1, "flap", -6), (3, 0.5, "creak", -5), (3, 1.0, "splash", -7),
 (4, 0.2, "swoosh_up", -6), (4, 0.65, "swoosh_up", -6), (4, 1.1, "swoosh_up", -6), (4, 1.6, "thud", -5), (4, 2.1, "tap", -3), (4, 2.6, "boing", -6),
 (5, 0.0, "drip", -2), (5, 0.3, "drip", -2), (5, 0.6, "splash", -5), (5, 0.9, "drip", -1), (5, 0.2, "woodsteps", -3), (5, 1.3, "rumble", -3), (5, 1.8, "gasp", -2),
 (6, 0.25, "splash", 2), (6, 0.27, "bigwhoosh", 1), (6, 0.3, "rumble", 1), (6, 0.9, "splash", -1), (6, 1.3, "gasp", -2), (6, 1.6, "roofcreak", -2),
 (7, 0.2, "rumble", -2), (7, 0.5, "heartbeat", -3), (7, 1.1, "thud", -2), (7, 2.0, "roofcreak", 0), (7, 2.5, "creak", -1), (7, 2.9, "gasp", -3),
 (8, 0.0, "heartbeat", -2), (8, 0.5, "rustle", -3), (8, 1.0, "gasp", -2), (8, 1.9, "roofcreak", -3),
 (9, 0.05, "rumble", -2), (9, "55%", "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.1, "woodsteps", -2), (10, 0.9, "thud", -3), (10, 1.3, "creak", -2),
 (11, 0.0, "pop", -2), (11, 0.2, "swoosh_up", -3), (11, 0.5, "rustle", -2), (11, 1.0, "rustle", -2), (11, 1.5, "rustle", -3),
 (12, 0.0, "pop", -2), (12, 0.2, "creak", -2), (12, 0.5, "glow", -2), (12, 1.1, "coins", -1), (12, 1.6, "sparkle", -4),
 (13, 0.0, "pop", -2), (13, 0.2, "zip", -1), (13, 0.5, "woodsteps", -2), (13, 1.2, "woodsteps", -2), (13, 1.9, "woodsteps", -3),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 2.2, "heartbeat", -3), (14, 4.2, "heartbeat", -2), (14, 6.0, "heartbeat", -1),
 (15, 0.0, "whoosh", -1), (15, 0.1, "woodsteps", -1), (15, 0.7, "woodsteps", -1), (15, 1.3, "woodsteps", -2), (15, 1.8, "thud", -3),
 (16, 0.6, "snap", -3), (16, 0.86, "hiss", -1), (16, 1.3, "hiss", -2), (16, 1.4, "woodsteps", -4), (16, 1.8, "hiss", -2),
 (17, 0.12, "impact", 1), (17, 0.13, "thunder", 1), (17, 0.2, "bigwhoosh", -1), (17, 0.8, "whoosh", -2), (17, 1.0, "thud", -2), (17, 1.5, "pop", -1), (17, 1.75, "boing", -2), (17, 2.1, "drip", -3),
 (18, 0.2, "bigwhoosh", -1), (18, 0.55, "thud", -1), (18, 0.9, "swoosh_up", -2), (18, 1.2, "gasp", -2), (18, 1.9, "snap", -1), (18, 2.0, "glow", -2), (18, 2.4, "buzz", -5),
 (19, 0.1, "creak", 0), (19, 0.5, "splash", -2), (19, 1.0, "twang", -2), (19, 1.2, "splash", -3), (19, 1.5, "glow", -3), (19, 2.1, "sparkle", -4),
 (20, 0.1, "whoosh", -1), (20, 0.6, "whoosh", 0), (20, 1.0, "bigwhoosh", 0), (20, 1.4, "bigwhoosh", 1), (20, 1.95, "swoosh_up", 1), (20, 2.3, "wind", -3), (20, 3.05, "ding", -2),
 (21, 0.35, "whoosh", -3), (21, 2.6, "crowd", -6),
 (22, 0.0, "whoosh", -2), (22, 0.2, "rustle", -1), (22, 0.7, "rustle", -1), (22, 1.2, "rustle", -1), (22, 1.7, "rustle", -1), (22, 2.2, "rustle", -2),
 (23, 0.2, "rustle", -2), (23, 0.8, "gasp", -4), (23, 1.5, "bigwhoosh", 0), (23, 1.81, "snap", 2), (23, 1.83, "thud", 1), (23, 2.1, "roofcreak", 1), (23, 2.6, "creak", 0),
 (24, 0.0, "bigwhoosh", -2), (24, 0.3, "gasp", -1), (24, 0.8, "whoosh", -2), (24, 1.4, "whoosh", -3),
 (25, 0.0, "rumble", -2), (25, 0.2, "splash", 0), (25, 0.6, "splash", 1), (25, 0.62, "boing", -3), (25, 1.4, "drip", -3), (25, 1.9, "glow", -3), (25, 2.3, "drip", -4),
 (26, 0.1, "swoosh_up", -2), (26, 0.5, "splash", -3), (26, 1.0, "glow", -3), (26, 1.6, "swoosh_up", -3), (26, 2.1, "sparkle", -4), (26, 1.3, "tap", -5), (26, 1.5, "tap", -5),
 (27, 0.3, "rumble", -1), (27, 0.5, "swoosh_up", 0), (27, 1.0, "splash", 0), (27, 1.33, "bigwhoosh", 1), (27, 1.6, "splash", 1), (27, 2.2, "rumble", -1), (27, 2.6, "splash", -2),
 (28, 0.4, "splash", -3), (28, 2.4, "drip", -5),
 (29, 0.1, "creak", 0), (29, 0.5, "woodsteps", -2), (29, 0.9, "creak", -1), (29, 1.3, "woodsteps", -2), (29, 1.8, "creak", -1),
 (30, 0.1, "glow", -3), (30, 0.45, "coins", -1), (30, 0.7, "swoosh_up", 0), (30, 1.0, "sparkle", -2), (30, 1.5, "coins", -3),
 (31, 0.2, "breath", 0), (31, 0.6, "breath", 0), (31, 1.05, "boing", -1), (31, 1.3, "whoosh", -1), (31, 1.9, "coins", 1), (31, 2.2, "coins", 0), (31, 2.5, "tap", -2), (31, 2.7, "coins", -1),
 (32, 0.4, "swoosh_up", -5), (32, 0.7, "swoosh_up", -5), (32, 1.0, "swoosh_up", -5), (32, 1.5, "glow", -1), (32, 2.1, "chime", -3),
 (33, 0.2, "rustle", -3), (33, 0.75, "ding", 0), (33, 0.8, "sparkle", -1), (33, 1.5, "glow", -1), (33, 2.0, "chime", -2), (33, 2.6, "sparkle", -3), (33, 3.0, "gasp", -4),
 (34, 0.2, "sparkle", -2), (34, 0.8, "chime", -4), (34, 1.2, "boing", -5), (34, 1.8, "splash", -2), (34, 2.4, "splash", -3), (34, 3.0, "splash", -4), (34, 2.6, "flap", -5),
 (35, 0.4, "whoosh", -3), (35, 1.5, "ding", -1), (35, 1.55, "sparkle", -2), (35, 2.9, "crowd", -7),
 (36, 0.0, "zip", -1), (36, 0.05, "woodsteps", -1), (36, 0.5, "woodsteps", -1), (36, 0.75, "swoosh_up", -1), (36, 1.3, "thud", 0), (36, 1.5, "knock", -3),
 (37, 0.3, "creak", -2), (37, 0.85, "thud", 0), (37, 1.2, "knock", -4), (37, 1.5, "heartbeat", -2), (37, 2.2, "glow", -2), (37, 2.5, "sparkle", -4),
 (38, 0.4, "rustle", -1), (38, 0.7, "creak", 0), (38, 1.0, "bigwhoosh", -1), (38, 1.9, "heartbeat", -2), (38, 2.4, "creak", -1), (38, 2.75, "pop", 0), (38, 3.0, "heartbeat", -2),
 (39, 0.1, "sparkle", -2), (39, 0.5, "boing", -4), (39, 1.0, "chirp", -3), (39, 1.6, "pop", -5),
 (40, 0.6, "boing", -4), (40, 1.0, "gasp", -2), (40, 1.49, "pop", 0), (40, 1.5, "sparkle", -1), (40, 2.2, "glow", -4), (40, 2.97, "pop", 0), (40, 3.0, "sparkle", -1), (40, 3.5, "chirp", -3),
 (41, 0.2, "gasp", 0), (41, 1.1, "tap", -2), (41, 1.45, "tap", -2), (41, 1.8, "tap", -2), (41, 1.3, "thud", -5), (41, 2.2, "splash", -4), (41, 2.5, "drip", -3), (41, 2.8, "drip", -3), (41, 3.05, "drip", -4),
 (42, 0.55, "pop", 0), (42, 0.6, "whoosh", -3), (42, 2.2, "sparkle", -5),
 (43, 0.0, "pop", -3), (43, 0.15, "pop", -4), (43, 0.25, "pop", -4), (43, 0.35, "pop", -4), (43, 0.45, "pop", -4), (43, 0.5, "sparkle", -5),
 (44, 0.0, "ding", -2), (44, 0.3, "pop", -4), (44, 0.9, "roofcreak", -4), (44, 1.6, "rumble", -4),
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
json.dump(OUT, open(os.path.join(here, "sfx.json"), "w")); print(len(OUT), "cues;", len(A), "action cues")
