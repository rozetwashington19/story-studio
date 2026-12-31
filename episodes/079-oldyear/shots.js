// Episode 079 — I'm the Old Year. I Refused to Leave. Line 1 = the hook (HOOK in shots_b.js: Six hanging from the minute hand of the giant clock, ten seconds to midnight).
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B, HOOK } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
export const SHOTS = [HOOK, ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
if (SHOTS.length !== 51) console.error('PAGEERROR shots: ' + SHOTS.length);
