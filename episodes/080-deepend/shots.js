// Episode 080 — Something Lives in the Deep End. Line 1 = the hook (its own shot: an arm drags the springboard, and Ray, under).
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
export const SHOTS = [...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
if (SHOTS.length !== 42) console.error('PAGEERROR shots: ' + SHOTS.length);
