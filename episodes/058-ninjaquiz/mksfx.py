# Episode 058: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
D = dur
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.4, "growl", 1], [1, 1.2, "bigwhoosh", -1], [1, 1.5, "gasp", -2], [1, 1.8, "growl", 0]]
for l in range(2, 45): OUT.append([l, 0.0, "wind", -9])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.1, "chirp", -6), (3, 0.3, "crowd", -9), (3, 0.5, "tap", -5), (3, 1.1, "tap", -5), (3, 1.3, "steps", -6), (3, 1.7, "chime", -7),
 (4, 0.1, "rustle", -2), (4, 0.65, "rustle", -3), (4, 1.2, "rustle", -3), (4, 1.75, "tap", -3), (4, 2.3, "swoosh_up", -6), (4, 2.8, "boing", -7),
 (5, 0.1, "rumble", 0), (5, 0.45, "thud", 0), (5, 0.8, "creak", 1), (5, 1.0, "thud", 1), (5, 1.4, "roofcreak", 1), (5, 1.9, "gasp", -2), (5, 2.3, "rumble", 0), (5, 2.6, "creak", 0),
 (6, 0.0, "rumble", 1), (6, 0.3, "impact", 2), (6, 0.32, "snap", 2), (6, 0.36, "bigwhoosh", 0), (6, 0.92, "thud", 2), (6, 0.95, "glass", -3), (6, 1.2, "growl", 1), (6, 1.5, "steps", -3), (6, 0.7, "gasp", -2),
 (7, 0.2, "rumble", -2), (7, 0.5, "heartbeat", -3), (7, 1.0, "growl", 1), (7, 1.6, "growl", -1), (7, 2.0, "thud", 0), (7, 2.3, "steps", -4), (7, 2.7, "thud", 0), (7, 3.0, "crowd", -6),
 (8, 0.2, "chirp", -6), (8, 0.6, "breath", -2), (8, 1.3, "thud", 1), (8, 1.35, "rumble", -1), (8, 2.2, "breath", -1), (8, 2.9, "whistle", -8), (8, 3.3, "growl", -4),
 (9, 0.05, "growl", -2), (9, "55%", "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.35, "whoosh", -2), (10, 0.6, "whoosh", -3), (10, 1.0, "tap", -1), (10, 1.6, "growl", -3),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -1), (11, 0.9, "steps", -1), (11, 1.4, "breath", -3), (11, 1.7, "steps", -2),
 (12, 0.0, "pop", -2), (12, 0.4, "zip", -2), (12, 0.5, "sparkle", -5), (12, 1.5, "swoosh_up", -3),
 (13, 0.0, "pop", -2), (13, 0.2, "zip", -1), (13, 0.4, "steps", -1), (13, 1.2, "steps", -2), (13, 1.8, "gasp", -3),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 2.2, "heartbeat", -3), (14, 3.0, "growl", -4), (14, 4.2, "heartbeat", -2), (14, 5.2, "tap", -3), (14, 6.0, "heartbeat", -1),
 # A
 (15, 0.0, "whoosh", -1), (15, 0.1, "steps", -1), (15, 0.9, "steps", -1), (15, 1.3, "growl", -2), (15, 1.7, "steps", -2),
 (16, 0.45, "swoosh_up", -1), (16, 0.69, "boing", 1), (16, 0.7, "tap", 1), (16, 1.1, "squeak", -3), (16, 1.6, "breath", 0), (16, 2.2, "growl", -3),
 (17, 0.3, "whoosh", -1), (17, 0.9, "whoosh", -1), (17, 1.4, "whoosh", 0), (17, 1.8, "whoosh", 0), (17, 2.1, "bigwhoosh", -1), (17, 2.4, "whoosh", 0), (17, 1.0, "rustle", -4),
 (18, 0.0, "bigwhoosh", 0), (18, 0.5, "bigwhoosh", 0), (18, 1.0, "bigwhoosh", 1), (18, 1.5, "bigwhoosh", 1), (18, 0.2, "wind", -1), (18, 1.2, "rumble", -1), (18, 1.9, "flap", -3),
 (19, 0.0, "wind", 1), (19, 0.1, "bigwhoosh", 1), (19, 0.6, "rumble", 0), (19, 1.2, "roofcreak", 1), (19, 1.5, "glass", -3), (19, 1.9, "snap", 0), (19, 2.3, "bigwhoosh", 1), (19, 2.5, "yelp", 1), (19, 3.0, "growl", 0), (19, 3.4, "bigwhoosh", 0), (19, 3.7, "whimper", 0),
 (20, 0.0, "bigwhoosh", 1), (20, 0.3, "whimper", 0), (20, 0.9, "swoosh_up", 0), (20, 1.3, "wind", -3), (20, 1.72, "ding", 0), (20, 1.76, "sparkle", -2), (20, 2.0, "boing", -6),
 (21, 0.4, "whoosh", -3), (21, 1.5, "whoosh", -4), (21, 2.6, "crowd", -5),
 # B
 (22, 0.0, "whoosh", -2), (22, 0.1, "steps", -1), (22, 0.8, "rustle", -3), (22, 1.3, "swoosh_up", -2), (22, 1.5, "breath", -2), (22, 1.9, "creak", 0), (22, 2.1, "growl", 0),
 (23, 0.1, "growl", 1), (23, 0.6, "bigwhoosh", 1), (23, 1.3, "gasp", 0), (23, 1.6, "bigwhoosh", 2), (23, 1.88, "impact", 2), (23, 1.9, "thud", 2), (23, 1.92, "pop", 2), (23, 2.2, "rumble", 0),
 (24, 0.12, "pop", 2), (24, 0.14, "sparkle", -1), (24, 0.8, "gasp", 0), (24, 1.2, "creak", -2), (24, 1.6, "growl", -2), (24, 2.3, "growl", 0),
 (25, 0.2, "growl", 0), (25, 0.9, "creak", 0), (25, 1.13, "bigwhoosh", 2), (25, 1.3, "pop", 2), (25, 1.32, "sparkle", -2), (25, 1.99, "pop", 2), (25, 2.02, "sparkle", -1), (25, 2.5, "boing", -5),
 (26, 0.1, "thud", 0), (26, 0.4, "thud", 0), (26, 0.6, "growl", 1), (26, 0.9, "pop", 1), (26, 1.2, "bigwhoosh", 1), (26, 1.35, "impact", 2), (26, 1.36, "thud", 2), (26, 1.38, "boing", 0), (26, 1.9, "gasp", 1), (26, 2.15, "yelp", 2),
 (27, 0.0, "yelp", 1), (27, 0.15, "pop", 0), (27, 0.25, "thud", 1), (27, 0.74, "thud", 1), (27, 1.23, "thud", 0), (27, 0.5, "whimper", 1), (27, 1.1, "whimper", 0), (27, 1.6, "whimper", -1),
 (28, 0.4, "whoosh", -3), (28, 2.9, "breath", -3),
 # C
 (29, 0.0, "whoosh", -2), (29, 0.5, "swoosh_up", -1), (29, 0.9, "bigwhoosh", 0), (29, 1.3, "whoosh", -2), (29, 1.8, "growl", -3),
 (30, 0.22, "boing", 2), (30, 0.24, "tap", 1), (30, 0.3, "rustle", -1), (30, 0.6, "squeak", -2), (30, 1.0, "growl", -4), (30, 1.5, "tap", -3), (30, 1.85, "tap", -3), (30, 2.2, "gasp", -1),
 (31, 0.2, "swoosh_up", -1), (31, 0.62, "snap", 1), (31, 0.7, "munch", 2), (31, 1.0, "munch", 1), (31, 1.3, "growl", -1), (31, 1.7, "thud", 0), (31, 2.0, "drip", 0), (31, 2.2, "growl", -2),
 (32, 0.1, "tap", -2), (32, 0.4, "tap", -2), (32, 0.7, "tap", -2), (32, 1.0, "tap", -2), (32, 1.3, "heartbeat", -1), (32, 1.8, "gasp", 0), (32, 2.11, "snap", 2), (32, 2.12, "bigpop", 2), (32, 2.14, "impact", 0), (32, 2.3, "glow", 0),
 (33, 0.1, "glow", -1), (33, 0.4, "pop", -1), (33, 0.55, "pop", -2), (33, 0.7, "pop", -1), (33, 0.85, "pop", -2), (33, 1.0, "pop", -1), (33, 1.3, "crowd", -3), (33, 1.8, "boing", -6), (33, 2.1, "sparkle", -3),
 (34, 0.2, "breath", 0), (34, 0.43, "crowd", 2), (34, 0.44, "impact", 0), (34, 0.5, "bark", -1), (34, 1.0, "gasp", 1), (34, 1.5, "whimper", 0), (34, 1.9, "creak", 0), (34, 2.2, "bigwhoosh", 0), (34, 2.6, "impact", 2), (34, 2.62, "thud", 2), (34, 2.7, "rumble", 0),
 (35, 0.35, "pop", -1), (35, 0.63, "pop", -1), (35, 0.91, "pop", -1), (35, 1.19, "pop", -1), (35, 2.8, "crowd", -4),
 # D
 (36, 0.0, "zip", -1), (36, 0.05, "steps", -1), (36, 0.35, "swoosh_up", -1), (36, 0.8, "rustle", -2), (36, 1.15, "whoosh", -2), (36, 1.4, "thud", 1), (36, 1.45, "rustle", 0), (36, 1.8, "creak", -3),
 (37, 0.2, "heartbeat", -1), (37, 0.6, "rustle", -5), (37, 0.99, "thud", 1), (37, 1.0, "rumble", -2), (37, 1.4, "heartbeat", -1), (37, 1.71, "thud", 2), (37, 1.9, "glow", -2), (37, 2.4, "sparkle", -3), (37, 2.8, "heartbeat", 0),
 (38, 0.12, "swoosh_up", 0), (38, 0.2, "rustle", 0), (38, 0.6, "gasp", 0), (38, 0.9, "breath", 1), (38, 1.26, "growl", 2), (38, 1.3, "rumble", 1), (38, 1.6, "growl", 2), (38, 2.0, "growl", 1),
 (39, 0.0, "growl", 2), (39, 0.42, "glow", 1), (39, 0.45, "zip", 1), (39, 0.5, "swoosh_up", 0), (39, 0.7, "sparkle", 0), (39, 0.95, "pop", 0), (39, 1.0, "squeak", 2), (39, 1.4, "squeak", 1), (39, 1.8, "squeak", 2), (39, 2.2, "squeak", 0),
 (40, 0.3, "boing", -5), (40, 0.6, "squeak", 0), (40, 1.1, "tap", 0), (40, 1.2, "squeak", 1), (40, 1.46, "tap", 0), (40, 1.7, "squeak", 0), (40, 1.82, "tap", 0), (40, 2.18, "tap", 0), (40, 2.3, "squeak", 1),
 (41, 0.1, "steps", -4), (41, 0.3, "breath", -1), (41, 0.8, "swoosh_up", -3), (41, 1.0, "ding", -1), (41, 1.05, "squeak", 0), (41, 1.5, "chime", -4), (41, 1.8, "squeak", -1), (41, 2.1, "squeak", -2),
 (42, 0.4, "whoosh", -3), (42, 1.6, "squeak", -2), (42, 2.6, "squeak", -3), (42, 3.0, "tap", -4),
 (43, 0.0, "pop", -3), (43, 0.15, "pop", -4), (43, 0.25, "pop", -4), (43, 0.35, "pop", -4), (43, 0.45, "pop", -4), (43, 0.5, "sparkle", -5), (43, 1.2, "chime", -6),
 (44, 0.0, "ding", -2), (44, 0.3, "pop", -4), (44, 0.9, "growl", -3), (44, 1.6, "rumble", -4),
]
OUT += [list(a) for a in A]
pk = Q["pick"]["line"]; n = int(Q["pick"].get("count", 5)); t0 = E.count_start - span(pk)[0]
for k in range(n): OUT.append([pk, round(t0 + k, 3), "tick", 2])
OUT.append([pk, round(t0 + n - 0.12, 3), "whoosh", -2])
for k, o in enumerate(Q["options"]):
    l = o["unlock"]; tn = quiz.word_time(E, l - 1, o.get("name_word"), 0.25); tp = quiz.word_time(E, l - 1, o.get("power_word"), 0.55)
    OUT += [[l, round(tn, 3), "powerup", 1], [l, round(tn, 3), "thud", -3], [l, round(tp, 3), "tada", 0]]
    print("unlock", l, round(tn, 2), round(tp, 2), round(dur(l), 2))
bad = 0
for c in OUT:
    if not isinstance(c[1], str) and c[1] > dur(c[0]) - 0.02: print("late cue", c, round(dur(c[0]), 2)); bad += 1
json.dump(OUT, open(os.path.join(here, "sfx.json"), "w")); print(len(OUT), "cues;", len(A), "action cues; late", bad)
