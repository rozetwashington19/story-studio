import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 35 (Gwen in orbit in her own trash can, the tiny planet rolling away beneath her).
export const SHOTS = [hook(SHOTS_B[3], { at: 0.25, len: 3.0, speed: 0.8 }), ...SHOTS_A, ...SHOTS_B];
