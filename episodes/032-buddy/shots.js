import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 27 (Lottie on the weather vane, face to face with two white eyes bigger than she is)
export const SHOTS = [hook(SHOTS_B[2], { at: 0.45, len: 2.69 }), ...SHOTS_A, ...SHOTS_B];
