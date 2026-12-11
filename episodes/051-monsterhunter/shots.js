import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 35 from 1.6 s (the hundredth monster lifting Monty by one boot toward its mouth).
export const SHOTS = [hook(SHOTS_A[33], { at: 1.6, len: 3.7 }), ...SHOTS_A, ...SHOTS_B];
