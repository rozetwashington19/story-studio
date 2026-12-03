import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 27 (the cab bursting through the cemetery hedge against the pink sky)
export const SHOTS = [hook(SHOTS_B[2], { at: 1.70, len: 2.9, speed: 0.42 }), ...SHOTS_A, ...SHOTS_B];
