import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 37 (the giant grinning sun filling the sky over the wedding).
export const SHOTS = [hook(SHOTS_B[3], { at: 0.4, len: 3.0, speed: 0.7 }), ...SHOTS_A, ...SHOTS_B];
