import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
import { SHOTS_D } from './shots_d.js';
// line 1 = hook: the shadow on the door (line 21), from 0.5 s
export const SHOTS = [hook(SHOTS_B[7], { at: 0.5, len: 3.4 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C, ...SHOTS_D];
