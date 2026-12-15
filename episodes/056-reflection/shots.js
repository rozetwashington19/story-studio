import { hook } from '../../engine/kit.js';
import { SHOTS_A, bang } from './shots_a.js';
import { SHOTS_B } from './shots_b.js';
// One entry per script line, in order. Line 1 = hook: flash-forward of line 22 (Stan hammering on the office window while Nats, in the bathrobe, has just quit his job) in a tighter framing.
export const SHOTS = [hook(bang({ hook: true }), { at: 0.42, len: 2.6 }), ...SHOTS_A, ...SHOTS_B];
