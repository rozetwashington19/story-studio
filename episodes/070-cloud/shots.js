import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
// line 1 = hook: the cloud lets go over Emmett on the quay (line 8), from 1.0 s
export const SHOTS = [hook(SHOTS_A[6], { at: 1.0, len: 2.9 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
