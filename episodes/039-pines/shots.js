import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 11 from its cut (the little car racing at the lens with the whole forest sprinting behind it, into the sunset).
export const SHOTS = [hook(SHOTS_A[9], { at: 1.28, len: 3.53 }), ...SHOTS_A, ...SHOTS_B];
