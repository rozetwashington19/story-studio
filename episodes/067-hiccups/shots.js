// Episode 067 — I Got the Hiccups at My Wedding. Line 1 = the hook: line 46 (Poppy at the arch drinks, hiccups and POPS in front of the whole wedding), from the can already at her lips.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
import { SHOTS_C, TOAST } from './shots_c.js';
export const SHOTS = [hook(TOAST, { at: 1.05, len: 3.2 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
