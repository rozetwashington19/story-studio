// Episode 081 — Somebody Is Drawing on My Farm. Line 1 = the hook (its own shot: the big one slides over the stars above Earl, Zib and the little saucer).
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
export const SHOTS = [...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
if (SHOTS.length !== 57) console.error('PAGEERROR shots: ' + SHOTS.length);
