import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 32 (Gil sprinting down Main Street with the wave of soup right behind him).
export const SHOTS = [hook(SHOTS_B[4], { at: 0.15, len: 3.25 }), ...SHOTS_A, ...SHOTS_B];
