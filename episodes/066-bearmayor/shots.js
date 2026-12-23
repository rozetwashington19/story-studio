// Episode 066 — Our Mayor Is a Bear. Line 1 = the hook: line 36 (Barnaby walks into the dark square and ROARS — the lamps come back on, everything runs), from just before the roar.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
import { SHOTS_C, ROAR } from './shots_c.js';
export const SHOTS = [hook(ROAR, { at: 1.42, len: 3.4 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
