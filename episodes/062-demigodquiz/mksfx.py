# Episode 062: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.4, "growl", 1], [1, 1.0, "bigwhoosh", -1], [1, 1.5, "gasp", -2], [1, 1.9, "growl", 0]]
for l in range(2, 45): OUT.append([l, 0.0, "wind", -9])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.1, "chirp", -6), (3, 0.3, "crowd", -8), (3, 0.6, "steps", -6), (3, 1.4, "flap", -6), (3, 1.9, "chime", -7),
 (4, 0.1, "crowd", -9), (4, 0.4, "tap", -3), (4, 0.8, "munch", -2), (4, 1.3, "swoosh_up", -6), (4, 1.7, "boing", -7),
 (5, 0.05, "rumble", 0), (5, 0.1, "splash", -1), (5, 0.5, "splash", 0), (5, 0.9, "splash", 0), (5, 1.35, "gasp", -2), (5, 1.6, "rumble", 0), (5, 1.9, "splash", -2),
 (6, 0.0, "rumble", 1), (6, 0.05, "splash", 2), (6, 0.4, "growl", 1), (6, 0.72, "thud", 1), (6, 0.75, "splash", 1), (6, 1.43, "thud", 1), (6, 1.45, "splash", 1), (6, 1.0, "gasp", -2), (6, 1.6, "steps", -3), (6, 2.14, "thud", 2),
 (7, 0.1, "rustle", 0), (7, 0.4, "growl", -1), (7, 0.9, "steps", -2), (7, 1.35, "glow", 1), (7, 1.5, "zip", 0), (7, 1.69, "snap", 2), (7, 1.7, "thud", 1), (7, 2.1, "creak", 0), (7, 2.4, "heartbeat", -2),
 (8, 0.2, "chirp", -6), (8, 0.5, "flap", -4), (8, 0.9, "rustle", -4), (8, 1.3, "thud", 1), (8, 1.35, "rumble", -1), (8, 2.2, "flap", -4), (8, 2.8, "growl", -3), (8, 3.2, "heartbeat", -2),
 (9, 0.05, "growl", -2), (9, "55%", "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.5, "rustle", -2), (10, 1.0, "whoosh", -3), (10, 1.33, "bigwhoosh", -1), (10, 1.5, "tap", -3), (10, 2.2, "growl", -3),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -1), (11, 0.9, "steps", -1), (11, 1.4, "breath", -3), (11, 1.7, "steps", -2),
 (12, 0.0, "pop", -2), (12, 0.1, "steps", -2), (12, 0.85, "twang", 0), (12, 1.2, "chime", -1), (12, 1.4, "glow", -2),
 (13, 0.0, "pop", -2), (13, 0.2, "zip", -1), (13, 0.4, "steps", -1), (13, 1.2, "steps", -1), (13, 1.9, "gasp", -3), (13, 2.2, "steps", -2),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 2.2, "heartbeat", -3), (14, 3.0, "growl", -4), (14, 4.2, "heartbeat", -2), (14, 5.2, "rustle", -3), (14, 6.0, "heartbeat", -1),
 # A
 (15, 0.0, "whoosh", -1), (15, 0.3, "bigwhoosh", -1), (15, 0.9, "tap", -2), (15, 1.4, "bigwhoosh", -1), (15, 1.9, "growl", -3),
 (16, 0.2, "boing", 1), (16, 0.22, "tap", 1), (16, 0.6, "tap", 0), (16, 0.62, "boing", -1), (16, 1.0, "tap", 0), (16, 1.35, "growl", 0), (16, 1.7, "rumble", -1), (16, 2.0, "glow", 1),
 (17, 0.1, "glow", 0), (17, 0.3, "creak", 1), (17, 0.8, "roofcreak", 0), (17, 1.2, "gasp", 0), (17, 1.5, "creak", 1), (17, 1.9, "thud", 0), (17, 2.3, "heartbeat", 0),
 (18, 0.1, "heartbeat", 0), (18, 0.7, "breath", 0), (18, 1.1, "growl", -2), (18, 1.5, "glow", 0), (18, 1.9, "swoosh_up", -1),
 (19, 0.1, "glow", 1), (19, 0.6, "sparkle", -1), (19, 1.0, "zip", 1), (19, 1.05, "bigwhoosh", 0), (19, 1.6, "growl", 0), (19, 2.1, "snap", 2), (19, 2.13, "impact", 1), (19, 2.2, "creak", 1), (19, 2.6, "rumble", -1), (19, 2.9, "thud", 0),
 (20, 0.2, "flap", 0), (20, 0.6, "flap", -1), (20, 1.0, "squeak", -2), (20, 1.3, "flap", 0), (20, 1.7, "tap", -1), (20, 2.1, "flap", -1), (20, 2.5, "squeak", 0), (20, 2.9, "squeak", -1), (20, 3.1, "tap", -2),
 (21, 0.4, "whoosh", -3), (21, 1.7, "whoosh", -4), (21, 3.0, "squeak", -4),
 # B
 (22, 0.0, "whoosh", -2), (22, 0.1, "steps", -1), (22, 0.8, "steps", -1), (22, 1.35, "tap", 0), (22, 1.5, "gasp", -1), (22, 1.9, "thud", 0), (22, 2.2, "growl", 0),
 (23, 0.2, "thud", 1), (23, 1.0, "thud", 2), (23, 1.02, "rumble", 0), (23, 1.4, "growl", 1), (23, 1.9, "heartbeat", 0), (23, 2.5, "breath", 0), (23, 2.9, "heartbeat", 0),
 (24, 0.05, "glow", 1), (24, 0.3, "zip", 0), (24, 0.8, "sparkle", -2), (24, 1.3, "heartbeat", 0), (24, 1.9, "chirp", -4), (24, 2.3, "boing", -6),
 (25, 0.2, "swoosh_up", -3), (25, 0.5, "glow", 0), (25, 0.9, "sparkle", -1), (25, 1.5, "chime", -2), (25, 1.9, "gasp", -2),
 (26, 0.3, "swoosh_up", 0), (26, 0.55, "impact", 2), (26, 0.57, "bigwhoosh", 2), (26, 0.6, "glow", 2), (26, 0.9, "sparkle", 0), (26, 1.2, "yelp", 1), (26, 1.6, "rumble", -1), (26, 1.9, "chime", -2),
 (27, 0.1, "whimper", 1), (27, 0.5, "thud", 0), (27, 0.9, "whimper", 0), (27, 1.4, "thud", 1), (27, 1.9, "thud", 1), (27, 2.3, "creak", 0), (27, 2.5, "yelp", 2), (27, 2.7, "bigwhoosh", 1), (27, 3.0, "splash", 2), (27, 3.02, "impact", 1), (27, 3.3, "splash", 0), (27, 3.7, "drip", -1),
 (28, 0.4, "whoosh", -3), (28, 1.3, "glow", -2), (28, 2.9, "sparkle", -4),
 # C
 (29, 0.0, "whoosh", -2), (29, 0.1, "steps", -1), (29, 0.9, "twang", 1), (29, 1.3, "chime", -1), (29, 1.6, "glow", -2), (29, 2.0, "growl", -3),
 (30, 0.1, "twang", 2), (30, 0.4, "bleat", 1), (30, 0.8, "twang", 1), (30, 1.1, "bleat", 0), (30, 1.45, "yelp", 0), (30, 1.8, "twang", 0), (30, 2.1, "whimper", 0),
 (31, 0.1, "twang", 0), (31, 0.3, "chime", 0), (31, 0.6, "rustle", 0), (31, 0.9, "chime", -1), (31, 1.2, "boing", -3),
 (32, 0.2, "tap", 1), (32, 0.59, "thud", 1), (32, 0.98, "thud", 1), (32, 1.2, "twang", 0), (32, 1.37, "thud", 1), (32, 1.76, "thud", 2), (32, 2.0, "chime", 0), (32, 2.16, "thud", 2), (32, 2.55, "thud", 2), (32, 2.7, "yelp", 0), (32, 2.94, "thud", 2),
 (33, 0.1, "twang", 1), (33, 0.3, "twang", 0), (33, 0.5, "twang", 1), (33, 0.7, "chime", 0), (33, 0.9, "twang", 0), (33, 1.2, "woodsteps", 1), (33, 1.7, "woodsteps", 1), (33, 2.2, "yelp", 1), (33, 2.4, "bigwhoosh", 0), (33, 2.68, "splash", 2), (33, 2.7, "impact", 0),
 (34, 0.1, "drip", 0), (34, 0.4, "splash", -3), (34, 0.7, "squeak", -1), (34, 1.1, "chime", -1), (34, 1.5, "tap", -2),
 (35, 0.4, "whoosh", -3), (35, 1.3, "twang", 0), (35, 1.5, "chime", -1), (35, 3.0, "chime", -4),
 # D
 (36, 0.0, "zip", -1), (36, 0.05, "steps", -1), (36, 0.95, "swoosh_up", 0), (36, 1.3, "whoosh", -1), (36, 1.62, "thud", 1), (36, 1.7, "boing", -1), (36, 2.0, "creak", 0), (36, 2.3, "knock", -1),
 (37, 0.1, "creak", 0), (37, 0.4, "creak", 1), (37, 0.9, "thud", 1), (37, 1.15, "thud", 2), (37, 1.3, "gasp", 0), (37, 1.5, "rumble", 0), (37, 1.9, "rumble", 0),
 (38, 0.0, "rumble", 0), (38, 0.3, "thud", 1), (38, 0.55, "thud", 1), (38, 0.75, "thud", 1), (38, 0.95, "thud", 1), (38, 1.1, "thud", 2), (38, 1.35, "bigwhoosh", 0), (38, 1.6, "glass", -1), (38, 1.65, "yelp", 0), (38, 2.05, "snap", 0), (38, 2.1, "glass", -1), (38, 2.4, "gasp", 0), (38, 2.7, "rumble", 1), (38, 3.1, "bigwhoosh", 1), (38, 3.4, "rumble", 2),
 (39, 0.0, "rumble", 1), (39, 0.42, "impact", 2), (39, 0.43, "snap", 2), (39, 0.45, "boing", 1), (39, 0.6, "yelp", 2), (39, 0.9, "bigwhoosh", 1), (39, 1.14, "splash", 2), (39, 1.16, "thud", 1), (39, 1.5, "splash", 0),
 (40, 0.1, "creak", 0), (40, 0.3, "rustle", 0), (40, 0.7, "tap", 0), (40, 1.1, "thud", 0), (40, 1.2, "whimper", -1), (40, 1.5, "creak", 0), (40, 1.75, "swoosh_up", 0), (40, 2.26, "ding", 1), (40, 2.3, "sparkle", 0), (40, 2.8, "boing", -4),
 (41, 0.0, "crowd", 1), (41, 0.2, "steps", 0), (41, 0.6, "tada", -3), (41, 1.0, "crowd", 1), (41, 1.5, "splash", -4), (41, 2.0, "crowd", 0), (41, 2.6, "boing", -5), (41, 3.0, "crowd", -1), (41, 3.3, "chime", -3),
 (42, 0.4, "whoosh", -3), (42, 1.1, "ding", -2), (42, 2.2, "ding", -3), (42, 3.3, "ding", -4), (42, 2.8, "crowd", -5),
 (43, 0.0, "pop", -3), (43, 0.15, "pop", -4), (43, 0.25, "pop", -4), (43, 0.35, "pop", -4), (43, 0.45, "pop", -4), (43, 0.5, "sparkle", -5),
 (44, 0.0, "ding", -2), (44, 0.3, "pop", -4), (44, 0.9, "growl", -3), (44, 1.6, "rumble", -4), (44, 2.6, "glow", -2),
]
OUT += [list(a) for a in A]
pk = Q["pick"]["line"]; n = int(Q["pick"].get("count", 5)); t0 = E.count_start - span(pk)[0]
for k in range(n): OUT.append([pk, round(t0 + k, 3), "tick", 2])
OUT.append([pk, round(t0 + n - 0.12, 3), "whoosh", -2])
for k, o in enumerate(Q["options"]):
    l = o["unlock"]; tn = quiz.word_time(E, l - 1, o.get("name_word"), 0.25); tp = quiz.word_time(E, l - 1, o.get("power_word"), 0.55)
    OUT += [[l, round(tn, 3), "powerup", 1], [l, round(tn, 3), "thud", -3], [l, round(tp, 3), "tada", 0]]
    print("unlock", l, round(tn, 2), round(tp, 2), round(dur(l), 2))
bad = 0; keep = []
for c in OUT:
    if not isinstance(c[1], str) and c[1] > dur(c[0]) - 0.02: print("late cue dropped", c, round(dur(c[0]), 2)); bad += 1
    else: keep.append(c)
json.dump(keep, open(os.path.join(here, "sfx.json"), "w")); print(len(keep), "cues;", len(A), "action cues; late", bad)
