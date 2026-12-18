// Episode 060 — I Booted a Spaceship. Line 1 = the hook: line 26 (the boot goes on the landing leg — CLICK) from half a second before the click.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B, CLAMP } from './shots_b.js';
export const SHOTS = [hook(CLAMP, { at: 0.75, len: 2.93 }), ...SHOTS_A, ...SHOTS_B];
