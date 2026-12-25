// Episode 071 — My Goldfish Kept Me as a Pet. Line 1 = the hook: line 18 (Kevin's giant face at the glass, his fin slapping it while Theo covers his ears), from 0.15 s.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B, TAP } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
export const SHOTS = [hook(TAP, { at: 0.15, len: 3.4 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
