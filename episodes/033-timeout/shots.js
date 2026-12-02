import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 45 (Arlo on the tip of the high dive over a forest of raised hands), played at 0.6× so it stays on the low-angle half of that shot.
export const SHOTS = [hook(SHOTS_B[13], { at: 0.1, len: 3.2, speed: 0.6 }), ...SHOTS_A, ...SHOTS_B];
