# Episode 072: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz, sfx
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
P = lambda l, f: round(dur(l) * f, 3)          # a fraction of the shot -> seconds
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.35, "growl", 2], [1, 1.0, "bigwhoosh", -2], [1, 1.5, "gasp", -2], [1, 1.9, "growl", 0]]
for l in range(2, 45): OUT.append([l, 0.0, "wind", -10])
for l in (3, 4, 8, 11, 14, 20, 43): OUT.append([l, 0.2, "chirp", -8])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.1, "crowd", -7), (3, 0.5, "steps", -6), (3, 1.1, "flap", -6), (3, 1.5, "tap", -4),
 (4, 0.1, "rustle", -1), (4, 0.3, "steps", -4), (4, 0.6, "rustle", -2), (4, P(4, 0.48) + 0.35, "pop", -2), (4, P(4, 0.48) + 0.5, "munch", -3),
 (5, 0.5, "rumble", 2), (5, 0.55, "thunder", -2), (5, 0.9, "flaps", -4), (5, 1.3, "rumble", 0), (5, P(5, 0.56), "gasp", -1), (5, P(5, 0.56) + 0.3, "heartbeat", -2), (5, P(5, 0.56) + 0.5, "coins", -8),
 (6, 0.0, "rumble", 1), (6, 0.2, "creak", 1), (6, 0.5, "snap", 1), (6, 0.75, "thud", 2), (6, 0.85, "rustle", 1), (6, 1.0, "gasp", -2), (6, 1.35, "thud", 2), (6, 1.5, "growl", 1), (6, 1.9, "thud", 2),
 (7, 0.1, "breath", 0), (7, 0.55, "munch", -1), (7, 0.7, "drip", 0), (7, 0.9, "growl", 0), (7, P(7, 0.5), "bigwhoosh", -2), (7, P(7, 0.5) + 0.2, "crowd", -4), (7, P(7, 0.5) + 0.6, "thud", 1), (7, P(7, 0.5) + 0.9, "yelp", -5),
 (8, 0.2, "scribble", -2), (8, 0.8, "tap", -3), (8, 1.05, "thud", 2), (8, 1.07, "rumble", 0), (8, 1.5, "scribble", -3), (8, P(8, 0.8), "thud", 1), (8, P(8, 0.8) + 0.05, "boing", -4), (8, P(8, 0.8) + 0.35, "pop", -5),
 (9, 0.05, "growl", -2), (9, P(9, 0.55), "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.3, "rustle", -1), (10, 0.9, "whoosh", -3), (10, 1.3, "bigwhoosh", -1), (10, 1.5, "whoosh", -3), (10, 2.3, "tap", -3),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -1), (11, 0.7, "steps", -1), (11, 1.3, "skid", -4), (11, 1.5, "whoosh", -3), (11, 1.9, "gasp", -3),
 (12, 0.0, "pop", -2), (12, 0.3, "scribble", 0), (12, 0.9, "splash", -6), (12, 1.2, "scribble", 0), (12, 1.8, "squeak", -4),
 (13, 0.0, "pop", -2), (13, 0.1, "steps", -1), (13, 0.6, "steps", -1), (13, 1.0, "swoosh_up", 0), (13, 1.45, "thud", 0), (13, 1.6, "knock", -2), (13, 2.0, "squeak", -3),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 1.5, "breath", -2), (14, 2.2, "heartbeat", -3), (14, 3.0, "growl", -4), (14, 3.6, "scribble", -5), (14, 4.2, "heartbeat", -2), (14, 5.2, "breath", -2), (14, 6.0, "heartbeat", -1),
 # A
 (15, 0.2, "rustle", -1), (15, P(15, 0.34), "bigwhoosh", -1), (15, P(15, 0.34) + 0.05, "whoosh", -2), (15, P(15, 0.5), "swoosh_up", -1), (15, P(15, 0.8), "whoosh", -3),
 (16, 0.06, "splash", -1), (16, 0.08, "pop", 1), (16, 0.2, "pop", 0), (16, 0.32, "pop", 0), (16, 0.6, "breath", 1), (16, 0.95, "breath", 2), (16, P(16, 0.52), "bigpop", 2), (16, P(16, 0.52) + 0.02, "bigwhoosh", 2), (16, P(16, 0.52) + 0.05, "splash", 0), (16, P(16, 0.52) + 0.4, "coins", -3), (16, P(16, 0.52) + 0.7, "tap", -2),
 (17, 0.0, "growl", 2), (17, 0.1, "rumble", 1), (17, 0.3, "thud", 2), (17, 0.8, "thud", 2), (17, 1.2, "thud", 2), (17, P(17, 0.42), "yelp", 0), (17, P(17, 0.42) + 0.2, "heartbeat", 0), (17, P(17, 0.42) + 0.55, "snap", 0), (17, P(17, 0.42) + 0.57, "sparkle", 0), (17, P(17, 0.42) + 0.8, "glow", 0), (17, P(17, 0.42) + 1.2, "thud", 1),
 (18, 0.1, "pop", -1), (18, 0.25, "pop", -1), (18, 0.4, "creak", -2), (18, 0.6, "pop", -1), (18, P(18, 0.3), "rumble", 2), (18, P(18, 0.3) + 0.05, "bigwhoosh", 2), (18, P(18, 0.3) + 0.2, "creak", 1), (18, P(18, 0.3) + 0.5, "swoosh_up", 1), (18, P(18, 0.3) + 0.7, "skid", 0), (18, P(18, 0.3) + 0.9, "creak", 0), (18, P(18, 0.3) + 1.2, "rustle", 1), (18, P(18, 0.3) + 1.5, "pop", 0), (18, P(18, 0.3) + 1.7, "pop", 0), (18, P(18, 0.3) + 1.9, "gasp", 0),
 (19, 0.05, "zip", 1), (19, 0.3, "creak", 0), (19, 0.6, "squeak", 0), (19, P(19, 0.34), "zip", 1), (19, P(19, 0.34) + 0.2, "whoosh", 0), (19, P(19, 0.34) + 0.5, "boing", -1), (19, P(19, 0.63), "zip", 0), (19, P(19, 0.63) + 0.3, "squeak", 1), (19, P(19, 0.63) + 0.6, "whimper", 2),
 (20, 0.1, "creak", 0), (20, 0.6, "creak", -1), (20, 1.1, "whimper", 0), (20, P(20, 0.5), "pop", 2), (20, P(20, 0.5) + 0.02, "sparkle", 0), (20, P(20, 0.5) + 0.4, "boing", -2), (20, P(20, 0.5) + 0.7, "cheer", -5), (20, P(20, 0.5) + 1.2, "creak", -1),
 (21, 0.3, "creak", -2), (21, 0.4, "whoosh", -3), (21, 1.2, "pop", -2), (21, 1.5, "pop", -2), (21, 2.6, "crowd", -5), (21, 2.9, "chime", -4),
 # B
 (22, 0.05, "steps", -1), (22, 0.5, "steps", -1), (22, 0.7, "thud", 0), (22, 1.3, "skid", -3), (22, 1.4, "thud", 0), (22, P(22, 0.6), "whoosh", -2), (22, P(22, 0.6) + 0.3, "gasp", -1),
 (23, 0.0, "growl", 2), (23, 0.2, "creak", 0), (23, 0.5, "bigwhoosh", 0), (23, 0.9, "rumble", 0), (23, P(23, 0.55), "gasp", 0), (23, P(23, 0.55) + 0.3, "swoosh_up", 0), (23, P(23, 0.55) + 0.4, "heartbeat", 0),
 (24, 0.05, "snap", -1), (24, 0.1, "boing", 1), (24, 0.3, "swoosh_up", 1), (24, 0.5, "inflate", 0), (24, 0.75, "thud", 1), (24, 0.8, "squeak", 0), (24, 1.2, "creak", 0), (24, P(24, 0.46), "bigwhoosh", 0), (24, P(24, 0.46) + 0.4, "boing", 0), (24, P(24, 0.46) + 0.9, "gasp", -1),
 (25, 0.1, "whoosh", 0), (25, 0.4, "whoosh", 0), (25, 0.7, "whoosh", 0), (25, 1.0, "whoosh", 0), (25, 1.3, "whoosh", 0), (25, 0.9, "squeak", 0), (25, 1.5, "clunk", 1), (25, P(25, 0.62), "boing", -3), (25, P(25, 0.62) + 0.5, "chirp", -4),
 (26, 0.2, "zip", 0), (26, 0.35, "pop", 2), (26, 0.5, "squeak", 0), (26, 0.9, "tap", 0), (26, P(26, 0.5), "inflate", 2), (26, P(26, 0.7), "creak", 0), (26, P(26, 0.82), "raspberry", 0), (26, P(26, 0.82) + 0.05, "hiss", -2), (26, P(26, 0.82) + 0.4, "whimper", 0),
 (27, 0.1, "thud", 0), (27, 0.4, "tap", 0), (27, 0.65, "tap", 0), (27, 0.8, "zip", 0), (27, 1.2, "boing", 2), (27, 1.25, "snap", 0), (27, P(27, 0.47), "thud", 1), (27, P(27, 0.47) + 0.5, "thud", 0), (27, P(27, 0.47) + 0.9, "whimper", 1), (27, P(27, 0.47) + 1.1, "thud", 0), (27, P(27, 0.47) + 1.6, "thud", -1), (27, P(27, 0.47) + 1.7, "rustle", -1),
 (28, 0.2, "boing", 0), (28, 0.4, "whoosh", -3), (28, 0.8, "boing", -2), (28, 2.6, "crowd", -5), (28, 2.9, "chime", -4),
 # C
 (29, 0.05, "steps", -1), (29, 0.5, "steps", -1), (29, 1.0, "steps", -1), (29, P(29, 0.52), "skid", -1), (29, P(29, 0.52) + 0.3, "gasp", -3), (29, P(29, 0.52) + 0.6, "growl", -3),
 (30, 0.3, "whoosh", -1), (30, P(30, 0.2), "pop", 0), (30, P(30, 0.2) + 0.2, "squeak", -2), (30, P(30, 0.36) + 0.2, "splash", -4), (30, P(30, 0.36) + 0.6, "scribble", 1), (30, P(30, 0.36) + 1.0, "scribble", 1), (30, P(30, 0.36) + 1.3, "drip", 0), (30, P(30, 0.36) + 1.5, "scribble", 0),
 (31, 0.1, "tada", -4), (31, 0.6, "tap", -2), (31, 1.0, "boing", -3), (31, P(31, 0.5), "growl", 1), (31, P(31, 0.5) + 0.1, "rumble", 0), (31, P(31, 0.5) + 0.3, "quacks", -2), (31, P(31, 0.5) + 0.7, "growl", 0), (31, P(31, 0.5) + 1.0, "thud", 0), (31, P(31, 0.5) + 1.3, "quacks", -3),
 (32, 0.1, "glow", 1), (32, 0.4, "sparkle", 0), (32, 0.8, "chime", -1), (32, 1.0, "squeak", 0), (32, P(32, 0.42), "pop", 1), (32, P(32, 0.42) + 0.2, "creak", 0), (32, P(32, 0.42) + 0.5, "boing", 0), (32, P(32, 0.42) + 0.8, "gasp", 0), (32, P(32, 0.42) + 1.2, "boing", -1), (32, P(32, 0.42) + 1.5, "glow", -1),
 (33, 0.0, "inflate", 2), (33, 0.3, "rumble", 0), (33, 0.8, "swoosh_up", 1), (33, 1.2, "creak", 0), (33, 1.6, "inflate", 1), (33, 2.0, "gasp", 0), (33, 2.2, "glow", 0),
 (34, 0.2, "creak", 0), (34, 0.6, "squeak", 0), (34, 0.9, "swoosh_up", 0), (34, P(34, 0.4) - 0.1, "bigwhoosh", 2), (34, P(34, 0.4), "impact", 0), (34, P(34, 0.4) + 0.02, "bigpop", 2), (34, P(34, 0.4) + 0.2, "yelp", 1), (34, P(34, 0.4) + 0.3, "whistle", -4), (34, P(34, 0.4) + 1.25, "ding", 0), (34, P(34, 0.4) + 1.3, "sparkle", 0), (34, P(34, 0.4) + 1.6, "cheer", -3),
 (35, 0.4, "whoosh", -3), (35, 1.0, "boing", -3), (35, 1.6, "glow", -2), (35, 2.6, "crowd", -5), (35, 2.9, "chime", -4),
 # D
 (36, 0.0, "steps", -1), (36, 0.4, "steps", -1), (36, 0.8, "steps", -1), (36, P(36, 0.44) + 0.15, "swoosh_up", 0), (36, P(36, 0.44) + 0.55, "thud", 0), (36, P(36, 0.44) + 0.6, "knock", -1), (36, P(36, 0.44) + 0.9, "squeak", -2), (36, P(36, 0.44) + 1.1, "heartbeat", 0),
 (37, 0.0, "breath", 2), (37, 0.4, "heartbeat", 0), (37, 0.6, "breath", 1), (37, 0.9, "rumble", -1), (37, P(37, 0.5), "thud", 1), (37, P(37, 0.5) + 0.35, "knock", 1), (37, P(37, 0.5) + 0.4, "creak", 1), (37, P(37, 0.5) + 0.7, "rumble", 0), (37, P(37, 0.5) + 0.9, "yelp", -3),
 (38, 0.1, "creak", 1), (38, 0.5, "creak", 0), (38, 0.6, "rumble", 0), (38, 0.75, "yelp", 0), (38, 1.0, "knock", 0), (38, 1.2, "woodsteps", 0), (38, 1.5, "rumble", 1), (38, 1.9, "woodsteps", 1), (38, 2.3, "bigwhoosh", 0),
 (39, 0.0, "rumble", 2), (39, 0.1, "woodsteps", 1), (39, 0.6, "woodsteps", 1), (39, 0.9, "bigwhoosh", 0), (39, 1.1, "woodsteps", 2), (39, 1.5, "rumble", 2), (39, 1.6, "woodsteps", 2), (39, 1.9, "cheer", -6),
 (40, 0.0, "rumble", 2), (40, 0.2, "gasp", 2), (40, 0.4, "yelp", 1), (40, P(40, 0.36), "impact", 1), (40, P(40, 0.36) + 0.02, "bigpop", 2), (40, P(40, 0.36) + 0.1, "raspberry", 1), (40, P(40, 0.36) + 0.45, "thud", 2), (40, P(40, 0.36) + 0.6, "rumble", 0), (40, P(40, 0.36) + 0.9, "whimper", 1), (40, P(40, 0.36) + 1.1, "chirp", -2),
 (41, 0.0, "rumble", 1), (41, 0.3, "crowd", -4), (41, 0.8, "woodsteps", -1), (41, 1.2, "gasp", 0), (41, 1.5, "bigwhoosh", 0), (41, 1.9, "rumble", -1), (41, P(41, 0.56) + 0.35, "tap", 0), (41, P(41, 0.56) + 0.9, "boing", -3), (41, P(41, 0.56) + 1.33, "tap", 2), (41, P(41, 0.56) + 1.35, "thud", -2),
 (42, 0.3, "creak", -1), (42, 0.4, "whoosh", -3), (42, 0.9, "woodsteps", -3), (42, 1.6, "creak", -2), (42, 2.4, "cheer", -4), (42, 2.9, "chime", -4),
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
    if c[2] not in sfx.SOUNDS: print("UNKNOWN SOUND", c); bad += 1; continue
    if not isinstance(c[1], str) and (c[1] > dur(c[0]) - 0.02 or c[1] < 0): print("late cue dropped", c, round(dur(c[0]), 2)); bad += 1
    else: keep.append(c)
json.dump(keep, open(os.path.join(here, "sfx.json"), "w")); print(len(keep), "cues;", len(A), "action cues; dropped", bad)
