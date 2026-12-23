# Episode 068: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.4, "clang", -1], [1, 0.9, "growl", 1], [1, 1.0, "bigwhoosh", -1], [1, 1.5, "gasp", -2], [1, 1.9, "growl", 0]]
for l in range(2, 45): OUT.append([l, 0.0, "wind", -11])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.1, "crowd", -8), (3, 0.4, "steps", -6), (3, 0.9, "chime", -6),
 (4, 0.1, "steps", -4), (4, 0.5, "rustle", -2), (4, 0.9, "steps", -4), (4, 1.6, "boing", -7), (4, 2.2, "pop", -5),
 (5, 0.1, "bigwhoosh", 0), (5, 0.3, "whistle", -3), (5, 1.44, "impact", 1), (5, 1.46, "rumble", 1), (5, 1.6, "glass", -4), (5, 2.0, "gasp", -2), (5, 2.3, "heartbeat", -2),
 (6, 0.0, "rumble", 1), (6, 0.2, "zip", -1), (6, 0.3, "clang", 0), (6, 0.5, "creak", 0), (6, 0.8, "thud", 1), (6, 1.0, "gasp", -2), (6, 1.4, "thud", 1),
 (7, 0.15, "bigwhoosh", 0), (7, 0.4, "clunk", 0), (7, 0.7, "creak", 0), (7, 1.04, "munch", 2), (7, 1.06, "clang", 0), (7, 1.5, "munch", 1), (7, 1.9, "munch", 1), (7, 2.3, "raspberry", 0),
 (8, 0.5, "squeak", -5), (8, 1.1, "thud", 2), (8, 1.12, "rumble", 0), (8, 1.9, "creak", -1), (8, 2.78, "thud", 1), (8, 2.85, "boing", -5), (8, 3.1, "breath", -2),
 (9, 0.05, "growl", -2), (9, "55%", "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.4, "rustle", -1), (10, 0.9, "tap", -2), (10, 1.33, "bigwhoosh", -1), (10, 1.5, "whoosh", -3), (10, 2.3, "clunk", -3),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -1), (11, 0.7, "steps", -1), (11, 1.3, "skid", -4), (11, 1.5, "whoosh", -3), (11, 1.9, "gasp", -3),
 (12, 0.0, "pop", -2), (12, 0.2, "rustle", -1), (12, 0.5, "whoosh", -2), (12, 0.92, "bigwhoosh", 0), (12, 1.1, "swoosh_up", -1),
 (13, 0.0, "pop", -2), (13, 0.1, "steps", -1), (13, 0.6, "steps", -1), (13, 1.0, "swoosh_up", 0), (13, 1.65, "thud", 0), (13, 1.8, "rustle", -1), (13, 2.0, "squeak", -3),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 1.5, "breath", -2), (14, 2.2, "heartbeat", -3), (14, 3.0, "growl", -4), (14, 3.6, "clunk", -3), (14, 4.2, "heartbeat", -2), (14, 5.2, "breath", -2), (14, 6.0, "heartbeat", -1),
 # A
 (15, 0.3, "whoosh", -1), (15, 0.32, "bigwhoosh", -2), (15, 0.9, "swoosh_up", -1), (15, 1.6, "whoosh", -3),
 (16, 0.1, "tap", 2), (16, 0.12, "boing", 0), (16, 0.14, "clang", 0), (16, 0.6, "creak", 0), (16, 1.34, "thud", 1), (16, 1.72, "thud", 2), (16, 2.0, "creak", 0), (16, 2.1, "gasp", 0),
 (17, 0.0, "gasp", 0), (17, 0.3, "bigwhoosh", 0), (17, 0.5, "heartbeat", 0), (17, 0.7, "sparkle", -1), (17, 1.0, "glow", 0), (17, 1.2, "buzz", -3),
 (18, 0.1, "buzz", -2), (18, 0.4, "creak", 0), (18, 0.8, "glow", 0), (18, 1.2, "creak", 0), (18, 1.8, "snap", 2), (18, 1.82, "clang", 1), (18, 1.84, "bigpop", 0), (18, 2.0, "swoosh_up", 0), (18, 2.3, "gasp", -1),
 (19, 0.3, "snap", 2), (19, 0.32, "clang", 0), (19, 0.7, "boing", -1), (19, 1.05, "boing", -1), (19, 1.1, "coins", 0), (19, 1.3, "clunk", 0), (19, 1.4, "coins", 0), (19, 1.6, "clang", -1), (19, 1.8, "coins", 0), (19, 2.3, "thud", 1), (19, 2.32, "rumble", -1),
 (20, 0.1, "coins", -3), (20, 0.5, "clunk", -1), (20, 1.0, "squeak", -2), (20, 1.3, "creak", -1), (20, 1.9, "tap", -1), (20, 2.1, "tap", -1), (20, 2.5, "boing", -5), (20, 2.6, "ding", -4),
 (21, 0.4, "whoosh", -3), (21, 1.3, "coins", -2), (21, 2.6, "crowd", -5), (21, 2.69, "clang", -2), (21, 2.9, "chime", -4),
 # B
 (22, 0.05, "steps", -1), (22, 0.5, "steps", -1), (22, 0.7, "thud", 0), (22, 1.3, "skid", -3), (22, 1.4, "thud", 0), (22, 1.5, "whoosh", -2), (22, 1.9, "gasp", -1),
 (23, 0.2, "creak", 0), (23, 0.5, "swoosh_up", 0), (23, 1.0, "rumble", 0), (23, 1.2, "gasp", 0), (23, 1.75, "pop", -2), (23, 1.8, "splash", -7), (23, 1.9, "heartbeat", 0),
 (24, 0.1, "heartbeat", 0), (24, 0.4, "breath", 0), (24, 0.97, "bigwhoosh", 0), (24, 1.0, "glow", 1), (24, 1.3, "chime", -1), (24, 1.6, "ticktock", -2),
 (25, 0.1, "rewind", 0), (25, 0.5, "ticktock", -1), (25, 0.9, "thud", 0), (25, 1.3, "creak", 0), (25, 1.9, "thud", -1), (25, 2.2, "glow", -1), (25, 2.3, "ticktock", -2),
 (26, 0.1, "rewind", -2), (26, 0.4, "thud", -1), (26, 0.9, "thud", -1), (26, 1.0, "rumble", -1), (26, 1.53, "bigwhoosh", 1), (26, 1.6, "swoosh_up", 0), (26, 1.8, "whistle", -4), (26, 2.4, "chime", -2),
 (27, 0.3, "squeak", -2), (27, 0.5, "boing", 0), (27, 0.7, "swoosh_up", -1), (27, 1.53, "pop", 0), (27, 1.6, "sparkle", 0), (27, 2.0, "chime", -2), (27, 2.6, "munch", -5),
 (28, 0.4, "whoosh", -3), (28, 1.0, "ticktock", -2), (28, 1.3, "glow", -2), (28, 2.57, "snap", 0), (28, 2.6, "crowd", -5), (28, 2.9, "chime", -4),
 # C
 (29, 0.36, "whoosh", 0), (29, 0.4, "bigwhoosh", -1), (29, 1.0, "swoosh_up", -1), (29, 1.8, "whoosh", -2),
 (30, 0.0, "pop", 1), (30, 0.02, "splash", -5), (30, 0.5, "creak", 0), (30, 0.9, "rustle", 1), (30, 1.1, "zip", 0), (30, 1.83, "growl", 2), (30, 1.85, "rumble", 0), (30, 2.0, "clang", -1),
 (31, 0.5, "creak", -1), (31, 0.75, "swoosh_up", 0), (31, 0.96, "thud", 2), (31, 0.97, "impact", 0), (31, 1.0, "rumble", 0), (31, 1.2, "glass", -3), (31, 1.5, "creak", 0), (31, 1.9, "rumble", -1),
 (32, 0.1, "creak", 0), (32, 0.3, "glass", -2), (32, 0.5, "rumble", 0), (32, 1.03, "bigwhoosh", 2), (32, 1.05, "splash", 1), (32, 1.1, "hiss", 0), (32, 1.5, "gasp", 0), (32, 2.4, "drip", 0), (32, 2.5, "splash", -4), (32, 2.9, "drip", 0), (32, 3.0, "sparkle", -1),
 (33, 0.2, "glug", 0), (33, 0.8, "squeak", -2), (33, 1.2, "glug", 0), (33, 1.56, "glow", 0), (33, 1.7, "rumble", 0), (33, 2.0, "swoosh_up", 0), (33, 2.6, "glug", 0), (33, 3.0, "creak", -1),
 (34, 0.2, "bigwhoosh", 1), (34, 0.3, "rumble", 0), (34, 1.37, "splash", 2), (34, 1.38, "impact", 0), (34, 1.7, "glug", 0), (34, 2.0, "drip", 0), (34, 2.4, "glug", 0), (34, 2.7, "raspberry", -2), (34, 2.9, "drip", 0),
 (35, 0.4, "whoosh", -3), (35, 1.6, "splash", 0), (35, 1.65, "hiss", -1), (35, 2.5, "pop", -1), (35, 2.6, "crowd", -5), (35, 2.9, "chime", -4),
 # D
 (36, 0.0, "steps", -1), (36, 0.4, "steps", -1), (36, 0.75, "swoosh_up", 0), (36, 1.38, "thud", 0), (36, 1.5, "rustle", -1), (36, 1.7, "heartbeat", 0), (36, 2.0, "thud", 0), (36, 2.5, "thud", 1),
 (37, 0.2, "glow", 0), (37, 0.5, "buzz", -4), (37, 0.8, "heartbeat", 0), (37, 1.4, "rustle", 0), (37, 1.6, "chime", -1), (37, 2.0, "glow", -1), (37, 2.4, "ding", -3),
 (38, 0.2, "creak", 0), (38, 0.4, "rumble", 0), (38, 0.9, "growl", -1), (38, 1.4, "tap", 0), (38, 1.5, "tap", 0), (38, 1.6, "tap", 0), (38, 1.7, "tap", 0), (38, 1.8, "typing", 0), (38, 2.2, "buzz", -1), (38, 2.6, "ding", 0), (38, 2.8, "hiss", -1), (38, 3.0, "clunk", 0),
 (39, 0.1, "clunk", 0), (39, 0.3, "ding", -3), (39, 0.72, "whoosh", 0), (39, 0.9, "bigwhoosh", 0), (39, 1.2, "whoosh", -1), (39, 1.54, "skid", 0), (39, 1.8, "squeak", -1), (39, 2.1, "skid", -1), (39, 2.4, "squeak", -2),
 (40, 0.46, "tap", 1), (40, 0.5, "ding", 0), (40, 0.6, "glow", 0), (40, 0.9, "creak", 0), (40, 1.07, "boing", 0), (40, 1.1, "swoosh_up", 0), (40, 1.55, "thud", -2), (40, 1.8, "creak", 0), (40, 2.2, "swoosh_up", -1), (40, 2.6, "cheer", -4),
 (41, 0.2, "crowd", -6), (41, 0.48, "thud", 1), (41, 0.8, "cheer", -5), (41, 0.97, "thud", 1), (41, 1.45, "thud", 1), (41, 1.67, "creak", 0), (41, 2.0, "swoosh_up", -1), (41, 2.4, "gasp", -2), (41, 2.9, "pop", -1), (41, 3.1, "ding", -2),
 (42, 0.4, "whoosh", -3), (42, 0.45, "clunk", 0), (42, 2.49, "clang", -2), (42, 2.6, "crowd", -5), (42, 2.9, "chime", -4),
 (43, 0.0, "pop", -3), (43, 0.15, "pop", -4), (43, 0.25, "pop", -4), (43, 0.35, "pop", -4), (43, 0.45, "pop", -4), (43, 0.5, "sparkle", -5),
 (44, 0.0, "ding", -2), (44, 0.3, "pop", -4), (44, 0.9, "growl", -3), (44, 1.6, "rumble", -4), (44, 2.4, "growl", -2),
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
