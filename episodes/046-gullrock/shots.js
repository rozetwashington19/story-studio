import { hook } from '../../engine/kit.js';
import { SHOTS_A } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 44 (the rowboat crossing the sunset water to Gull Rock, Grandma kicking at the stern).
export const SHOTS = [hook(SHOTS_B[16], { at: 0.2, len: 3.0 }), ...SHOTS_A, ...SHOTS_B];
