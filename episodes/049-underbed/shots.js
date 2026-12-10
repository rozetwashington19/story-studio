import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 28 (the biggest monster alive shaking behind his pillow under his own storm cloud, tiny Ned in the foreground).
export const SHOTS = [hook(SHOTS_A[26], { at: 0.6, len: 3.0 }), ...SHOTS_A, ...SHOTS_B];
