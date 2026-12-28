# Episode 074: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz, sfx
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
P = lambda l, f: round(dur(l) * f, 3)          # a fraction of the shot -> seconds
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.35, "hiss", 2], [1, 1.0, "bigwhoosh", -2], [1, 1.5, "gasp", -2], [1, 1.9, "hiss", 0]]
for l in range(2, 45): OUT.append([l, 0.0, "wind", -10])
for l in (2, 3, 4, 33, 41, 43): OUT.append([l, 0.1, "crowd", -8])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.5, "steps", -6), (3, 1.1, "jingle", -9), (3, 1.5, "chirp", -8),
 (4, 0.1, "whistle", -5), (4, 0.6, "squeak", -3), (4, 0.9, "cheer", -7), (4, P(4, 0.46) + 0.1, "swoosh_up", -2), (4, P(4, 0.46) + 0.5, "squeak", -4), (4, P(4, 0.46) + 0.95, "chirp", -5), (4, P(4, 0.46) + 1.2, "tuba", -5),
 (5, 0.45, "rumble", 2), (5, 0.5, "thunder", -3), (5, 0.8, "rustle", 0), (5, 1.1, "rumble", 0), (5, P(5, 0.56), "gasp", -1), (5, P(5, 0.56) + 0.3, "heartbeat", -2),
 (6, 0.0, "rumble", 2), (6, 0.12, "bigwhoosh", 2), (6, 0.2, "bigpop", 1), (6, 0.4, "rustle", 1), (6, 0.6, "gasp", -2), (6, 0.9, "rustle", 0), (6, 1.35, "flap", 0), (6, 1.55, "hiss", 2),
 (7, 0.1, "hiss", 0), (7, 0.5, "breath", 0), (7, 0.8, "squeak", -3), (7, P(7, 0.5), "crowd", -3), (7, P(7, 0.5) + 0.1, "steps", -1), (7, P(7, 0.5) + 0.4, "yelp", -4), (7, P(7, 0.5) + 0.7, "steps", -1),
 (8, 0.2, "tap", -3), (8, 0.55, "tap", -3), (8, 0.9, "tap", -3), (8, 1.1, "rumble", -1), (8, P(8, 0.36) + 0.2, "tap", -4), (8, P(8, 0.36) + 0.5, "hiss", -2), (8, P(8, 0.36) + 0.9, "tap", -4), (8, P(8, 0.7), "rumble", 0), (8, P(8, 0.7) + 0.3, "heartbeat", -1), (8, P(8, 0.7) + 0.7, "hiss", 0),
 (9, 0.05, "hiss", -2), (9, P(9, 0.55), "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.85, "whoosh", -3), (10, 1.25, "bigwhoosh", -1), (10, 1.45, "whoosh", -3),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -1), (11, 0.6, "steps", -1), (11, 1.1, "steps", -1), (11, 1.45, "skid", -4),
 (12, 0.0, "pop", -2), (12, 0.3, "boing", -2), (12, 0.6, "cluck", -2), (12, 0.9, "boing", -3), (12, 1.3, "squeak", -3), (12, 1.6, "boing", -3), (12, 2.0, "cluck", -2), (12, 2.4, "hiss", -4),
 (13, 0.0, "pop", -2), (13, 0.1, "steps", -1), (13, 0.5, "steps", -1), (13, 0.95, "swoosh_up", 0), (13, 1.5, "thud", 0), (13, 1.55, "clunk", -1), (13, 1.75, "squeak", -3), (13, 2.1, "knock", -4),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 1.5, "breath", -2), (14, 2.2, "heartbeat", -3), (14, 3.0, "hiss", -4), (14, 3.6, "tap", -5), (14, 4.2, "heartbeat", -2), (14, 5.2, "breath", -2), (14, 6.0, "heartbeat", -1),
 # A
 (15, 0.4, "whoosh", -2), (15, 0.85, "bigwhoosh", -1), (15, 1.0, "whoosh", -2), (15, 1.5, "whistle", -6),
 (16, 0.1, "whoosh", -2), (16, 0.42, "bigpop", 2), (16, 0.45, "boing", 0), (16, 0.7, "squeak", -1), (16, 1.0, "tap", -2), (16, P(16, 0.55) + 0.2, "hiss", 2), (16, P(16, 0.55) + 0.3, "rumble", 0), (16, P(16, 0.55) + 0.5, "growl", -1),
 (17, 0.0, "hiss", 1), (17, 0.3, "creak", 0), (17, 0.7, "bigwhoosh", 1), (17, 0.95, "thud", 1), (17, P(17, 0.38), "yelp", 1), (17, P(17, 0.38) + 0.25, "swoosh_up", 0), (17, P(17, 0.38) + 0.6, "heartbeat", 0), (17, P(17, 0.7), "sparkle", 0), (17, P(17, 0.7) + 0.2, "glow", 0), (17, P(17, 0.7) + 0.4, "rumble", -1), (17, P(17, 0.7) + 0.6, "rustle", 0),
 (18, 0.0, "rumble", 2), (18, 0.1, "bigwhoosh", 2), (18, 0.4, "rustle", 1), (18, 0.8, "thud", 1), (18, 1.0, "gasp", 0), (18, 1.2, "creak", 0), (18, 1.5, "rustle", 0), (18, 1.7, "cheer", -5),
 (19, 0.0, "zip", 0), (19, 0.05, "rustle", 0), (19, 0.38, "snap", 1), (19, 0.42, "thud", 1), (19, 0.65, "squeak", 0), (19, P(19, 0.5), "swoosh_up", 1), (19, P(19, 0.5) + 0.3, "creak", 0), (19, P(19, 0.5) + 0.6, "whimper", 2),
 (20, 0.1, "zip", 0), (20, 0.4, "squeak", 0), (20, 0.7, "twang", 0), (20, 1.0, "pop", 1), (20, 1.25, "cheer", -5), (20, 1.3, "whimper", 0), (20, P(20, 0.62), "rustle", 1), (20, P(20, 0.62) + 0.2, "rumble", -2),
 (21, 0.4, "whoosh", -3), (21, 1.0, "rustle", -2), (21, 2.6, "crowd", -5), (21, 2.9, "chime", -4),
 # B
 (22, 0.05, "steps", -1), (22, 0.5, "steps", -1), (22, 0.9, "steps", -1), (22, P(22, 0.55), "skid", -2), (22, P(22, 0.55) + 0.1, "thud", -1), (22, P(22, 0.55) + 0.5, "gasp", -1), (22, P(22, 0.55) + 0.6, "rumble", -2),
 (23, 0.0, "hiss", 2), (23, 0.3, "creak", 0), (23, 0.7, "bigwhoosh", 1), (23, 0.9, "rumble", 0), (23, P(23, 0.5), "gasp", 0), (23, P(23, 0.5) + 0.3, "heartbeat", 0), (23, P(23, 0.5) + 0.95, "heartbeat", 0),
 (24, 0.3, "glow", -1), (24, 0.8, "sparkle", -2), (24, 1.0, "squeak", -3), (24, P(24, 0.5), "glow", 1), (24, P(24, 0.5) + 0.3, "creak", 0), (24, P(24, 0.5) + 0.7, "sparkle", 0),
 (25, 0.12, "swoosh_up", 2), (25, 0.3, "creak", 0), (25, 0.9, "thud", 2), (25, 0.95, "rumble", 0), (25, 1.1, "gasp", 0), (25, 1.25, "glow", 0),
 (26, 0.2, "bigwhoosh", 1), (26, 0.62, "whoosh", 0), (26, 0.8, "whimper", 1), (26, 1.07, "bigwhoosh", 1), (26, 1.2, "cheer", -5), (26, 1.5, "whoosh", 0), (26, 1.7, "yelp", 0), (26, 1.94, "bigwhoosh", 1), (26, 2.3, "whoosh", 0),
 (27, 0.1, "bigwhoosh", 0), (27, 0.4, "bigwhoosh", 2), (27, 0.6, "whistle", -2), (27, 0.75, "yelp", 0), (27, 1.55, "ding", 0), (27, 1.6, "sparkle", 0), (27, 1.85, "tap", -1), (27, 2.0, "tap", -1),
 (28, 0.4, "whoosh", -3), (28, 1.0, "glow", -2), (28, 2.6, "crowd", -5), (28, 2.9, "chime", -4),
 # C
 (29, 0.3, "boing", -1), (29, 0.6, "squeak", -2), (29, 0.9, "boing", -2), (29, 1.2, "cluck", -1), (29, P(29, 0.52), "tap", 0), (29, P(29, 0.52) + 0.28, "tap", 0), (29, P(29, 0.52) + 0.57, "tap", 0), (29, P(29, 0.52) + 0.85, "tap", 0), (29, P(29, 0.52) + 0.4, "rustle", -1),
 (30, 0.1, "boing", -1), (30, 0.3, "cluck", 1), (30, 0.6, "clucks", 0), (30, 0.9, "boing", -2), (30, 1.15, "squeak", -2), (30, P(30, 0.5) + 0.2, "cluck", 1), (30, P(30, 0.5) + 0.6, "boing", -2), (30, P(30, 0.5) + 0.95, "cluck", 0),
 (31, 0.3, "creak", 0), (31, 0.55, "squeak", -1), (31, 0.9, "pop", -2), (31, P(31, 0.5), "tap", 0), (31, P(31, 0.5) + 0.3, "whimper", -3), (31, P(31, 0.5) + 0.65, "squeak", -1),
 (32, 0.15, "glow", 1), (32, 0.4, "sparkle", 0), (32, 0.8, "chime", -1), (32, P(32, 0.34), "creak", 0), (32, P(32, 0.34) + 0.3, "whoosh", 0), (32, P(32, 0.34) + 0.9, "whoosh", 0), (32, P(32, 0.68), "boing", -1), (32, P(32, 0.68) + 0.3, "whoosh", -1), (32, P(32, 0.68) + 0.6, "boing", -2), (32, P(32, 0.68) + 0.85, "sparkle", -1),
 (33, 0.1, "boing", 0), (33, 0.5, "boing", -1), (33, 0.3, "squeak", -2), (33, P(33, 0.3), "steps", 0), (33, P(33, 0.3) + 0.2, "cheer", -4), (33, P(33, 0.3) + 0.5, "clang", -6), (33, P(33, 0.62), "crowd", -1), (33, P(33, 0.62) + 0.3, "cheer", -3), (33, P(33, 0.62) + 0.6, "steps", -1),
 (34, 0.1, "rumble", -2), (34, 0.2, "whoosh", -1), (34, 0.5, "cheer", -5), (34, 0.8, "whoosh", -1), (34, P(34, 0.55), "whimper", 1), (34, P(34, 0.55) + 0.3, "whoosh", 0), (34, P(34, 0.55) + 0.6, "squeak", 0), (34, P(34, 0.55) + 0.9, "whoosh", 0),
 (35, 0.3, "boing", -2), (35, 0.6, "whoosh", -3), (35, 1.2, "glow", -2), (35, 2.6, "crowd", -5), (35, 2.9, "chime", -4),
 # D
 (36, 0.0, "steps", -1), (36, 0.4, "steps", -1), (36, 0.85, "swoosh_up", 0), (36, 1.4, "thud", 0), (36, 1.45, "clunk", -1), (36, 1.6, "creak", -1), (36, 1.8, "squeak", -2), (36, 2.25, "squeak", -2),
 (37, 0.3, "breath", 1), (37, 0.9, "rumble", -2), (37, 1.2, "breath", 1), (37, 1.6, "hiss", -3),
 (38, 0.2, "hiss", 0), (38, 0.6, "breath", 1), (38, 0.9, "breath", 1), (38, P(38, 0.36), "creak", 0), (38, P(38, 0.36) + 0.2, "swoosh_up", 1), (38, P(38, 0.36) + 0.45, "clunk", 0), (38, P(38, 0.36) + 0.6, "knock", 0), (38, P(38, 0.36) + 0.75, "clunk", 0), (38, P(38, 0.68) - 0.05, "pop", 1), (38, P(38, 0.68), "yelp", 0), (38, P(38, 0.68) + 0.45, "thud", 1), (38, P(38, 0.68) + 0.6, "boing", -2),
 (39, 0.3, "breath", 0), (39, 0.6, "breath", 2), (39, 0.9, "swoosh_up", -1), (39, 1.0, "glow", 0), (39, P(39, 0.58), "bigwhoosh", -1), (39, P(39, 0.58) + 0.3, "glow", 0), (39, P(39, 0.58) + 0.6, "sparkle", -1),
 (40, 0.2, "creak", 0), (40, 0.5, "breath", 2), (40, 0.6, "roofcreak", -2), (40, 0.88, "clunk", 1), (40, 0.92, "thud", 0), (40, P(40, 0.4) + 0.2, "breath", 1), (40, P(40, 0.4) + 0.5, "breath", 1), (40, P(40, 0.4) + 0.8, "breath", 0), (40, P(40, 0.7), "breath", 1), (40, P(40, 0.7) + 0.5, "thud", 0), (40, P(40, 0.7) + 0.8, "breath", 0),
 (41, 0.2, "breath", 2), (41, 0.4, "tap", -4), (41, 0.65, "squeak", -1), (41, 0.9, "tap", -4), (41, 1.1, "breath", 2), (41, 1.4, "tap", -4), (41, P(41, 0.55), "breath", 2), (41, P(41, 0.55) + 0.5, "squeak", 0), (41, P(41, 0.55) + 0.95, "breath", 1),
 (42, 0.4, "breath", 1), (42, 0.5, "whoosh", -3), (42, 0.6, "glow", -2), (42, 2.4, "breath", 0), (42, 2.9, "chime", -4),
 (43, 0.0, "pop", -3), (43, 0.15, "pop", -4), (43, 0.25, "pop", -4), (43, 0.35, "pop", -4), (43, 0.45, "pop", -4), (43, 0.5, "sparkle", -5),
 (44, 0.0, "ding", -2), (44, 0.3, "pop", -4), (44, 0.9, "hiss", -3), (44, 1.6, "rumble", -4), (44, 2.4, "hiss", -2),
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
    if c[2] not in sfx.SOUNDS: print("UNKNOWN SOUND", c); bad += 1; continue
    if not isinstance(c[1], str) and (c[1] > dur(c[0]) - 0.02 or c[1] < 0): print("late cue dropped", c, round(dur(c[0]), 2)); bad += 1
    else: keep.append(c)
json.dump(keep, open(os.path.join(here, "sfx.json"), "w")); print(len(keep), "cues;", len(A), "action cues; dropped", bad)
