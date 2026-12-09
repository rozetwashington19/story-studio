# builds sfx.json: an ambience bed on every shot + the action cues (timed against the shot code)
import json, os
here = os.path.dirname(os.path.abspath(__file__))
OUT = [[1, 0.0, "impact", 0], [1, 0.2, "splash", -3], [1, 0.9, "splash", -4], [1, 1.6, "splash", -4], [1, "92%", "rewind", -2]]
KITCHEN = {6, 7, 8, 9, 10, 11, 12, 13, 14, 31, 50, 51, 53, 54, 55}
SEA = set(range(33, 50)) | {1, 52}
for l in range(2, 56):
    if l in KITCHEN: OUT.append([l, 0.0, "roomtone", -10])
    elif l in SEA: OUT.append([l, 0.0, "wind", -8]); OUT.append([l, 0.3, "splash", -10])
    else: OUT.append([l, 0.0, "wind", -9]); OUT.append([l, 0.2, "crowd", -12])
A = [
 (2, "40%", "glow", -3), (2, "42%", "sparkle", -1), (2, "48%", "chime", -3), (2, "70%", "gasp", -5),
 (3, 0.2, "flap", -7), (3, "60%", "chirp", -9),
 (4, 0.1, "skid", -6), (4, 0.6, "tap", -4), (4, 1.0, "snap", -2), (4, 1.3, "whoosh", -4), (4, 2.0, "clunk", -2), (4, 2.15, "crowd", -5),
 (5, 0.1, "flock", -6), (5, 0.4, "chirp", -6), (5, "60%", "chirp", -7),
 (6, 0.4, "breath", -3), (6, 0.9, "tada", -6), (6, 1.0, "pop", -6),
 (7, 0.2, "tap", -7), (7, 0.9, "tap", -7), (7, 1.6, "tap", -7),
 (8, 0.4, "knock", -6), (8, 1.2, "tap", -7),
 (9, 0.2, "chime", -8), (9, 0.5, "tap", -6),
 (10, "60%", "whoosh", -10),
 (11, 0.1, "chirp", -9), (11, "40%", "gasp", -1), (11, "60%", "heartbeat", -6),
 (12, "20%", "creak", -2), (12, "28%", "roofcreak", -3), (12, "45%", "creak", -3), (12, "70%", "rustle", -6),
 (13, 0.1, "swoosh_up", -4), (13, 0.5, "sparkle", -6), (13, "60%", "gasp", -4),
 (14, 0.0, "door", -6), (14, "55%", "whoosh", -4),
 (15, 0.1, "steps", -6), (15, 0.6, "flap", -6),
 (16, 0.15, "creak", -5), (16, 0.3, "whoosh", -6), (16, 1.1, "creak", -5),
 (17, 0.2, "ding", -5), (17, 0.45, "sparkle", -3),
 (18, 0.3, "tap", -4), (18, "55%", "gasp", -8),
 (19, 0.0, "engine", -4), (19, 0.2, "hiss", -6), (19, "50%", "honk", -6), (19, 0.6, "steps", -6),
 (20, 0.2, "pop", -8),
 (21, 0.1, "steps", -6), (21, 0.6, "steps", -7), (21, "40%", "crowd", -7),
 (22, 0.2, "flap", -3), (22, "60%", "chirp", -4),
 (23, "60%", "breath", -2),
 (24, 0.3, "heartbeat", -3), (24, "60%", "rumble", -8),
 (25, 0.1, "heartbeat", -3), (25, 1.0, "ticktock", -5), (25, "60%", "heartbeat", -4),
 (26, 0.2, "skid", -8), (26, "40%", "whoosh", -8),
 (27, 0.1, "steps", -3), (27, 0.9, "steps", -3), (27, 1.6, "steps", -3), (27, "50%", "breath", -4),
 (28, 0.2, "creak", -4), (28, "50%", "breath", -4),
 (29, 0.25, "gasp", 0), (29, 0.3, "whoosh", -6), (29, "60%", "heartbeat", -5),
 (30, 0.1, "heartbeat", -2), (30, "50%", "glow", -6),
 (31, 0.0, "chime", -6), (31, 0.4, "tap", -6),
 (32, 0.2, "whoosh", -6), (32, "50%", "swoosh_up", -5), (32, "70%", "flap", -8),
 (33, 0.2, "splash", -6), (33, 1.0, "splash", -6), (33, "60%", "flap", -8),
 (34, 0.3, "steps", -4), (34, "55%", "whistle", -6),
 (35, 0.2, "splash", -7), (35, "60%", "ding", -9),
 (36, 0.1, "heartbeat", -5),
 (37, 0.2, "splash", -4), (37, 0.9, "breath", -3), (37, "60%", "splash", -4),
 (38, 0.3, "splash", -7), (38, "50%", "breath", -5),
 (39, 0.1, "rumble", -6), (39, 0.3, "flap", -8),
 (40, 0.2, "skid", -5), (40, 0.5, "steps", -4), (40, 1.0, "splash", 0), (40, "60%", "whistle", -2),
 (41, 0.1, "splash", -3), (41, 0.6, "creak", -4), (41, 1.2, "splash", -3), (41, 1.7, "creak", -4), (41, 2.3, "splash", -3),
 (42, 0.2, "splash", -5), (42, "50%", "breath", -3),
 (43, 0.3, "splash", -7),
 (44, 0.1, "splash", -2), (44, 0.4, "splash", -3), (44, 0.7, "splash", -2), (44, 1.0, "splash", -3), (44, 0.5, "flock", -4), (44, 1.2, "creak", -5),
 (45, "40%", "thud", 2), (45, "41%", "splash", 0), (45, "45%", "roofcreak", -3), (45, "70%", "gasp", -3),
 (46, 0.2, "splash", -3), (46, 0.6, "rustle", -4), (46, "70%", "tap", -2),
 (47, 0.2, "heartbeat", -4), (47, "58%", "bigwhoosh", 0), (47, "62%", "powerup", 0), (47, "64%", "sparkle", 0), (47, "70%", "chime", -2),
 (48, 0.2, "splash", -6), (48, "60%", "rustle", -6),
 (50, 0.1, "door", -6), (50, 0.4, "steps", -6), (50, "70%", "chirp", -10),
 (51, 0.1, "swoosh_up", -8),
 (52, 0.2, "splash", -5), (52, 1.0, "creak", -6), (52, 1.6, "splash", -5), (52, "60%", "chime", -6),
 (53, 0.3, "tap", -3), (53, "65%", "knock", -4), (53, "80%", "ding", -8),
 (54, 0.2, "sparkle", -7),
 (55, 0.2, "chime", -9),
]
OUT += [list(a) for a in A]
json.dump(OUT, open(os.path.join(here, "sfx.json"), "w"), indent=0)
print(len(OUT), "cues")
