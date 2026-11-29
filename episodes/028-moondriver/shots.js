import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 33 (the sleeping sun sinking onto the town square)
export const SHOTS = [hook(SHOTS_B[0], { at: 0.6, len: 2.4 }), ...SHOTS_A, ...SHOTS_B];
