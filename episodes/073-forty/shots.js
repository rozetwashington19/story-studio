// Episode 073 — There Are Forty of Me. Line 1 = the hook: line 36 (forty identical boys all yelling "I'm the real one!"), from 0.5 s.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B, REAL } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
export const SHOTS = [hook(REAL, { at: 0.5, len: 2.6 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
