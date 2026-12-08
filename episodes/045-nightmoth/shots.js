import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 29 (the moth, a slab of the night in both arms, taking a bite).
export const SHOTS = [hook(SHOTS_A[27], { at: 0.9, len: 3.2 }), ...SHOTS_A, ...SHOTS_B];
