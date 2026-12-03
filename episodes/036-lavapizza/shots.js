import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 23 (the Lava standing up over Kip on the last parking meter).
export const SHOTS = [hook(SHOTS_A[21], { at: 1.2, len: 2.66, speed: 0.47 }), ...SHOTS_A, ...SHOTS_B];
