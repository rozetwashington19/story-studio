// Episode 063 — I Became King of the Pigeons. Line 1 = the hook: the side-on half of line 33 (Dale in his armchair over the town at sunset, nine hundred pigeons round him).
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B, FLYB } from './shots_b.js';
export const SHOTS = [hook(FLYB, { at: 0.0, len: 3.2 }), ...SHOTS_A, ...SHOTS_B];
