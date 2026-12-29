// Episode 076 — Who Keeps Stopping My Train? Line 1 = the hook: line 19 (Larkhill sliding past the door window at night, Faye's hands on the glass), from its first frame.
import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
import { SHOTS_C } from './shots_c.js';
export const SHOTS = [hook(SHOTS_B[1], { at: 0.25, len: 3.5 }), ...SHOTS_A, ...SHOTS_B, ...SHOTS_C];
