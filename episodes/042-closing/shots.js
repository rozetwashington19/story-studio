import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 36 from the moment Lloyd spins away from the rolled-up desert, arms over his head, until it comes down over him and the lens.
export const SHOTS = [hook(SHOTS_B[9], { at: 0.85, len: 3.52, speed: 0.5 }), ...SHOTS_A, ...SHOTS_B];
