import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 32 (Sid rising over the rooftops of Barber Row under a balloon bigger than his shop, yelling).
export const SHOTS = [hook(SHOTS_B[1], { at: 0.25, len: 2.4 }), ...SHOTS_A, ...SHOTS_B];
