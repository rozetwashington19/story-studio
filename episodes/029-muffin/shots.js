import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 32 (the whale rearing out of Felix's front-yard lake behind him)
export const SHOTS = [hook(SHOTS_A[30], { at: 0.3, len: 2.4 }), ...SHOTS_A, ...SHOTS_B];
