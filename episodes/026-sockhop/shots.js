import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 28 (the dance floor full of socks and Hank's giant face in the dryer door)
export const SHOTS = [hook(SHOTS_B[0], { at: 1.12, len: 2.47 }), ...SHOTS_A, ...SHOTS_B];
