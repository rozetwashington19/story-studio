// Episode 061 — I'm the Tooth Fairy for Giants. Line 1 = the hook: line 36 (he opens one eye; Midge is still holding the fridge door) from just before the eye opens.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B, EYE } from './shots_b.js';
export const SHOTS = [hook(EYE, { at: 0.3, len: 2.9 }), ...SHOTS_A, ...SHOTS_B];
