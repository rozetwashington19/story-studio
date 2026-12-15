import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 23 part (b) — the moon over The Bijou stuttering and winking out.
export const SHOTS = [hook(SHOTS_A[21], { at: 1.05, len: 2.3, speed: 0.62 }), ...SHOTS_A, ...SHOTS_B];
