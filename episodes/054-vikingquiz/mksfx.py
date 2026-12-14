# Episode 054: builds sfx.json for the quiz: an ambience bed on every shot + the action cues + the countdown ticks and unlock stings (timed from out/timing.json)
import json, os, sys
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(here, "../../engine"))
from captions import Episode
import quiz
E = Episode(here); Q = E.quiz; span = lambda l: E.spans[l - 1]; dur = lambda l: span(l)[1] - span(l)[0]
OUT = [[1, 0.0, "impact", 0], [1, 0.05, "rumble", -1], [1, 0.3, "growl", 1], [1, 1.5, "gasp", -2], [1, 1.7, "growl", 0]]
INDOOR = {37}; 
for l in range(2, 45):
    OUT.append([l, 0.0, "roomtone" if l in INDOOR else "wind", -10 if l in INDOOR else -8])
A = [
 (2, 0.15, "sparkle", -3), (2, 0.7, "glow", -4), (2, 1.4, "chime", -6),
 (3, 0.1, "crowd", -8), (3, 0.3, "bleat", -6), (3, 0.9, "steps", -6), (3, 1.3, "bleat", -8),
 (4, 0.1, "bleats", -3), (4, 0.3, "rustle", -5), (4, 0.9, "boing", -8), (4, 1.4, "tap", -3), (4, 1.9, "bleat", -3), (4, 2.4, "munch", -4),
 (5, 0.1, "rumble", 0), (5, 0.8, "rumble", 1), (5, 1.5, "rustle", -4), (5, 1.9, "gasp", -2), (5, 2.2, "bleat", -6),
 (6, 0.0, "rumble", 1), (6, 0.25, "thud", 0), (6, 0.95, "thud", 0), (6, 1.3, "growl", 0), (6, 1.65, "thud", 1), (6, 2.3, "thud", 1), (6, 0.6, "gasp", -3),
 (7, 0.2, "rumble", -2), (7, 0.5, "heartbeat", -3), (7, 0.95, "growl", 0), (7, 1.3, "breath", 0), (7, 1.9, "thud", 0), (7, 2.3, "crowd", -5), (7, 2.5, "thud", 0),
 (8, 0.2, "whistle", -8), (8, 0.8, "drip", -4), (8, 1.4, "thud", -5), (8, 2.1, "thud", -4), (8, 2.6, "drip", -3), (8, 3.1, "boing", -5), (8, 3.4, "chirp", -5), (8, 3.9, "growl", -4),
 (9, 0.05, "growl", -2), (9, "55%", "whoosh", -4),
 (10, 0.0, "pop", -2), (10, 0.1, "steps", -2), (10, 0.9, "thud", -4), (10, 1.1, "creak", -3),
 (11, 0.0, "pop", -2), (11, 0.1, "steps", -1), (11, 0.9, "steps", -1), (11, 1.5, "growl", -1), (11, 1.9, "steps", -2),
 (12, 0.0, "pop", -2), (12, 0.45, "tap", -2), (12, 0.6, "tap", -3), (12, 1.45, "swoosh_up", -3), (12, 1.9, "sparkle", -5),
 (13, 0.0, "pop", -2), (13, 0.2, "zip", -1), (13, 0.4, "steps", -1), (13, 1.2, "steps", -2), (13, 1.6, "bleat", -3), (13, 2.0, "bleat", -5),
 (14, 0.0, "ding", -1), (14, 0.2, "pop", -3), (14, 0.3, "pop", -3), (14, 0.4, "pop", -3), (14, 0.5, "pop", -3), (14, 2.2, "heartbeat", -3), (14, 3.0, "growl", -4), (14, 4.2, "heartbeat", -2), (14, 6.0, "heartbeat", -1),
 (15, 0.0, "whoosh", -1), (15, 0.1, "steps", -1), (15, 0.9, "steps", -1), (15, 1.3, "growl", 0), (15, 1.9, "thud", -3),
 (16, 0.2, "breath", 1), (16, 1.0, "gasp", -1), (16, 1.3, "whoosh", -3),
 (17, 0.05, "squeak", 2), (17, 0.4, "squeak", -1), (17, 0.9, "boing", -6), (17, 1.4, "growl", -1), (17, 1.6, "bark", -2), (17, 1.95, "bark", -3), (17, 2.3, "bark", -2), (17, 2.65, "bark", -4),
 (18, 0.35, "thud", -1), (18, 0.8, "glow", -3), (18, 1.2, "gasp", -1), (18, 1.54, "warhorn", 0), (18, 1.56, "bigwhoosh", 0), (18, 1.6, "thunder", -2),
 (19, 0.0, "warhorn", 0), (19, 0.05, "bigwhoosh", 0), (19, 0.35, "impact", 2), (19, 0.36, "thunder", 2), (19, 0.6, "yelp", 1), (19, 0.9, "bigwhoosh", 0), (19, 1.3, "rumble", -1),
 (20, 0.0, "bigwhoosh", 1), (20, 0.3, "whimper", 0), (20, 0.9, "swoosh_up", 0), (20, 1.3, "wind", -3), (20, 1.86, "ding", 0), (20, 1.9, "sparkle", -2),
 (21, 0.35, "whoosh", -3), (21, 1.4, "warhorn", -3), (21, 2.6, "crowd", -5),
 (22, 0.0, "whoosh", -2), (22, 0.1, "steps", -1), (22, 0.5, "thud", -1), (22, 0.9, "steps", -1), (22, 1.2, "thud", 0), (22, 1.5, "growl", -1), (22, 1.8, "thud", 0),
 (23, 0.2, "swoosh_up", -1), (23, 0.35, "gasp", -1), (23, 0.6, "tap", -2), (23, 1.08, "bigwhoosh", 1), (23, 1.1, "growl", 1), (23, 1.5, "gasp", 0), (23, 1.9, "heartbeat", -1),
 (24, 0.0, "heartbeat", 0), (24, 0.62, "glow", 0), (24, 0.64, "ticktock", -2), (24, 1.3, "chime", -5),
 (25, 0.3, "swoosh_up", -5), (25, 0.5, "gasp", -2), (25, 1.25, "glow", -2), (25, 1.4, "ticktock", -3), (25, 2.3, "chime", -6),
 (26, 0.55, "ding", -3), (26, 0.6, "boing", -6), (26, 1.0, "chirp", -6), (26, 1.5, "glow", -1), (26, 2.0, "sparkle", -3),
 (27, 0.1, "tap", -4), (27, 0.4, "tap", -4), (27, 0.7, "tap", -4), (27, 1.0, "tap", -4), (27, 1.96, "snap", 2), (27, 1.98, "sparkle", -2), (27, 2.38, "bigwhoosh", 0), (27, 2.6, "splash", 2), (27, 2.62, "impact", 0), (27, 2.7, "glass", 0), (27, 2.9, "splash", 0), (27, 3.15, "whimper", -1), (27, 3.3, "drip", -2),
 (28, 0.4, "whoosh", -3), (28, 1.33, "snap", 1), (28, 1.36, "glow", -2), (28, 2.6, "whimper", -5), (28, 3.0, "drip", -4),
 (29, 0.1, "swoosh_up", -4), (29, 0.4, "swoosh_up", -4), (29, 0.95, "whoosh", -2), (29, 1.4, "growl", -3), (29, 2.0, "boing", -7),
 (30, 0.0, "gasp", -3), (30, 1.2, "rumble", -1), (30, 1.4, "thud", 0), (30, 1.8, "thud", 0), (30, 1.6, "bigwhoosh", -2),
 (31, 0.1, "wind", -2), (31, 0.5, "chirp", -8), (31, 1.15, "bigwhoosh", 0), (31, 1.5, "growl", 2), (31, 1.62, "impact", -1), (31, 1.9, "hiss", -1), (31, 2.2, "growl", 0),
 (32, 0.1, "growl", -1), (32, 0.3, "steps", -4), (32, 0.9, "heartbeat", -1), (32, 1.7, "glow", -1), (32, 2.2, "sparkle", -2), (32, 2.7, "chime", -3),
 (33, 0.1, "glow", 1), (33, 0.3, "swoosh_up", 0), (33, 0.8, "rumble", 0), (33, 1.2, "chime", -1), (33, 1.7, "sparkle", -2),
 (34, 0.2, "sparkle", -4), (34, 0.6, "gasp", 0), (34, 0.85, "yelp", 0), (34, 1.2, "glow", -2), (34, 1.5, "buzz", -8), (34, 2.2, "whimper", 1), (34, 2.3, "thud", -1), (34, 2.6, "thud", -2), (34, 2.9, "whimper", -1), (34, 3.2, "thud", -4),
 (35, 0.4, "whoosh", -3), (35, 1.5, "ding", -1), (35, 1.55, "sparkle", -2), (35, 2.6, "bark", -6),
 (36, 0.0, "zip", -1), (36, 0.05, "steps", -1), (36, 0.5, "bleats", -3), (36, 0.9, "steps", -2), (36, 1.48, "swoosh_up", 0), (36, 2.35, "thud", 1), (36, 2.4, "rustle", 0), (36, 2.6, "bleat", -2),
 (37, 0.2, "rustle", -3), (37, 0.6, "heartbeat", -2), (37, 1.1, "bleat", -6), (37, 1.6, "heartbeat", -2), (37, 2.1, "rustle", -5),
 (38, 0.1, "roofcreak", 1), (38, 0.4, "creak", 1), (38, 0.8, "snap", 2), (38, 0.82, "bigwhoosh", 1), (38, 0.9, "roofcreak", 1), (38, 1.3, "wind", -2), (38, 1.6, "growl", 2), (38, 2.0, "gasp", -1), (38, 2.3, "breath", 1),
 (39, 0.3, "bleat", -3), (39, 0.7, "glow", -1), (39, 1.33, "sparkle", -3), (39, 1.5, "bleat", -3), (39, 1.8, "bleat", -4), (39, 2.1, "glow", -2),
 (40, 0.05, "steps", -1), (40, 0.2, "bleats", -1), (40, 0.7, "steps", -2), (40, 1.0, "bleat", -3), (40, 1.35, "clunk", 0), (40, 1.6, "clunk", -1), (40, 1.85, "clunk", -1), (40, 2.1, "clunk", -2), (40, 2.45, "bleats", 1), (40, 2.5, "rumble", 1), (40, 2.6, "steps", 1), (40, 3.0, "steps", 1), (40, 3.1, "bigwhoosh", -1),
 (41, 0.0, "rumble", 0), (41, 0.3, "impact", 1), (41, 0.32, "thud", 1), (41, 0.45, "yelp", 2), (41, 0.8, "bleats", 0), (41, 1.3, "thud", -2), (41, 1.5, "whimper", -1), (41, 1.75, "thud", -3), (41, 2.0, "bleat", -4), (41, 2.2, "thud", -4), (41, 2.4, "whimper", -4),
 (42, 0.4, "whoosh", -3), (42, 1.3, "bleat", -2), (42, 2.9, "bleats", -3),
 (43, 0.0, "pop", -3), (43, 0.15, "pop", -4), (43, 0.25, "pop", -4), (43, 0.35, "pop", -4), (43, 0.45, "pop", -4), (43, 0.5, "sparkle", -5), (43, 1.3, "bleat", -6),
 (44, 0.0, "ding", -2), (44, 0.3, "pop", -4), (44, 0.9, "growl", -3), (44, 1.6, "rumble", -4),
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
    print("unlock", l, round(tn, 2), round(tp, 2), round(dur(l), 2))
for c in OUT:
    if not isinstance(c[1], str) and c[1] > dur(c[0]) - 0.02: print("late cue", c, round(dur(c[0]), 2))
json.dump(OUT, open(os.path.join(here, "sfx.json"), "w")); print(len(OUT), "cues;", len(A), "action cues")
