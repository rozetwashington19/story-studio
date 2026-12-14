import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 41 (Gary lifting the bus up to his face on his forearm).
export const SHOTS = [hook(SHOTS_B[5], { at: 0.5, len: 3.2 }), ...SHOTS_A, ...SHOTS_B];
