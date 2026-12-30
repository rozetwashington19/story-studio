// Episode 077 — My Statue Is Riding a Monster. Line 1 = the hook: line 43 (Leonard rearing and roaring beside his own statue, Howard on his back in a bread helmet), from 0.05 s.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
export const SHOTS = [hook(SHOTS_C[7], { at: 0.05, len: 2.3 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
if (SHOTS.length !== 52) console.error('PAGEERROR shots: ' + SHOTS.length);
