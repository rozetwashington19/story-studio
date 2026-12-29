// Episode 075 — Everything I Put Off Is Chasing Me. Line 1 = the hook: line 18 (Walt sprinting down the road with twenty-six years of chores behind him), from 0.4 s.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
export const SHOTS = [hook(SHOTS_A[16], { at: 0.4, len: 2.6 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
