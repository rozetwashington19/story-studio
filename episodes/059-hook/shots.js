// Episode 059 — I Bit the Hook on Purpose. Line 1 = the hook: line 30 (Wade bites the giant cheeseburger and the town drops away) from just before the bite.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B, SQUEEZE } from './shots_b.js';
import { two } from './common.js';
const B = [...SHOTS_B]; B[23] = two(SHOTS_B[23], SQUEEZE, 0.56);   // line 53: Pearl goes up (town) / the squeeze (deck)
export const SHOTS = [hook(SHOTS_B[0], { at: 0.75, len: 3.6 }), ...SHOTS_A, ...B];
