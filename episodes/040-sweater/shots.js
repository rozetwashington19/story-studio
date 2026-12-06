import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 22 from the moment the yarn snatches Greta off the ground (the town dropping away below her).
export const SHOTS = [hook(SHOTS_A[20], { at: 0.98, len: 2.57, speed: 0.6 }), ...SHOTS_A, ...SHOTS_B];
