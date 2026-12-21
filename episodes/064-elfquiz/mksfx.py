# Episode 064: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.4, "growl", 1], [1, 1.0, "bigwhoosh", -1], [1, 1.5, "gasp", -2], [1, 1.9, "growl", 0]]
for l in range(2, 45): OUT.append([l, 0.0, "wind", -9])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.1, "crowd", -8), (3, 0.5, "steps", -6), (3, 0.9, "chime", -6), (3, 1.4, "coins", -6),
 (4, 0.1, "rustle", -1), (4, 0.45, "sparkle", -3), (4, 0.6, "rustle", -2), (4, 0.9, "steps", -5), (4, 1.6, "boing", -7),
 (5, 0.05, "rumble", 0), (5, 0.6, "coins", -4), (5, 1.0, "rumble", 0), (5, 1.5, "creak", -2), (5, 2.3, "gasp", -2), (5, 2.6, "rumble", 0), (5, 2.9, "heartbeat", -2),
 (6, 0.0, "rumble", 1), (6, 0.3, "growl", 1), (6, 0.72, "thud", 1), (6, 1.0, "gasp", -2), (6, 1.43, "thud", 1), (6, 1.6, "steps", -3), (6, 2.0, "growl", 0),
 (7, 0.3, "bigwhoosh", 0), (7, 0.62, "impact", 1), (7, 0.64, "thud", 2), (7, 0.68, "glass", -3), (7, 0.9, "rumble", 0), (7, 1.4, "growl", 0), (7, 1.9, "heartbeat", -2),
 (8, 0.2, "breath", 0), (8, 0.9, "coins", -5), (8, 1.3, "thud", 1), (8, 1.35, "rumble", -1), (8, 1.6, "breath", 0), (8, 2.2, "chime", -6), (8, 2.6, "breath", 0),
 (9, 0.05, "growl", -2), (9, "55%", "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.4, "rustle", -1), (10, 0.9, "tap", -2), (10, 1.33, "bigwhoosh", -1), (10, 1.5, "whoosh", -3), (10, 2.3, "growl", -3),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -1), (11, 0.7, "steps", -1), (11, 1.2, "skid", -4), (11, 1.5, "whoosh", -3), (11, 2.0, "breath", -3),
 (12, 0.0, "pop", -2), (12, 0.1, "steps", -2), (12, 0.9, "rustle", -1), (12, 1.2, "glow", -1), (12, 1.5, "chime", -1), (12, 1.9, "sparkle", -2),
 (13, 0.0, "pop", -2), (13, 0.2, "zip", -1), (13, 0.4, "steps", -1), (13, 1.3, "swoosh_up", 0), (13, 1.9, "thud", 0), (13, 2.2, "knock", -1), (13, 2.5, "squeak", -3),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 1.5, "breath", -2), (14, 2.2, "heartbeat", -3), (14, 3.0, "growl", -4), (14, 4.2, "heartbeat", -2), (14, 5.2, "breath", -2), (14, 6.0, "heartbeat", -1),
 # A
 (15, 0.3, "whoosh", -1), (15, 0.32, "bigwhoosh", -2), (15, 1.62, "tap", 1), (15, 1.64, "boing", -1), (15, 1.9, "growl", -2),
 (16, 0.1, "boing", -4), (16, 0.5, "growl", 0), (16, 0.95, "rumble", 0), (16, 1.2, "rustle", 0), (16, 1.6, "creak", 0), (16, 2.0, "swoosh_up", 0), (16, 2.5, "growl", 1), (16, 2.72, "bigwhoosh", 2),
 (17, 0.0, "bigwhoosh", 0), (17, 0.2, "rumble", 0), (17, 0.3, "gasp", 0), (17, 1.3, "heartbeat", 0), (17, 1.9, "sparkle", -1), (17, 2.1, "glow", 0),
 (18, 0.25, "glow", 1), (18, 0.3, "inflate", 0), (18, 0.7, "sparkle", 0), (18, 1.1, "chime", -1), (18, 1.5, "whoosh", -3), (18, 2.2, "boing", -5), (18, 2.7, "thud", -3),
 (19, 0.4, "breath", 0), (19, 0.87, "munch", 2), (19, 1.2, "chime", -2), (19, 1.5, "munch", 1), (19, 1.9, "munch", 1), (19, 2.3, "munch", 1), (19, 2.6, "munch", 0),
 (20, 0.38, "thud", 2), (20, 0.4, "rumble", 0), (20, 0.7, "creak", 0), (20, 1.15, "raspberry", 1), (20, 1.4, "boing", -5), (20, 1.7, "breath", -1),
 (21, 0.4, "whoosh", -3), (21, 1.3, "sparkle", -2), (21, 2.6, "crowd", -5), (21, 2.9, "chime", -4),
 # B
 (22, 0.05, "steps", -1), (22, 0.5, "steps", -1), (22, 0.72, "thud", 1), (22, 0.95, "skid", -3), (22, 1.1, "whoosh", -2), (22, 1.43, "thud", 1), (22, 2.14, "thud", 2), (22, 2.2, "growl", 0),
 (23, 0.2, "creak", 0), (23, 0.5, "swoosh_up", 0), (23, 1.0, "rumble", 0), (23, 1.2, "gasp", 0), (23, 1.7, "growl", 0), (23, 2.0, "bigwhoosh", 0), (23, 2.3, "heartbeat", 0),
 (24, 0.1, "heartbeat", 0), (24, 0.4, "breath", 0), (24, 1.0, "heartbeat", 0), (24, 1.3, "bigwhoosh", 0), (24, 1.6, "glow", 0), (24, 2.1, "sparkle", -1),
 (25, 0.05, "glow", 1), (25, 0.15, "ding", -2), (25, 0.6, "chime", -1), (25, 1.25, "swoosh_up", 1), (25, 1.5, "creak", 0), (25, 1.9, "yelp", 0), (25, 2.3, "glow", 0), (25, 2.7, "whimper", 0),
 (26, 0.1, "swoosh_up", 0), (26, 0.5, "whimper", 0), (26, 1.2, "yelp", 0), (26, 1.6, "whoosh", -2), (26, 2.0, "chime", -2), (26, 2.2, "whimper", -1),
 (27, 0.1, "glow", 0), (27, 0.3, "creak", 0), (27, 0.6, "coins", -2), (27, 0.9, "swoosh_up", -1), (27, 1.3, "coins", -3), (27, 1.7, "breath", 1), (27, 2.2, "chime", -3), (27, 2.6, "breath", 1),
 (28, 0.4, "whoosh", -3), (28, 1.3, "glow", -2), (28, 2.6, "crowd", -5), (28, 2.9, "chime", -4),
 # C
 (29, 0.05, "steps", -1), (29, 0.5, "steps", -1), (29, 0.72, "thud", 0), (29, 0.9, "rustle", 0), (29, 1.1, "glow", 0), (29, 1.43, "thud", 0), (29, 1.5, "chime", -1), (29, 2.14, "thud", 1),
 (30, 0.2, "rustle", 0), (30, 0.8, "rustle", 0), (30, 1.2, "tap", -1), (30, 1.52, "pop", 0), (30, 1.75, "squeak", 2), (30, 2.3, "squeak", 0),
 (31, 0.05, "whoosh", -2), (31, 0.15, "pop", 0), (31, 0.35, "tuba", 1), (31, 0.6, "squeak", -3), (31, 1.2, "thud", -1), (31, 1.28, "pop", 0), (31, 1.5, "boing", -3),
 (32, 0.2, "heartbeat", 0), (32, 0.5, "glow", 1), (32, 0.9, "sparkle", 0), (32, 1.25, "bigpop", 1), (32, 1.3, "inflate", 1), (32, 1.7, "swoosh_up", 0), (32, 1.75, "thud", -2), (32, 1.9, "gasp", -1), (32, 2.75, "bigwhoosh", 0), (32, 3.15, "impact", 1), (32, 3.17, "thud", 2), (32, 3.2, "rumble", 0), (32, 3.5, "squeak", 0),
 (33, 0.2, "gasp", -1), (33, 0.5, "whimper", 0), (33, 0.9, "chime", -1), (33, 1.0, "thud", 0), (33, 1.25, "thud", 0), (33, 1.5, "squeak", 1), (33, 1.9, "whimper", 0), (33, 2.2, "squeak", 0),
 (34, 0.36, "thud", 0), (34, 0.7, "squeak", -3), (34, 1.07, "thud", -1), (34, 1.2, "chime", -3), (34, 1.78, "thud", -2),
 (35, 0.4, "whoosh", -3), (35, 0.7, "snap", 1), (35, 0.72, "bigpop", 0), (35, 1.0, "squeak", -1), (35, 1.3, "tuba", -3), (35, 2.6, "crowd", -5), (35, 2.9, "chime", -4),
 # D
 (36, 0.0, "steps", -1), (36, 0.15, "swoosh_up", 0), (36, 0.85, "thud", 0), (36, 1.0, "rustle", 0), (36, 1.2, "creak", 0), (36, 1.45, "clunk", 1), (36, 1.7, "ding", 0), (36, 1.9, "chuff", 0), (36, 2.1, "clunk", -1),
 (37, 0.1, "chuff", 0), (37, 0.5, "clunk", -1), (37, 0.9, "chuff", 0), (37, 1.2, "hiss", 0), (37, 1.25, "rumble", 0), (37, 1.5, "clang", 0), (37, 1.7, "hiss", 0), (37, 1.95, "rustle", 1), (37, 2.45, "zip", 1), (37, 2.6, "snap", 0), (37, 3.0, "bigpop", 1), (37, 3.25, "ding", 0),
 (38, 0.0, "clunk", 0), (38, 0.08, "boing", 1), (38, 0.15, "bigwhoosh", 0), (38, 0.7, "whoosh", -2), (38, 1.3, "thud", 2), (38, 1.31, "impact", 0), (38, 1.7, "growl", 0), (38, 1.9, "creak", -1),
 (39, 0.1, "creak", 0), (39, 0.3, "swoosh_up", 0), (39, 0.75, "rustle", 0), (39, 0.85, "knock", 0), (39, 1.0, "knock", 0), (39, 1.53, "snap", 2), (39, 1.55, "bigwhoosh", 0), (39, 1.6, "bigpop", 0), (39, 1.75, "gasp", 0),
 (40, 0.05, "gasp", 0), (40, 0.28, "bigwhoosh", 1), (40, 0.3, "zip", 1), (40, 0.6, "whoosh", 0), (40, 0.9, "zip", 0), (40, 1.3, "whoosh", 0), (40, 1.5, "zip", 0), (40, 1.9, "creak", 0), (40, 2.0, "yelp", 0), (40, 2.18, "thud", 1), (40, 2.5, "whimper", 0),
 (41, 0.1, "creak", 0), (41, 0.4, "zip", 0), (41, 0.7, "creak", 0), (41, 0.95, "bigpop", 1), (41, 1.0, "boing", -1), (41, 1.4, "thud", 0), (41, 1.6, "whimper", 0), (41, 1.9, "thud", -1), (41, 2.0, "rustle", -1), (41, 2.3, "tap", -1), (41, 2.5, "tap", -1),
 (42, 0.4, "whoosh", -3), (42, 1.0, "whoosh", -3), (42, 1.6, "whoosh", -4), (42, 2.6, "crowd", -5), (42, 2.7, "zip", -2),
 (43, 0.0, "pop", -3), (43, 0.15, "pop", -4), (43, 0.25, "pop", -4), (43, 0.35, "pop", -4), (43, 0.45, "pop", -4), (43, 0.5, "sparkle", -5),
 (44, 0.0, "ding", -2), (44, 0.3, "pop", -4), (44, 0.9, "growl", -3), (44, 1.6, "rumble", -4), (44, 2.6, "growl", -2),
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
