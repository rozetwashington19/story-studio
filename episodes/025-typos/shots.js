import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 27 (ducks blasting out of the flour chute at the lens, Ruby ducking)
export const SHOTS = [hook(SHOTS_A[25], { at: 0.6, len: 2.21 }), ...SHOTS_A, ...SHOTS_B];
