# Episode 078: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz, sfx
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
P = lambda l, f: round(dur(l) * f, 3)          # a fraction of the shot -> seconds
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.35, "growl", 2], [1, 1.0, "bigwhoosh", -2], [1, 1.5, "gasp", -2], [1, 2.0, "growl", 0]]
for l in range(2, 45):
    OUT.append([l, 0.0, "roomtone" if l in (38, 39) else "wind", -9 if l in (38, 39) else -10])
for l in (2, 3, 4, 21, 28, 35, 42, 43): OUT.append([l, 0.1, "crowd", -9])
for l in (3, 5, 11, 20, 34): OUT.append([l, 0.3, "gulls", -9])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.4, "creak", -6), (3, 1.0, "bleat", -6), (3, P(3, 0.5), "steps", -5), (3, P(3, 0.5) + 0.6, "bikebell", -8), (3, P(3, 0.5) + 1.0, "chirp", -8),
 (4, 0.1, "tada", -6), (4, 0.3, "sparkle", -3), (4, 0.6, "cheer", -6), (4, P(4, 0.46) + 0.1, "swoosh_up", -2), (4, P(4, 0.46) + 0.5, "rustle", -4), (4, P(4, 0.46) + 0.85, "bleat", -3), (4, P(4, 0.46) + 1.1, "tuba", -5),
 (5, 0.4, "rumble", 2), (5, 0.45, "thunder", -3), (5, 0.7, "bigwhoosh", 0), (5, 1.1, "rumble", 0), (5, P(5, 0.56), "gasp", -1), (5, P(5, 0.56) + 0.3, "heartbeat", -2),
 (6, 0.0, "rumble", 2), (6, 0.1, "bigwhoosh", 2), (6, 0.2, "bigpop", 1), (6, 0.5, "splash", 0), (6, 0.7, "gasp", -2), (6, 1.2, "creak", 0), (6, 1.6, "growl", 2),
 (7, 0.1, "growl", 0), (7, 0.6, "creak", -1), (7, P(7, 0.44), "bigwhoosh", -1), (7, P(7, 0.44) + 0.5, "creak", -1), (7, P(7, 0.44) + (dur(7) * 0.56) * 0.66, "glug", 2), (7, P(7, 0.44) + (dur(7) * 0.56) * 0.66 + 0.25, "hic", 0),
 (8, 0.2, "whistle", -6), (8, 0.6, "zip", -6), (8, 1.1, "rumble", -1), (8, P(8, 0.36) + 0.2, "pop", -4), (8, P(8, 0.36) + 0.5, "chirp", -6), (8, P(8, 0.36) + 0.9, "growl", -3), (8, P(8, 0.7), "rumble", 0), (8, P(8, 0.7) + 0.3, "heartbeat", -1), (8, P(8, 0.7) + 0.7, "growl", 0),
 (9, 0.05, "growl", -3), (9, P(9, 0.55), "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.85, "whoosh", -3), (10, 1.25, "bigwhoosh", -1), (10, 1.45, "whoosh", -3),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -1), (11, 0.6, "steps", -1), (11, 1.1, "woodsteps", -1), (11, 1.6, "woodsteps", -1),
 (12, 0.0, "pop", -2), (12, 0.4, "swoosh_up", -2), (12, 0.8, "rustle", -3), (12, 1.2, "squeak", -4), (12, 1.6, "rustle", -3), (12, 2.0, "growl", -4),
 (13, 0.0, "pop", -2), (13, 0.1, "steps", -1), (13, 0.5, "steps", -1), (13, 0.95, "swoosh_up", 0), (13, 1.5, "thud", 0), (13, 1.55, "creak", -1), (13, 1.8, "squeak", -3), (13, 2.3, "creak", -4),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 1.5, "breath", -2), (14, 2.2, "heartbeat", -3), (14, 3.0, "growl", -4), (14, 3.6, "creak", -5), (14, 4.2, "heartbeat", -2), (14, 5.2, "breath", -2), (14, 6.0, "heartbeat", -1),
 # A — rainbow
 (15, 0.4, "whoosh", -2), (15, 0.85, "bigwhoosh", -1), (15, 1.0, "whoosh", -2), (15, 1.6, "rustle", -3),
 (16, 0.1, "whoosh", -2), (16, 0.42, "bigpop", 1), (16, 0.45, "boing", 0), (16, 0.7, "squeak", -1), (16, 1.0, "whimper", -2), (16, P(16, 0.55) + 0.2, "growl", 2), (16, P(16, 0.55) + 0.3, "rumble", 0), (16, P(16, 0.55) + 0.7, "growl", 0),
 (17, 0.0, "growl", 1), (17, 0.3, "creak", 0), (17, 0.6, "bigwhoosh", 1), (17, 0.9, "rumble", 1), (17, P(17, 0.38), "yelp", 1), (17, P(17, 0.38) + 0.25, "swoosh_up", 0), (17, P(17, 0.38) + 0.6, "heartbeat", 0), (17, P(17, 0.7), "sparkle", 0), (17, P(17, 0.7) + 0.2, "glow", 0), (17, P(17, 0.7) + 0.5, "chime", -1),
 (18, 0.0, "bigwhoosh", 2), (18, 0.05, "glow", 2), (18, 0.3, "sparkle", 0), (18, 0.6, "chime", 0), (18, 0.86, "thud", 1), (18, 0.9, "boing", 0), (18, 1.1, "yelp", 0), (18, 1.5, "sparkle", -1),
 (19, 0.0, "creak", 0), (19, 0.3, "squeak", 0), (19, 0.6, "zip", 0), (19, 0.9, "whimper", 1), (19, 1.2, "whoosh", 0), (19, 1.5, "squeak", -1),
 (20, 0.1, "bigwhoosh", 1), (20, 0.4, "whistle", -1), (20, 0.7, "yelp", -1), (20, 1.0, "whoosh", -1), (20, 1.68, "ding", 0), (20, 1.7, "sparkle", 0), (20, 1.8, "cheer", -5),
 (21, 0.3, "glow", -2), (21, 0.5, "whoosh", -3), (21, 1.0, "sparkle", -3), (21, 2.6, "cheer", -5), (21, 2.9, "chime", -4),
 # B — clouds
 (22, 0.05, "woodsteps", -1), (22, 0.5, "woodsteps", -1), (22, 0.9, "woodsteps", -1), (22, P(22, 0.55), "skid", -2), (22, P(22, 0.55) + 0.15, "thud", -1), (22, P(22, 0.55) + 0.4, "gasp", -1), (22, P(22, 0.55) + 0.5, "growl", -1),
 (23, 0.2, "creak", 2), (23, 0.3, "snap", 2), (23, 0.5, "roofcreak", 1), (23, 0.7, "rumble", 0), (23, 0.85, "yelp", 1), (23, P(23, 0.44), "bigwhoosh", 0), (23, P(23, 0.44) + 0.2, "whistle", -1), (23, P(23, 0.44) + 0.6, "yelp", 0), (23, P(23, 0.44) + 1.0, "whoosh", 0),
 (24, 0.05, "whistle", -2), (24, 0.42, "boing", 1), (24, 0.45, "bigpop", -1), (24, 0.7, "boing", -1), (24, 0.95, "squeak", -2), (24, 1.2, "gasp", -2),
 (25, 0.35, "squeak", 0), (25, 0.6, "glow", -1), (25, 0.9, "creak", -1), (25, 1.1, "sparkle", -2), (25, P(25, 0.5), "squeak", 0), (25, P(25, 0.5) + 0.3, "pop", -1), (25, P(25, 0.5) + 0.6, "boing", -2), (25, P(25, 0.5) + 1.0, "glow", -1),
 (26, 0.0, "rumble", 2), (26, 0.1, "bigwhoosh", 1), (26, 0.5, "glow", 0), (26, 0.9, "rustle", 0), (26, 1.3, "bigwhoosh", 0), (26, 1.7, "creak", 0), (26, 2.0, "sparkle", -1),
 (27, 0.1, "bigwhoosh", 1), (27, 0.45, "whoosh", 0), (27, 0.72, "bigpop", 2), (27, 0.73, "thud", 2), (27, 0.78, "boing", 1), (27, 0.95, "yelp", 1), (27, 1.2, "whimper", 1), (27, P(27, 0.5), "bigwhoosh", 0), (27, P(27, 0.5) + 0.2, "whimper", 2), (27, P(27, 0.5) + 0.6, "splash", -1), (27, P(27, 0.5) + 0.9, "whimper", 1), (27, P(27, 0.5) + 1.2, "cheer", -5),
 (28, 0.3, "glow", -2), (28, 0.5, "whoosh", -3), (28, 1.0, "boing", -4), (28, 2.6, "cheer", -5), (28, 2.9, "chime", -4),
 # C — tickles
 (29, 0.05, "steps", -1), (29, 0.45, "steps", -1), (29, 0.85, "swoosh_up", 0), (29, 0.9, "pop", 0), (29, 1.1, "sparkle", -2), (29, P(29, 0.5) + 0.2, "whoosh", -2), (29, P(29, 0.5) + 0.7, "rustle", -3), (29, P(29, 0.5) + 1.1, "chime", -4),
 (30, 0.1, "woodsteps", 0), (30, 0.45, "woodsteps", 0), (30, 0.8, "woodsteps", 0), (30, 0.3, "creak", -2), (30, P(30, 0.45), "growl", -2), (30, P(30, 0.45) + 0.3, "rustle", 0), (30, P(30, 0.45) + 0.6, "squeak", -1), (30, P(30, 0.45) + 0.9, "rustle", 0), (30, P(30, 0.45) + 1.2, "squeak", -2),
 (31, 0.1, "rustle", 0), (31, 0.4, "breath", 1), (31, 0.55, "honk", 1), (31, 0.6, "bigpop", 0), (31, 0.9, "squeak", 0), (31, P(31, 0.36), "boing", 0), (31, P(31, 0.36) + 0.2, "flaps", 0), (31, P(31, 0.36) + 0.5, "squeak", 0), (31, P(31, 0.36) + 0.8, "boing", -1), (31, P(31, 0.68) + 0.25, "tap", -1), (31, P(31, 0.68) + 0.5, "whimper", -3), (31, dur(31) - 0.3, "squeak", -2),
 (32, 0.1, "glow", 1), (32, 0.4, "sparkle", 0), (32, 0.7, "chime", -1), (32, P(32, 0.45), "hic", 1), (32, P(32, 0.45) + 0.2, "tuba", 0), (32, P(32, 0.45) + 0.5, "hic", 0), (32, P(32, 0.45) + 0.7, "rumble", -2), (32, P(32, 0.45) + 0.9, "bighic", 0),
 (33, 0.2, "bighic", 1), (33, 0.22, "bigpop", 1), (33, 0.62, "bighic", 0), (33, 0.64, "bigpop", 1), (33, 1.04, "bighic", 0), (33, 1.06, "bigpop", 1), (33, 1.3, "whoosh", -2), (33, 1.6, "bighic", 1), (33, 1.62, "bigpop", 1), (33, 1.9, "ding", -3), (33, 2.25, "bighic", 1), (33, 2.27, "bigpop", 2), (33, 2.6, "moo", 2), (33, 3.0, "moo", 0),
 (34, 0.1, "bigwhoosh", 0), (34, 0.4, "hic", 0), (34, 0.8, "whoosh", 0), (34, 1.1, "hic", -1), (34, 1.5, "whoosh", -1), (34, 1.9, "hic", -2), (34, 2.3, "whoosh", -2), (34, 2.6, "hic", -3),
 (35, 0.3, "glow", -2), (35, 0.5, "whoosh", -3), (35, 1.2, "moo", -2), (35, 2.6, "cheer", -5), (35, 2.9, "chime", -4),
 # D — balloon
 (36, 0.0, "steps", -1), (36, 0.4, "steps", -1), (36, 0.85, "swoosh_up", 0), (36, 1.4, "thud", 0), (36, 1.45, "creak", -1), (36, 1.6, "creak", -1), (36, 1.8, "squeak", -2), (36, 2.25, "squeak", -2),
 (37, 0.3, "creak", 0), (37, 0.35, "snap", 2), (37, 0.4, "twang", 1), (37, 0.7, "swoosh_up", 0), (37, 1.0, "gasp", 0), (37, 1.2, "growl", 0), (37, P(37, 0.5), "rumble", 0), (37, P(37, 0.5) + 0.3, "growl", 1), (37, P(37, 0.5) + 0.7, "heartbeat", 0), (37, dur(37) - 0.42, "bigwhoosh", 1), (37, dur(37) - 0.12, "thud", 2),
 (38, 0.0, "glug", 2), (38, 0.3, "bubbles", -1), (38, 0.6, "drip", -1), (38, 1.0, "drip", -2), (38, P(38, 0.36), "gasp", 1), (38, P(38, 0.36) + 0.42, "breath", 1), (38, P(38, 0.36) + 0.84, "gasp", 1), (38, P(38, 0.36) + 1.26, "breath", 1), (38, P(38, 0.36) + 1.68, "gasp", 1), (38, P(38, 0.36) + 1.9, "squeak", -1),
 (39, 0.15, "inflate", 2), (39, 0.5, "pop", 0), (39, 0.85, "boing", 1), (39, 1.1, "squeak", 0), (39, 1.5, "bubbles", -1), (39, 1.8, "squeak", -1),
 (40, 0.1, "glug", 0), (40, 0.35, "hic", 0), (40, 0.7, "inflate", 2), (40, 1.1, "bigpop", 0), (40, 1.4, "boing", 1), (40, 1.7, "gasp", -1), (40, 2.0, "squeak", 0),
 (41, 0.1, "squeak", 1), (41, 0.4, "raspberry", 0), (41, 0.7, "squeak", 1), (41, 1.0, "whoosh", -1), (41, 1.3, "squeak", 0), (41, 1.6, "raspberry", -2), (41, P(41, 0.55), "bigpop", 1), (41, P(41, 0.55) + 0.2, "whistle", -3), (41, P(41, 0.55) + 0.6, "squeak", -3), (41, P(41, 0.55) + 1.0, "boing", -2), (41, P(41, 0.55) + 1.2, "cheer", -6),
 (42, 0.3, "glow", -2), (42, 0.5, "boing", -3), (42, 1.2, "squeak", -4), (42, 2.6, "cheer", -5), (42, 2.9, "chime", -4),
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
