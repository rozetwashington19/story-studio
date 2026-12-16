// Episode 057 — I Brought a Tuba to the Quiet Town. Line 1 = the hook: line 43 (the Shush bending down over the bandstand) from ~0.55 s in.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
export const SHOTS = [hook(SHOTS_C[1], { at: 0.35, len: 2.45 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
