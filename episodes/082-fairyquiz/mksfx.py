# Episode 082: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz, sfx
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
P = lambda l, f: round(dur(l) * f, 3)          # a fraction of the shot -> seconds
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.35, "croak", 2], [1, 1.0, "bigwhoosh", -2], [1, 1.5, "gasp", -2], [1, 2.0, "ribbit", 0]]
for l in range(2, 45): OUT.append([l, 0.0, "wind", -10])
for l in (2, 3, 4, 21, 28, 35, 42, 43): OUT.append([l, 0.1, "crowd", -9])
for l in (3, 8, 11, 20, 27, 40): OUT.append([l, 0.3, "chirp", -8])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.4, "rustle", -5), (3, 1.0, "chirp", -6), (3, P(3, 0.5), "steps", -5), (3, P(3, 0.5) + 0.6, "flap", -6), (3, P(3, 0.5) + 1.0, "chime", -8),
 (4, 0.1, "tada", -6), (4, 0.3, "sparkle", -3), (4, 0.6, "cheer", -6), (4, P(4, 0.46) + 0.1, "squeak", -3), (4, P(4, 0.46) + 0.35, "squeak", -4), (4, P(4, 0.46) + 0.6, "swoosh_up", -2), (4, P(4, 0.46) + 0.8, "ding", -5), (4, P(4, 0.46) + 1.2, "tuba", -5),
 (5, 0.4, "rustle", 2), (5, 0.45, "rumble", 1), (5, 0.7, "bigwhoosh", 0), (5, 0.9, "rustle", 2), (5, 1.3, "rustle", 1), (5, P(5, 0.56) - 0.4, "glow", -2), (5, P(5, 0.56), "gasp", -1), (5, P(5, 0.56) + 0.3, "heartbeat", -2),
 (6, 0.0, "rustle", 2), (6, 0.15, "bigwhoosh", 2), (6, 0.5, "whistle", -4), (6, 1.15, "thud", 2), (6, 1.16, "rumble", 2), (6, 1.2, "bigpop", 0), (6, 1.35, "gasp", -2), (6, 1.5, "croak", 2),
 (7, 0.1, "croak", 0), (7, 0.6, "glug", -2), (7, P(7, 0.42) + 0.3, "zip", 1), (7, P(7, 0.42) + 0.44, "thud", 0), (7, P(7, 0.42) + 0.64, "zip", 0), (7, P(7, 0.42) + 0.94, "glug", 2), (7, P(7, 0.42) + 1.1, "hic", 0),
 (8, 0.2, "steps", -4), (8, 0.6, "squeak", -6), (8, 1.0, "steps", -4), (8, P(8, 0.36) + 0.2, "squeak", -5), (8, P(8, 0.36) + 0.5, "chirp", -6), (8, P(8, 0.36) + 0.9, "croak", -3), (8, P(8, 0.7), "rumble", 0), (8, P(8, 0.7) + 0.3, "heartbeat", -1), (8, P(8, 0.7) + 0.7, "croak", 0),
 (9, 0.05, "croak", -3), (9, P(9, 0.55), "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.9, "whoosh", -3), (10, 1.3, "bigwhoosh", -1), (10, 1.5, "whoosh", -3),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -1), (11, 0.6, "steps", -1), (11, 1.1, "steps", -1), (11, 1.6, "steps", -1),
 (12, 0.0, "pop", -2), (12, 0.45, "tap", 0), (12, 0.6, "creak", -3), (12, 1.2, "tap", 0), (12, 1.0, "buzz", -3), (12, 1.5, "buzz", -1),
 (13, 0.0, "pop", -2), (13, 0.1, "steps", -1), (13, 0.5, "steps", -1), (13, 0.95, "swoosh_up", 0), (13, 1.45, "thud", 0), (13, 1.7, "squeak", -3), (13, 2.1, "squeak", -4),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 1.5, "breath", -2), (14, 2.2, "heartbeat", -3), (14, 3.0, "croak", -4), (14, 3.6, "steps", -6), (14, 4.2, "heartbeat", -2), (14, 5.2, "ribbit", -3), (14, 6.0, "heartbeat", -1),
 # A — love
 (15, 0.3, "whoosh", -2), (15, 0.72, "bigwhoosh", -1), (15, 1.0, "whoosh", -2), (15, 1.5, "whistle", -4),
 (16, 0.28, "boing", 1), (16, 0.3, "knock", 1), (16, 0.5, "yelp", -1), (16, 0.8, "whoosh", -3), (16, P(16, 0.5) + 0.2, "croak", 2), (16, P(16, 0.5) + 0.3, "rumble", 0), (16, P(16, 0.5) + 0.8, "croak", 0),
 (17, 0.0, "croak", 0), (17, 0.3, "zip", 2), (17, 0.46, "thud", 0), (17, 0.5, "squeak", 0), (17, P(17, 0.46), "yelp", 1), (17, P(17, 0.46) + 0.1, "bigwhoosh", 0), (17, P(17, 0.46) + 0.5, "whistle", -2),
 (18, 0.1, "creak", -2), (18, 0.5, "heartbeat", 0), (18, 1.0, "whimper", -3), (18, P(18, 0.42) + 0.2, "whoosh", -1), (18, P(18, 0.42) + 0.62, "pop", 2), (18, P(18, 0.42) + 0.66, "sparkle", 0), (18, P(18, 0.42) + 0.9, "chime", 0), (18, P(18, 0.42) + 1.3, "hic", -2),
 (19, 0.2, "glow", 0), (19, 0.5, "sparkle", -1), (19, 0.9, "chime", -2), (19, P(19, 0.5), "glow", 1), (19, P(19, 0.5) + 0.3, "sparkle", 0), (19, P(19, 0.5) + 0.7, "ribbit", 0), (19, P(19, 0.5) + 1.0, "chime", -2),
 (20, 0.1, "steps", -4), (20, 0.75, "thud", 0), (20, 0.78, "boing", -3), (20, 1.0, "ribbit", -1), (20, 1.65, "thud", 0), (20, 1.68, "boing", -3), (20, 1.9, "squeak", -3), (20, 2.55, "thud", 0), (20, 2.58, "boing", -3), (20, 2.7, "ribbit", -2),
 (21, 0.3, "glow", -2), (21, 0.5, "whoosh", -3), (21, 1.0, "sparkle", -3), (21, 2.6, "cheer", -5), (21, 2.9, "ribbit", -4),
 # B — bubbles
 (22, 0.05, "steps", -1), (22, 0.5, "steps", -1), (22, P(22, 0.42) + 0.28, "swoosh_up", 0), (22, P(22, 0.42) + 0.4, "squeak", -2), (22, P(22, 0.42) + 0.5, "steps", -1), (22, P(22, 0.42) + 0.7, "croak", 0),
 (23, 0.15, "bigwhoosh", 0), (23, 0.77, "thud", 2), (23, 0.78, "rumble", 1), (23, 0.9, "yelp", -1), (23, 1.2, "bigwhoosh", 0), (23, 1.82, "thud", 2), (23, 1.83, "rumble", 1), (23, 1.95, "squeak", -1), (23, 2.25, "bigwhoosh", 0), (23, 2.87, "thud", 2), (23, 2.88, "rumble", 2), (23, 0.3, "steps", -3), (23, 1.4, "steps", -3),
 (24, 0.3, "skid", -1), (24, 0.58, "thud", 0), (24, 0.75, "thud", 2), (24, 0.8, "squeak", -2), (24, P(24, 0.34) + 0.2, "croak", 2), (24, P(24, 0.34) + 0.5, "creak", 0), (24, P(24, 0.34) + 0.8, "rumble", 0), (24, P(24, 0.66) + 0.1, "heartbeat", 0), (24, P(24, 0.66) + 0.45, "hic", 2), (24, P(24, 0.66) + 0.55, "pop", -2),
 (25, 0.2, "bighic", 1), (25, 0.25, "inflate", 2), (25, 0.8, "squeak", 0), (25, 1.2, "bubbles", 0), (25, 1.5, "boing", -2), (25, 1.8, "yelp", -2),
 (26, 0.1, "bubbles", 1), (26, 0.5, "glug", 1), (26, 0.7, "bigpop", -1), (26, 1.0, "ribbit", 1), (26, P(26, 0.5), "swoosh_up", 0), (26, P(26, 0.5) + 0.4, "ribbit", -1), (26, P(26, 0.5) + 0.9, "whistle", -4), (26, P(26, 0.5) + 1.2, "ribbit", -4),
 (27, 0.1, "steps", -5), (27, 0.3, "pop", 0), (27, 0.62, "hic", 0), (27, 0.8, "pop", 0), (27, 1.24, "hic", 0), (27, 1.3, "pop", 0), (27, 1.8, "pop", 0), (27, 1.86, "hic", 0), (27, 2.3, "pop", 0), (27, 2.5, "cheer", -7), (27, 2.6, "ribbit", -7),
 (28, 0.3, "glow", -2), (28, 0.5, "bubbles", -2), (28, 1.0, "pop", -3), (28, 1.6, "pop", -4), (28, 2.6, "cheer", -5), (28, 2.9, "chime", -4),
 # C — honey
 (29, 0.15, "tap", 1), (29, 0.3, "creak", -2), (29, 0.85, "tap", 1), (29, 0.7, "buzz", -1), (29, P(29, 0.5), "buzz", 1), (29, P(29, 0.5) + 0.5, "gasp", -1), (29, P(29, 0.5) + 0.7, "buzz", 1),
 (30, 0.0, "buzz", 2), (30, 0.1, "steps", -1), (30, 0.5, "yelp", 0), (30, 0.6, "steps", -1), (30, 0.8, "buzz", 2), (30, 1.1, "steps", -1), (30, 1.2, "croak", -4),
 (31, 0.05, "skid", -1), (31, 0.2, "buzz", 0), (31, 0.5, "snap", 1), (31, 0.6, "whistle", -3), (31, 0.85, "thud", 1), (31, 0.87, "glug", 1), (31, 0.9, "boing", -2), (31, 1.1, "buzz", -2), (31, P(31, 0.45) + 0.2, "drip", 0), (31, P(31, 0.45) + 0.6, "glug", 0), (31, P(31, 0.45) + 0.9, "drip", 0), (31, P(31, 0.45) + 1.2, "glow", 0), (31, P(31, 0.45) + 1.5, "drip", -1),
 (32, 0.0, "croak", 0), (32, 0.42, "zip", 2), (32, 0.6, "thud", 1), (32, 0.62, "glug", 1), (32, 0.9, "glow", -1), (32, P(32, 0.45) + 0.2, "creak", 0), (32, P(32, 0.45) + 0.55, "twang", 0), (32, P(32, 0.45) + 0.9, "creak", 0), (32, P(32, 0.45) + 1.3, "twang", 0),
 (33, 0.1, "steps", 0), (33, 0.5, "whoosh", 0), (33, 0.7, "steps", 0), (33, 0.9, "creak", 0), (33, 1.2, "whoosh", 0), (33, 1.4, "steps", 0), (33, 1.6, "creak", 0), (33, 1.9, "whoosh", 0), (33, 2.2, "zip", 0), (33, 2.3, "snap", 0),
 (34, 0.3, "creak", 1), (34, 0.5, "twang", 1), (34, 0.9, "boing", -1), (34, 1.2, "whimper", 0), (34, P(34, 0.55), "ribbit", -2), (34, P(34, 0.55) + 0.5, "tap", -3), (34, P(34, 0.55) + 0.9, "drip", 0), (34, P(34, 0.55) + 1.2, "whimper", -3),
 (35, 0.3, "glow", -2), (35, 0.5, "buzz", -3), (35, 1.2, "drip", -3), (35, 2.6, "cheer", -5), (35, 2.9, "chime", -4),
 # D — bounce
 (36, 0.0, "steps", -1), (36, 0.4, "steps", -1), (36, 0.75, "swoosh_up", 0), (36, 1.2, "thud", 0), (36, 1.4, "squeak", -2), (36, P(36, 0.5) + 0.2, "heartbeat", 0), (36, P(36, 0.5) + 0.7, "rumble", -2), (36, P(36, 0.5) + 1.0, "heartbeat", 0),
 (37, 0.05, "creak", 0), (37, 0.3, "bigwhoosh", 2), (37, 0.7, "whistle", -2), (37, 1.2, "bigwhoosh", 0), (37, P(37, 0.8), "thud", 2), (37, P(37, 0.8) + 0.02, "rumble", 2), (37, P(37, 0.8) + 0.05, "squeak", 0), (37, P(37, 0.8) + 0.25, "creak", 0),
 (38, 0.1, "creak", 1), (38, 0.5, "squeak", 0), (38, 0.9, "roofcreak", 1), (38, 1.1, "ribbit", -2), (38, P(38, 0.36) + 0.3, "squeak", -1), (38, P(38, 0.36) + 0.75, "gasp", 2), (38, P(38, 0.36) + 1.2, "creak", 0), (38, P(38, 0.8) + 0.06, "boing", 2), (38, P(38, 0.8) + 0.08, "twang", 2), (38, P(38, 0.8) + 0.12, "bigwhoosh", 1), (38, P(38, 0.8) + 0.3, "yelp", 1),
 (39, 0.0, "boing", 0), (39, 0.1, "bigwhoosh", 1), (39, 0.3, "whistle", 0), (39, 0.5, "ribbit", 0), (39, 0.8, "boing", -3), (39, P(39, 0.5), "whistle", -2), (39, P(39, 0.5) + 0.5, "ribbit", -6), (39, dur(39) - 0.3, "ding", 0), (39, dur(39) - 0.28, "sparkle", 0),
 (40, 0.1, "rustle", -2), (40, 0.5, "rustle", -2), (40, 1.0, "swoosh_up", -3), (40, 1.5, "sparkle", -1), (40, 1.9, "glow", -1), (40, dur(40) - 0.5, "step", 0), (40, dur(40) - 0.48, "boing", 2), (40, dur(40) - 0.3, "gasp", 0),
 (41, 0.0, "bigwhoosh", 0), (41, 0.4, "yelp", 0), (41, 0.95, "boing", 2), (41, 0.97, "thud", -1), (41, 1.3, "whistle", -2), (41, 2.0, "boing", 2), (41, 2.02, "thud", -1), (41, 2.3, "gasp", -2), (41, 2.95, "boing", 2), (41, 2.97, "knock", 0), (41, 3.05, "cheer", -5),
 (42, 0.0, "boing", -1), (42, 0.3, "glow", -2), (42, 1.0, "boing", -2), (42, 2.0, "boing", -3), (42, 2.6, "cheer", -5), (42, 3.0, "boing", -4),
 (43, 0.0, "pop", -3), (43, 0.15, "pop", -4), (43, 0.25, "pop", -4), (43, 0.35, "pop", -4), (43, 0.45, "pop", -4), (43, 0.5, "sparkle", -5),
 (44, 0.0, "ding", -2), (44, 0.3, "pop", -4), (44, 0.9, "croak", -3), (44, 1.6, "rumble", -4), (44, 2.4, "ribbit", -2),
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
