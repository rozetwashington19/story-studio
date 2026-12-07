import { LOOP, SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 and line 44 are the SAME shot (LOOP): line 44 plays the four seconds that lead into the frame line 1 opens on, so the video loops.
export const SHOTS = [LOOP(0), ...SHOTS_A, ...SHOTS_B, LOOP(1)];
