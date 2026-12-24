// Episode 069 — I Chased a Present All Night. Line 1 = the hook: line 34 (Russ comes down out of the pink sky onto the gold box and the two slide across the ice), from 0.1 s — Russ already in the air.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B, TACKLE } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
export const SHOTS = [hook(TACKLE, { at: 0.1, len: 2.7 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
