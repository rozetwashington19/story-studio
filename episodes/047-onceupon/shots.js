import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 35 (the cat-dragon pouncing at Rudy on top of the clock tower at sunset).
export const SHOTS = [hook(SHOTS_B[1], { at: 0.5, len: 1.9 }), ...SHOTS_A, ...SHOTS_B];
