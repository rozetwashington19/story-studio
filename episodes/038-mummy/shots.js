import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 26 (Dennis the mummy roars at sixty tourists, charges, trips and unrolls).
export const SHOTS = [hook(SHOTS_B[2], { at: 0, len: 4.07 }), ...SHOTS_A, ...SHOTS_B];
