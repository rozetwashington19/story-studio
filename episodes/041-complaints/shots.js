import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 32 (racing beside the convoy: every house in town on the back of a truck, driving into the sun).
export const SHOTS = [hook(SHOTS_A[30], { at: 0.15, len: 2.3 }), ...SHOTS_A, ...SHOTS_B];
