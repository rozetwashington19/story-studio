import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 34 (the gangplank catapults Bruno over the pier into the lake)
export const SHOTS = [hook(SHOTS_B[2], { at: 0.5, len: 1.9 }), ...SHOTS_A, ...SHOTS_B];
