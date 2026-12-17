"""sfx.json for episode 059: python3 episodes/059-hook/mksfx.py  (beds + cues timed to the shot code; '%' = fraction of the shot)."""
import json, os
UW = set(list(range(2, 12)) + list(range(13, 16)) + list(range(17, 33)) + [51, 52, 54, 55])     # under water
DECK = set(range(33, 51)) | {56, 57, 58, 59, 60}
C = {
 1: [[0.0, 'impact', 0], [0.05, 'rumble', -4], [0.33, 'munch', 0], [0.5, 'zip', -1], [1.05, 'bigwhoosh', -3], ['92%', 'rewind', -2]],
 2: [[0.1, 'whoosh', -6], [0.5, 'drip', -6], [0.9, 'gasp', -5]],
 3: [[0.2, 'rustle', -6], ['60%', 'munch', -1], ['70%', 'zip', 0], ['82%', 'flap', -6]],
 4: [['20%', 'creak', -7], ['62%', 'munch', -1], ['72%', 'zip', 0]],
 5: [['14%', 'munch', -1], ['21%', 'zip', 0], ['56%', 'pop', -5], ['75%', 'munch', -1], ['83%', 'zip', 0]],
 6: [[0.1, 'clang', -3], [0.94, 'clang', -4]],
 7: [[0.0, 'bigwhoosh', -6], ['50%', 'drip', -7]],
 8: [[0.2, 'whoosh', -7], ['66%', 'thud', -4]],
 9: [[0.2, 'rustle', -6], ['60%', 'drip', -6]],
 10: [['35%', 'gasp', -4], ['50%', 'gasp', -6]],
 11: [[0.0, 'heartbeat', -4], ['30%', 'rumble', -3], ['62%', 'gasp', -4]],
 12: [[0.0, 'glow', -4], [0.0, 'heartbeat', -6], ['55%', 'squeak', -6], ['60%', 'buzz', -7]],
 13: [['30%', 'rustle', -5], ['58%', 'gasp', -5]],
 14: [[0.2, 'step', -5], ['30%', 'thud', -5]],
 15: [['50%', 'whoosh', -5]],
 16: [[0.0, 'rumble', -6], [0.0, 'heartbeat', -3], ['12%', 'glow', -5], ['28%', 'glow', -5], ['44%', 'glow', -5], ['68%', 'growl', -2], ['82%', 'snap', 0]],
 17: [[0.05, 'clang', -2], [0.68, 'clang', -3], ['54%', 'knock', -2], ['70%', 'knock', -2], ['86%', 'knock', -2]],
 18: [['15%', 'whoosh', -5], ['55%', 'sparkle', -5]],
 19: [[0.0, 'steps', -5], ['18%', 'munch', -1], ['24%', 'zip', 0], ['45%', 'glow', -5], ['77%', 'munch', -1], ['83%', 'zip', 0]],
 20: [[0.0, 'whoosh', -4], ['20%', 'thud', -1], ['24%', 'boing', -5], ['31%', 'thud', -3], ['50%', 'crowd', -5]],
 21: [[0.0, 'crowd', -7], [0.15, 'swoosh_up', -3], [0.05, 'steps', -5], ['55%', 'scribble', -3], ['78%', 'scribble', -4]],
 22: [['30%', 'creak', -6], ['56%', 'clang', -2], ['56%', 'snap', -3], ['66%', 'clang', -5]],
 23: [['20%', 'snap', -3], [0.62, 'thud', -5]],
 24: [[0.0, 'rumble', -4], [0.0, 'heartbeat', -4], ['5%', 'bigwhoosh', -3], ['50%', 'whoosh', -5]],
 25: [['20%', 'drip', -6], ['52%', 'snap', -3], ['80%', 'drip', -7]],
 26: [[0.0, 'woodsteps', -5], ['30%', 'creak', -5]],
 27: [[0.0, 'heartbeat', -5], ['66%', 'glow', -6]],
 28: [['12%', 'whoosh', -7], ['42%', 'clang', -1], ['74%', 'tap', -4]],
 29: [[0.0, 'steps', -5], ['5%', 'rumble', -6], ['60%', 'chime', -6]],
 30: [['30%', 'munch', 0], ['35%', 'twang', -2], ['38%', 'zip', 0], ['50%', 'bigwhoosh', -3]],
 31: [[0.0, 'wind', -7], ['20%', 'warhorn', -9], ['50%', 'drip', -6]],
 32: [[0.0, 'rumble', -3], [0.0, 'heartbeat', -4]],
 33: [[0.25, 'splash', 0], [0.4, 'splash', -3], ['46%', 'bigwhoosh', -3], ['46%', 'glow', -3]],
 34: [[0.0, 'squeak', -6], [0.2, 'steps', -6]],
 35: [[0.0, 'steps', -5], ['25%', 'whoosh', -4], ['30%', 'thud', -6], ['55%', 'squeak', -3], ['77%', 'pop', -4]],
 36: [['22%', 'whoosh', -4], ['50%', 'thud', -3]],
 37: [['60%', 'ding', -5]],
 38: [[0.0, 'bigwhoosh', -5], ['40%', 'splash', -8]],
 39: [['55%', 'tap', -5]],
 43: [[0.1, 'thud', -3], ['30%', 'rustle', -4], ['62%', 'rustle', -4]],
 44: [[0.3, 'tap', -3], ['45%', 'steps', -6], ['85%', 'splash', -1]],
 46: [['25%', 'pop', -6]],
 47: [[0.5, 'creak', -6]],
 48: [['5%', 'chime', -8]],
 50: [[0.4, 'tap', -5]],
 51: [['5%', 'whoosh', -6], ['30%', 'pop', -6], ['37%', 'pop', -6], ['44%', 'pop', -6], ['51%', 'pop', -6], ['58%', 'pop', -6], ['66%', 'chime', -6]],
 52: [['30%', 'tap', -5], ['40%', 'tap', -5], ['45%', 'swoosh_up', -4], ['60%', 'flap', -7]],
 53: [['12%', 'swoosh_up', -5], ['66%', 'squeak', -4]],
 54: [['22%', 'thud', -2], ['24%', 'whoosh', -5], ['62%', 'pop', -5], ['82%', 'munch', -4]],
 55: [[0.08, 'clang', -3], [0.86, 'clang', -4], [1.65, 'clang', -4], [0.0, 'steps', -4]],
 58: [['10%', 'whoosh', -7], ['50%', 'chime', -7]],
 59: [['40%', 'sparkle', -5]],
 60: [['60%', 'munch', 0], ['68%', 'zip', 1], ['72%', 'bigwhoosh', -3], ['96%', 'clunk', -4]],
 61: [[0.0, 'flap', -6], ['36%', 'clang', -6]],
}
out = []
for line in range(1, 62):
    if line in UW: out.append([line, 0.0, 'wind', -11])
    if line in DECK and line not in (47, 48, 49): out.append([line, 0.0, 'wind', -8])
    if line in (47, 48, 49): out.append([line, 0.0, 'wind', -10])
    if line == 53: out.append([line, 0.0, 'wind', -10])
    for at, name, g in C.get(line, []): out.append([line, at, name, g])
here = os.path.dirname(os.path.abspath(__file__))
open(os.path.join(here, 'sfx.json'), 'w').write('[\n' + ',\n'.join(json.dumps(c) for c in out) + '\n]\n')
print(len(out), 'cues')
