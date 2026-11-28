// Episode 025 (Typos Included) — lines 2–33: the rule, Dad's desert, the raisin, the ducking job, the comma, nine hundred ducks.
import * as THREE from 'three';
import { POSES, idle, walk, D, camPath, seg, hit, talk, lookAt, anticipate, pinky, breadFloor, sandKitchen, pekin, duckFlock, waddle, textPhone, camel, breadLoaf, raisinPlate, shovel25, cakeBox, clipboard25, burst25, FLOOR } from '../../engine/kit.js';
import { ruby, crust, drake, dad, tino, ps, ramp, sm, lerp, headOf, v3, place, faceCam, allow, hold, hn, shake, arc, look, PHONE, TYPE, phoneIn, insert, ins, legs, dk, hatDuck, camSpace, RM, SCR, crowd, mill, chaos, PERCH, onBelt } from './common.js';

const B = FLOOR.belt, SP = FLOOR.spout;
const rnd = (seed) => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const SANDK = 0.75;
// ducks blasting out of the flour chute: each one tumbles out on an arc, bounces and waddles off. returns update(t)
export function pour(S, n, avoid = [], span = 3.2, lead = 1.0) { const F = duckFlock(S, n), R = rnd(11), q = [];
  for (let i = 0; i < n; i++) { let x = SP[0] + (R() - 0.5) * 16, z = 0.2 + R() * 11; for (const [ax, az, ar] of avoid) { const dx = x - ax, dz = z - az, dd = Math.hypot(dx, dz); if (dd < ar) { const k = ar / Math.max(0.05, dd); x = ax + dx * k; z = az + dz * k; } }
    q.push({ x, z, T: 0.8 + R() * 0.45, t0: (i / n) * span - lead, ry: R() * 6.283, ph: R() * 6.283, sp: 0.7 + R() * 0.6 }); }
  return (t) => F.update(t, (i, tt) => { const d = q[i], u = (tt - d.t0) / d.T; if (u < 0) return null;
    if (u < 1) return { x: lerp(SP[0], d.x, u), y: SP[1] * (1 - u * u) + Math.sin(u * Math.PI) * 1.8, z: lerp(SP[2], d.z, u), ry: d.ry + u * 5, pitch: u * 7, roll: u * 3, s: 0.45 + 0.55 * Math.min(1, u * 3) };
    const b = mill(d, i, tt, 1), bo = Math.max(0, 1 - (u - 1) * 2.2); b.y += Math.abs(Math.sin((u - 1) * 8)) * 0.7 * bo; return b; }); }
// the "every store in the country" map behind Mrs. Drake
function mapTex() { const c = document.createElement('canvas'); c.width = 768; c.height = 768; const x = c.getContext('2d'); x.fillStyle = '#f6ecd2'; x.fillRect(0, 0, 768, 768); x.fillStyle = '#8fc79a'; x.beginPath(); x.moveTo(90, 300); x.bezierCurveTo(140, 150, 330, 200, 420, 170); x.bezierCurveTo(560, 120, 700, 220, 690, 360); x.bezierCurveTo(700, 520, 560, 640, 430, 600); x.bezierCurveTo(330, 690, 150, 640, 120, 500); x.bezierCurveTo(60, 430, 60, 360, 90, 300); x.fill(); x.strokeStyle = '#4a8a5a'; x.lineWidth = 8; x.stroke();
  const R = rnd(4); for (let i = 0; i < 70; i++) { const px = 140 + R() * 500, py = 220 + R() * 360; x.fillStyle = '#b8742a'; x.beginPath(); x.ellipse(px, py, 15, 9, 0, 0, 7); x.fill(); x.strokeStyle = '#f6e2b0'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(px - 6, py - 3); x.lineTo(px - 2, py + 3); x.moveTo(px + 2, py - 3); x.lineTo(px + 6, py + 3); x.stroke(); }
  x.fillStyle = '#7a2a1c'; x.font = '900 84px "Inter", sans-serif'; x.textAlign = 'center'; x.fillText('EVERY STORE.', 384, 104); x.font = '800 40px "Inter", sans-serif'; x.fillText('4,012 bread aisles · 1 buyer', 384, 724);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

export const SHOTS_A = [
  // 2 "In this world, whatever you text comes true."
  //   Blocking: Dad stands centre in his tidy kitchen, thumbs flying on his phone, cake box on the table at left; at 50 % he taps SEND with a flourish (sparkles off the phone, beam) — and sand starts hissing in through the back door behind him.
  //   Camera: medium push-in, phone and face on the upper third.
  (S, cam) => { const env = sandKitchen(S); env.sand(0); const A = dad(S, 'cheerful', [0.6, 0, -1.0], 0); const hp = textPhone(S, SCR.dad1, { s: 0.2 }); const box = cakeBox(S); box.position.set(-3.2, 2.72, 0.9); box.rotation.y = 0.4; const bs = burst25(S, 40, { col: 0xffe14a, size: 0.16 });
    return (t, dur) => { env.update(t); const t0 = dur * 0.5; A.setFace(t < t0 ? 'cheerful' : 'beam');
      A.pose(ps(idle(t, 1), PHONE, t < t0 ? TYPE(t, 1.6) : {}, hit([[t0 - 0.12, {}], [t0, { lFwd: 14, nod: 4 }], [t0 + 0.3, { lFwd: -34, lUp: 40, nod: -16 }]], t)));
      phoneIn(hp, A); hp.userData.glow(t > t0 ? 3 * Math.exp(-(t - t0) * 3) + 0.5 : 0.5); const p = hp.position; bs(t, t0, [p.x, p.y, p.z], { spread: 2.6, up: 2.6, life: 0.6, grav: 2 }); env.stream(sm(t, dur * 0.7, dur)); env.keyAt(1, 5.5, 6, 12);
      camPath(cam, sm(t, 0, dur), [0.9, 4.9, 9.4], [0.8, 4.8, 7.8], [0.7, 4.0, -1], [0.7, 4.1, -1], 28); }; },
  // 3 "Typos included."
  //   Blocking: the dune bursts in through the back door and floods the kitchen up to Dad's waist; he whips round toward it (gasp → terror); a camel rides in on the sand behind him. Camera: wide, a jolt, easing back.
  (S, cam) => { const env = sandKitchen(S); const A = dad(S, 'gasp', [0.6, 0, -1.0], 0); const C = camel(S, { s: 0.7 }); const box = cakeBox(S); box.position.set(-3.2, 2.72, 0.9); box.rotation.y = 0.4;
    return (t, dur) => { env.update(t + 3); const k = hn([[0, 0.04], [0.5, 1]], t) * SANDK; env.sand(k); env.stream(1 - sm(t, 0.45, 0.8)); A.root.position.y = -0.3 * sm(t, 0.1, 0.5); A.setFace(t < 0.32 ? 'gasp' : 'terror');
      A.pose(ps(idle(t), hit([[0, PHONE], [0.26, { rUp: 62, lUp: 62, rFwd: 30, lFwd: 30, bodyTurn: 24, turn: 34, nod: -6 }]], t)));
      place(C, 2.6, env.height(2.6, -4.6) - 0.25, -4.6 - (1 - sm(t, 0, 0.5)) * 4.5, -20); C.update(t, { chew: 1, nod: 8 }); env.keyAt(1, 6, 7, 12);
      camPath(cam, sm(t, 0, dur), [-0.6, 5.4, 12.6], [-0.4, 5.7, 13.6], [1.4, 4.0, -3], [1.4, 4.2, -3], 21); shake(cam, t, 0.04, 1.3); }; },
  // 4 "Last Sunday, Dad texted, "I'm bringing desert." One S."
  //   Blocking: (a) insert on the chat with Dad: "I'm bringing desert", the word underlined in red; (b) Dad, waist-deep in the dune, lifts the cake box over his head with a guilty grin while the camel chews behind him.
  (S, cam) => { const env = sandKitchen(S); env.sand(SANDK); const A = dad(S, 'wince', [0.6, 0, -1.0], 0); const C = camel(S, { s: 0.7 }); const ph = textPhone(S, SCR.dad1); const box = cakeBox(S);
    return (t, dur) => { env.update(t + 5); const [k, lt] = seg(t, dur, [0.55]); const tb = dur * 0.55; A.root.position.y = env.height(0.6, -1.0) - 2.6; A.setFace(t < tb + 0.45 ? 'wince' : 'cheese');
      A.pose(ps(idle(t), hit([[tb, { rUp: 24, lUp: 24 }], [tb + 0.35, { rUp: 152, lUp: 152, tilt: 7 }]], t))); const hh = headOf(A), lf = sm(t, tb, tb + 0.35); box.position.set(hh.x, lerp(hh.y - 1.6, hh.y + 1.1, lf), hh.z + 0.95 * (1 - lf));
      place(C, 2.6, env.height(2.6, -4.6) - 0.25, -4.6, -20); C.update(t, { chew: 1, turn: -30, nod: 6 }); ph.visible = k === 0; env.keyAt(1, 6, 7, 12);
      if (k === 0) ins(cam, ph, lt, [0.4, 5.0, 10.4], [0.6, 4.4, -1], { lens: 30, lens2: 32 }); else camPath(cam, lt, [-0.9, 5.0, 10.6], [-0.5, 5.0, 9.6], [1.5, 4.9, -2.5], [1.5, 5.0, -2.5], 24); }; },
  // 5 "We're still shoveling sand out of the kitchen."
  //   Blocking: Ruby front-left, ankle-deep, shovelling (unimpressed; she glances back at Dad and rolls her eyes); behind her Dad, waist-deep, feeds the camel cake. Camera: wide drift right to left.
  (S, cam) => { const env = sandKitchen(S); env.sand(SANDK); const R = ruby(S, 'unimpressed', [-1.6, 0, 3.6], 24); const A = dad(S, 'cheerful', [1.9, 0, -1.4], 40); const C = camel(S, { s: 0.7 }); const sh = shovel25(S); const box = cakeBox(S); const bs = burst25(S, 50, { col: 0xf0c880, size: 0.14 });
    return (t, dur) => { env.update(t + 8); R.root.position.y = Math.max(0, env.height(-1.6, 3.6) - 0.9); A.root.position.y = env.height(1.9, -1.4) - 2.6; const cyc = (t * 1.25) % 1, dig = Math.sin(cyc * Math.PI), tossT = Math.floor(t * 1.25) / 1.25 + 0.5;
      R.setFace(t > dur * 0.45 && t < dur * 0.75 ? 'eyeroll' : 'unimpressed'); const gl = sm(t, dur * 0.4, dur * 0.5) - sm(t, dur * 0.72, dur * 0.82);
      R.pose(ps(idle(t), { rFwd: 40 + dig * 44, lFwd: 30 + dig * 40, rUp: -12, lUp: -8, lean: 22 - dig * 16, nod: 8 - dig * 10, turn: gl * 55 })); hold(sh, R, 'R', [0.2, -0.5, 0.5]); sh.rotation.set(-1.0 + dig * 0.7, 0, 0.15);
      const sp = sh.position; bs(t, tossT, [sp.x - 0.6, sp.y - 0.2, sp.z + 0.6], { spread: 2.2, up: 4, life: 0.5, grav: 12 });
      place(C, 3.6, env.height(3.6, -4.8) - 0.25, -4.8, -42); C.update(t, { chew: 1, nod: 26 + Math.sin(t * 3) * 4, turn: -20 }); A.setFace(t > dur * 0.5 ? 'beam' : 'cheerful');
      A.pose(ps(idle(t), { lFwd: 40, lUp: 96, tilt: 6, turn: 30, nod: -14 })); const b = pinky(A, 'L'); box.position.set(b.x, b.y - 0.1, b.z); env.keyAt(-1, 6, 9, 14);
      camPath(cam, sm(t, 0, dur), [0.9, 5.0, 13.9], [0.3, 5.0, 13.0], [-0.9, 3.6, 0], [-0.4, 3.8, -1], 21); }; },
  // 6 "I'm Ruby. I'm twenty-four."
  //   Blocking: Ruby on her hazard-striped square on the factory floor, a quick flour-dusted wave; loaves ride the belt behind her, the oven glows at left. Camera: medium, short push.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'happy', RM, 6); const fl = burst25(S, 30, { col: 0xfff6e0, size: 0.1, opacity: 0.7 });
    return (t, dur) => { env.update(t); const w = 0.22; R.setFace(t < dur * 0.6 ? 'happy' : 'cheerful');
      R.pose(ps(idle(t, 1), anticipate(t, w), hit([[0, POSES.rest], [w, POSES.rest], [w + 0.28, { rUp: 150, lUp: 6, tilt: -8 }]], t), { rUp: t > w + 0.28 ? Math.sin(t * 14) * 10 : 0 })); const p = pinky(R, 'R'); fl(t, w + 0.2, [p.x, p.y, p.z], { spread: 1.2, up: 1.5, life: 0.8, grav: 3 }); env.keyAt(-3.5, 5.5, 7, 14);
      camPath(cam, sm(t, 0, dur), [-4.5, 4.5, 10.6], [-4.7, 4.5, 9.4], [-5.4, 3.7, 0.6], [-5.4, 3.7, 0.6], 28); }; },
  // 7 "I've baked bread at Loaf and Sons for two years."
  //   Blocking: loaves roll out of the glowing oven mouth; the camera tracks right along the belt to Ruby working behind it (patting loaves as they pass), Tino further down the line. Camera: tracking reveal, 22 → 24.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'chill', [-5.2, 0, -7.7], 0); const T = tino(S, 'happy', [1.6, 0, -7.7], 0);
    return (t, dur) => { env.update(t + 4); const pat = (tt) => { const u = (tt * 1.6) % 1; return { rFwd: 52 + Math.sin(u * 6.283) * 18, lFwd: 52 - Math.sin(u * 6.283) * 18, rUp: -8, lUp: -8, lean: 14, nod: 18 }; };
      R.pose(ps(idle(t), pat(t))); T.pose(ps(idle(t, 1, 2), pat(t + 0.3))); R.setFace(t > dur * 0.7 ? 'happy' : 'chill'); env.keyAt(-5, 5.5, 2, 14);
      camPath(cam, sm(t, 0, dur), [-9.4, 4.2, 3.6], [-4.4, 4.7, 3.4], [-12, 3.4, -4.5], [-4.9, 3.7, -6.6], 22, 24); }; },
  // 8 "And I've never had a raise."  — close on Ruby behind the belt: deadpan to the lens (flat → frown), a loaf slides past under her chin. Camera: slow push.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'flat', [-5.2, 0, -7.7], 0);
    return (t, dur) => { env.update(t + 6.3); R.setFace(t < dur * 0.55 ? 'flat' : 'frown'); R.pose(ps(idle(t), { rFwd: 30, lFwd: 30, nod: 2, tilt: sm(t, dur * 0.5, dur * 0.8) * -7 })); const h = headOf(R); env.keyAt(-4, 5.2, -1.5, 12);
      faceCam(cam, sm(t, 0, dur), v3(h), 0, { dist: 7.4, lens: 36, side: 0.5, up: 0.1, push: 0.9, look: -0.45 }); }; },
  // 9 "So Monday, I texted my boss."
  //   Blocking: Ruby on her square whips her phone out (anticipation, determined); deep behind her right shoulder Mr. Crust ticks things off a clipboard by the belt. Camera: medium, drifting in.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'frown', RM, -8); const C = crust(S, 'stern', [-1.9, 0, -1.7], -30); const hp = textPhone(S, SCR.raise, { s: 0.2 }); const cb = clipboard25(S);
    return (t, dur) => { env.update(t + 8); const w = 0.3; R.setFace(t < w + 0.2 ? 'frown' : 'determined'); R.pose(ps(idle(t), anticipate(t, w), hit([[w, POSES.rest], [w + 0.3, PHONE]], t), t > w + 0.5 ? TYPE(t, 1.2) : {})); phoneIn(hp, R); hp.visible = t > w + 0.1;
      C.pose(ps(idle(t, 1, 3), { lFwd: 62, lUp: -10, rFwd: 58 + Math.sin(t * 9) * 5, rUp: -22, nod: 20 })); hold(cb, C, 'L', [0, 0.35, 0.25]); cb.rotation.set(-0.5, -30 * D, 0); env.keyAt(-3.5, 5.5, 7, 14);
      camPath(cam, sm(t, 0, dur), [-4.9, 4.7, 10.4], [-4.9, 4.6, 9.2], [-4.3, 3.9, 0], [-4.4, 3.9, 0], 25); }; },
  // 10 ""Mr. Crust, I deserve a raise.""  — insert: the message as she typed it (still "typing…"). Camera: a slow push on the phone.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'determined', RM, -8); const ph = textPhone(S, SCR.raise);
    return (t, dur) => { env.update(t + 10); R.pose(ps(idle(t), PHONE)); ph.userData.show(0); ins(cam, ph, sm(t, 0, dur), [-5.0, 4.7, 14.6], [-5.4, 4.3, 0.6], { lens: 30, lens2: 32 }); }; },
  // 11 "My phone changed one word."  — close on Ruby lit by her phone: eager → a glance down → gasp → appalled; the phone held at her chest. Camera: tight push, a little low.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'eager', RM, -8); const hp = textPhone(S, SCR.raise, { s: 0.2 });
    return (t, dur) => { env.update(t + 12); const a = dur * 0.42; R.setFace(t < a ? 'eager' : t < a + 0.5 ? 'gasp' : 'appalled'); R.pose(ps(idle(t), PHONE, hit([[a - 0.1, {}], [a + 0.15, { nod: 8, lean: 6, rFwd: 8, lFwd: 8 }]], t))); phoneIn(hp, R); hp.userData.show(t < a ? 0 : 1); hp.userData.glow(t < a ? 0.6 : 2.2);
      const h = headOf(R); env.keyAt(-4.4, 4.6, 5, 9); faceCam(cam, sm(t, 0, dur), v3(h), -8, { dist: 6.8, lens: 35, side: 0.5, up: -0.5, push: 0.9, look: -0.55 }); }; },
  // 12 ""I deserve a raisin.""  — insert: the delivered message, RAISIN underlined; a punch-in and a jolt on the word.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'appalled', RM, -8); const ph = textPhone(S, SCR.raise);
    return (t, dur) => { env.update(t + 14); R.pose(ps(idle(t), PHONE)); ph.userData.show(1); ins(cam, ph, hn([[0.05, 0], [0.4, 1]], t), [-5.0, 4.7, 14.6], [-5.4, 4.3, 0.6], { lens: 30, lens2: 35, y: 0.9 }); shake(cam, t, 0.12, 0.5); }; },
  // 13 "He walked over, and handed me one. On a plate."
  //   Blocking: (a) wide two-shot: Mr. Crust strides in from the right carrying a small white plate at arm's length, stops in front of Ruby (3/4 to us, eyebrow up); (b) close on the plate in his hand: one raisin.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'eyebrow', RM, 58); const C = crust(S, 'smug', [4.2, 0, 0.9], -90); const pl = raisinPlate(S); const hp = textPhone(S, SCR.raise, { s: 0.2 });
    return (t, dur) => { env.update(t + 16); const [k, lt] = seg(t, dur, [0.5]); const tb = dur * 0.5, w = sm(t, 0, tb - 0.12); C.root.position.x = lerp(4.6, -1.3, w); const mv = w > 0.02 && w < 0.98;
      C.pose(ps(mv ? legs(t, 0.8, 32) : idle(t), { rFwd: 80, rUp: -6, lean: mv ? 5 : 0 }, hit([[tb - 0.12, {}], [tb + 0.12, { rFwd: 8, nod: 8 }]], t))); const p = pinky(C, 'R'); pl.position.set(p.x, p.y + 0.02, p.z);
      R.setFace(t < tb ? 'eyebrow' : 'unimpressed'); R.pose(ps(idle(t), { rFwd: 36, rUp: -6, lUp: 8 }, look(lookAt(R, [k ? p.x : C.root.position.x, k ? p.y : 4.7, 0.9]), 0.7))); phoneIn(hp, R); env.keyAt(-3, 5.5, 8, 14);
      if (k === 0) camPath(cam, lt, [-3.2, 4.3, 13.2], [-3.4, 4.2, 12.4], [-3.4, 3.6, 0.8], [-3.4, 3.6, 0.8], 22);
      else camPath(cam, lt, [p.x - 1.0, p.y + 1.1, p.z + 4.6], [p.x - 0.8, p.y + 0.9, p.z + 3.6], [p.x, p.y + 0.1, p.z], [p.x, p.y + 0.1, p.z], 40); }; },
  // 14 ""Don't spend it all at once," he said."  — close 3/4 on Mr. Crust: smug, wagging a finger, then he turns his head away, pleased with himself (cocky). Camera: push.
  (S, cam) => { const env = breadFloor(S); const C = crust(S, 'smug', [-1.3, 0, 0.9], -90);
    return (t, dur) => { env.update(t + 18.5); const e = dur * 0.72; C.setFace(t < e ? 'smug' : 'cocky'); C.pose(ps(idle(t), t < e ? talk(t) : {}, { rFwd: 96, rUp: -10 + Math.sin(t * 10) * 9, lUp: 24, lFwd: -8 }, hit([[e, {}], [e + 0.25, { turn: 46, tilt: 6, rFwd: -60 }]], t)));
      const h = headOf(C); env.keyAt(-5, 5.2, 5, 12); faceCam(cam, sm(t, 0, dur), v3(h), -56, { dist: 7.6, lens: 34, side: 0.3, up: 0.0, push: 0.9, look: -0.35 }); }; },
  // 15 "So I texted my best friend exactly how I felt."
  //   Blocking: Ruby alone on her square, hammering the phone with both thumbs, leaning into it (furious → scold); the raisin plate balanced on her forearm… no: left on the floor square beside her. Camera: low angle, pushing up at her.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'furious', RM, 8); const hp = textPhone(S, SCR.duck, { s: 0.2 }); const pl = raisinPlate(S); pl.position.set(-3.9, 0.06, 2.0);
    return (t, dur) => { env.update(t + 21); R.setFace(t < dur * 0.6 ? 'furious' : 'scold'); R.pose(ps(idle(t), PHONE, TYPE(t, 3), { lean: 8 + Math.sin(t * 11) * 2, bob: Math.abs(Math.sin(t * 11)) * 0.03, nod: 4 })); phoneIn(hp, R); hp.userData.glow(1); env.keyAt(-4.2, 3.6, 5.5, 12);
      camPath(cam, sm(t, 0, dur), [-4.2, 2.5, 7.6], [-4.6, 2.9, 6.4], [-5.5, 4.1, 0.6], [-5.5, 4.2, 0.6], 28); }; },
  // 16 "And my phone did that thing phones do."  — insert: "I hate this" + the suggestion chips (ducking · duck · ducks); at 55 % the phone helpfully finishes the sentence.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'furious', RM, 8); const ph = textPhone(S, SCR.duck);
    return (t, dur) => { env.update(t + 24); R.pose(ps(idle(t), PHONE)); const a = dur * 0.55; ph.userData.show(t < a ? 0 : 1); ins(cam, ph, sm(t, 0, dur), [-5.0, 4.7, 14.6], [-5.4, 4.3, 0.6], { lens: 30, lens2: 31.5 }); shake(cam, t, a, 0.35); }; },
  // 17 ""I hate this ducking job.""  — insert, delivered, DUCKING underlined; then a duck's head rises slowly from behind the phone and looks at the lens.
  (S, cam) => { const env = breadFloor(S); const ph = textPhone(S, SCR.duck); const d = pekin(S, {});
    return (t, dur) => { env.update(t + 26); ph.userData.show(2); ins(cam, ph, sm(t, 0, dur), [-5.0, 4.7, 14.6], [-5.4, 4.3, 0.6], { lens: 30, dist: 11, y: -0.9, x: -0.25 });
      const up = hn([[dur * 0.35, 0], [dur * 0.62, 1]], t); const p = camSpace(cam, 0.5, 0.2 + up * 1.75, -12.6); d.root.position.copy(p); d.root.quaternion.copy(cam.quaternion); d.update(t, 'stand', { tilt: sm(t, dur * 0.65, dur * 0.85) * 22, nod: 4 }); }; },
  // 18 "The first duck rode in on the conveyor belt."
  //   Blocking: tracking along the belt out of the oven's glow: one white duck stands between two loaves, riding along, looking about; Ruby behind the belt goes from happy to a double-take as it passes her. Camera: low track with the duck.
  (S, cam) => { const env = breadFloor(S); const d = pekin(S, {}); const R = ruby(S, 'happy', [-8.2, 0, -7.7], 0);
    return (t, dur) => { const tt = t + 0.45; env.update(tt); const xd = B.x0 + 1.0 + tt * 1.6; d.at(xd, B.top, B.z, 90); d.update(t, 'stand', { turn: Math.sin(t * 2.4) * 40 - 20, nod: -4 }); const seen = xd > -9.4; R.setFace(seen ? 'stunned' : 'happy');
      R.pose(ps(idle(t), { rFwd: 52, lFwd: 52, rUp: -8, lUp: -8, lean: seen ? 4 : 14, nod: seen ? 0 : 16 }, seen ? look(lookAt(R, [xd, 3.6, B.z]), 0.9) : {})); env.keyAt(xd + 1, 4.6, -0.5, 10);
      camPath(cam, 0, [xd + 2.6, 4.0, 1.9 - sm(t, 0, dur) * 0.7], [0, 0, 0], [xd + 0.1, 3.5, B.z], [0, 0, 0], 28); }; },
  // 19 "Between two loaves, like it worked there."  — close on the duck riding past: it turns to the lens and gives a little nod and a wing salute; Ruby's face hangs in the background above it, stunned → one eyebrow up.
  (S, cam) => { const env = breadFloor(S); const d = pekin(S, {}); const R = ruby(S, 'stunned', [-3.4, 0, -7.7], 0);
    return (t, dur) => { const tt = t + 2.85; env.update(tt); const xd = B.x0 + 1.0 + tt * 1.6; const fc = sm(t, 0.2, 0.55); d.at(xd, B.top, B.z, 90 - fc * 84); const nd = dur * 0.55; d.update(t, 'stand', { nod: hn([[nd, 0], [nd + 0.15, 22], [nd + 0.4, 0]], t), flap: (sm(t, nd + 0.3, nd + 0.45) - sm(t, nd + 0.7, nd + 0.85)) * 0.5 });
      R.setFace(t < dur * 0.6 ? 'stunned' : 'eyebrow'); R.pose(ps(idle(t), { rFwd: 40, lFwd: 40, lean: 16 }, look(lookAt(R, [xd, 3.6, B.z]), 0.9))); env.keyAt(xd + 1, 4.4, -1, 10);
      camPath(cam, 0, [xd + 0.2, 3.5, 0.9 - sm(t, 0, dur) * 0.5], [0, 0, 0], [xd + 0.4, 4.0, B.z], [0, 0, 0], 32); }; },
  // 20 "The second one waddled out of the oven. Not even warm."
  //   Blocking: (a) the oven mouth: a duck waddles out of the orange glow between the flap strips, along the belt; (b) Ruby, behind the belt, pokes it with one finger (suspicious → eyebrow), the duck looks round at the finger.
  (S, cam) => { const env = breadFloor(S); const d = pekin(S, {}); const R = ruby(S, 'suspicious', [-8.5, 0, -7.7], 0);
    return (t, dur) => { const [k, lt] = seg(t, dur, [0.5]); const tb = dur * 0.5; env.update(t + 10);
      if (k === 0) { d.at(-13.5 + 2.2 * t, B.top, B.z, 90); d.update(t, 'waddle', { turn: -30 }); env.keyAt(-9, 4.5, -1, 10); camPath(cam, lt, [-7.4, 4.0, -0.6], [-7.9, 3.9, -1.2], [-12.0, 3.5, B.z], [-11.4, 3.5, B.z], 30); }
      else { env.belt(0); d.at(-9.5, B.top, B.z, 0); const pk = hn([[tb + 0.25, 0], [tb + 0.45, 1], [tb + 0.7, 0.7]], t); d.update(t, 'stand', { turn: pk * 150, nod: -pk * 10, tilt: pk * 8 }); R.setFace(t < tb + 0.75 ? 'suspicious' : 'eyebrow');
        R.pose(ps(idle(t), { rFwd: 30 + pk * 52, rUp: -6, lFwd: 20, lean: 10 + pk * 8, nod: 14 })); env.keyAt(-8, 5, 0, 12); camPath(cam, lt, [-7.6, 5.6, 2.2], [-7.9, 5.5, 1.4], [-8.8, 4.0, -6.0], [-8.8, 4.0, -6.0], 32); } }; },
  // 21 "By ten o'clock, there were forty."
  //   Blocking: high wide of the floor: ducks on the belt, on the oven, on the lamps, wandering the floor; Ruby in the middle turning on the spot with her hands on her head, Tino backing away hugging himself. Camera: crane up and back.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'frazzled', RM, 0); const T = tino(S, 'gasp', [3.2, 0, 3.4], -30); const fl = chaos(S, 24, { seed: 3, avoid: [[RM[0], RM[2], 2.4], [3.2, 3.4, 2.4]], nBelt: 5, area: { x0: -12, x1: 9, z0: -1.5, z1: 9 } });
    return (t, dur) => { env.update(t + 3); fl(t + 3, { k: 1 }); R.pose(ps(idle(t), { rUp: 128, lUp: 128, rFwd: 20, lFwd: 20, turn: Math.sin(t * 4.2) * 55, bodyTurn: Math.sin(t * 4.2 - 0.5) * 22 })); R.setFace(t < dur * 0.5 ? 'frazzled' : 'bugeyes');
      T.pose(ps(idle(t, 1, 2), { rFwd: 60, lFwd: 60, rUp: -30, lUp: -30, lean: -8, turn: Math.sin(t * 3) * 30 })); T.root.position.z = 3.4 + sm(t, 0, dur) * 0.8; env.keyAt(-3, 7, 9, 16);
      camPath(cam, sm(t, 0, dur), [-2.2, 8.4, 14.6], [-2.2, 10.6, 16.2], [-2.6, 2.6, -1], [-2.6, 2.4, -1], 20); }; },
  // 22 "And they had found the bread."  — tracking close along the stopped belt: four ducks pecking loaves to bits (crumbs flying), one standing on top of a loaf like it owns it. Camera: low track left to right.
  (S, cam) => { const env = breadFloor(S); const xs = [-7.5, -5.5, -3.5, -1.5]; const ds = xs.map((x, i) => dk(S, x - 1.0, B.top, B.z + (i % 2 ? 0.25 : -0.2), 90)); const top = dk(S, -9.5, B.top + 0.78, B.z, 20); const cr = xs.map((x, i) => burst25(S, 16, { col: 0xe0b068, size: 0.1, seed: i + 2 }));
    return (t, dur) => { env.update(t); env.belt(0.625); ds.forEach((d, i) => d.update(t, 'peck', { ph: i * 1.7 })); top.update(t, 'stand', { turn: Math.sin(t * 2) * 40, flap: Math.max(0, Math.sin(t * 5)) * 0.4 }); cr.forEach((c, i) => c(t + i * 0.13, 0, [xs[i] - 0.3, B.top + 0.8, B.z], { spread: 1.0, up: 2.2, life: 0.35, grav: 14, loop: 0.35 }));
      env.loaves.forEach(l => { if (l.position.x > -8.5 && l.position.x < -0.5) l.scale.setScalar(1 - sm(t, 0, dur) * 0.4); }); env.keyAt(-5, 4.4, -0.5, 12);
      camPath(cam, sm(t, 0, dur), [-7.6, 3.9, 1.6], [-4.4, 4.0, 1.4], [-7.4, 3.3, B.z], [-4.2, 3.3, B.z], 29); }; },
  // 23 ""Ruby!" yelled Mr. Crust. "Why is there a duck on my head?""
  //   Blocking: (a) low close on Mr. Crust: he yells, then jabs a finger straight up at the duck sitting calmly on his hard hat (it looks down at him); (b) wide two-shot: Ruby on her square winces and shrugs, ducks wander between them.
  (S, cam) => { const env = breadFloor(S); const C = crust(S, 'yell', [0.6, 0, 1.4], -25); const R = ruby(S, 'wince', RM, 30); const hd = pekin(S, { s: 0.8 }); const fl = chaos(S, 26, { seed: 4, avoid: [[RM[0], RM[2], 2.4], [0.6, 1.4, 2.4]], nBelt: 5, area: { x0: -12, x1: 9, z0: -1.5, z1: 9 } });
    return (t, dur) => { env.update(t + 5); fl(t + 5); const [k, lt] = seg(t, dur, [0.56]); const a = 0.75; C.setFace(t < a ? 'yell' : 'scold');
      C.pose(ps(idle(t), talk(t, 1.2), hit([[0, { rUp: 30, lUp: 30, lean: 8 }], [a, { rUp: 30, lUp: 30, lean: 8 }], [a + 0.25, { rUp: 162, lUp: 26, lean: 0, nod: -6 }]], t), { rUp: t > a + 0.3 ? Math.sin(t * 13) * 5 : 0 })); hatDuck(hd, C, 1.02);
      hd.update(t, 'sit', { turn: t < a ? Math.sin(t * 3) * 40 : 0, nod: sm(t, a + 0.2, a + 0.5) * 34 }); R.setFace(k ? 'wince' : 'gasp'); R.pose(ps(idle(t), hit([[dur * 0.56, POSES.rest], [dur * 0.56 + 0.3, POSES.shrug]], t), look(lookAt(R, v3(headOf(C))), 0.5)));
      const h = headOf(C); if (k === 0) { env.keyAt(-1, 4.4, 7, 14); faceCam(cam, lt, v3(h), -12, { dist: 10.8, lens: 32, side: 0.2, up: -1.2, push: 0.8, look: 0.6 }); } else { env.keyAt(-3, 6, 9, 15); camPath(cam, lt, [-2.4, 4.6, 16.3], [-2.4, 4.4, 15.6], [-2.4, 3.8, 1], [-2.4, 3.8, 1], 20); } }; },
  // 24 "I typed fast. "No more ducks.""  — (a) close on Ruby, frazzled, thumbs a blur; (b) insert: "No more ducks." under the ducking message.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'frazzled', RM, 0); const hp = textPhone(S, SCR.comma, { s: 0.2 }); const ph = textPhone(S, SCR.comma);
    return (t, dur) => { env.update(t + 9); const [k, lt] = seg(t, dur, [0.45]); R.pose(ps(idle(t), PHONE, TYPE(t, 3.5), { bob: Math.abs(Math.sin(t * 16)) * 0.03 })); phoneIn(hp, R); hp.userData.glow(1.4); ph.visible = k === 1; ph.userData.show(0); const h = headOf(R);
      if (k === 0) { env.keyAt(-4.5, 4.6, 5, 10); faceCam(cam, lt, v3(h), 0, { dist: 6.6, lens: 34, side: 0.4, up: -0.4, push: 0.5, look: -0.65 }); } else ins(cam, ph, lt, [-5.0, 4.7, 14.6], [-5.4, 4.3, 0.6], { lens: 30, lens2: 31, y: -0.5 }); }; },
  // 25 "My phone added a comma."  — insert: the message sits there… then at 45 % a comma pops in after "No" (punch-in, jolt), and at 82 % it sends.
  (S, cam) => { const env = breadFloor(S); const ph = textPhone(S, SCR.comma);
    return (t, dur) => { env.update(t + 10.5); const a = dur * 0.45, b = dur * 0.82; ph.userData.show(t < a ? 0 : t < b ? 1 : 2); ins(cam, ph, hn([[a - 0.05, 0], [a + 0.3, 1]], t), [-5.0, 4.7, 14.6], [-5.4, 4.3, 0.6], { lens: 30, lens2: 36, y: -0.5 }); shake(cam, t, a, 0.6); }; },
  // 26 ""No, more ducks.""  — close on Ruby reading it out, bug-eyed; a rumble: flour dust sifts down and she slowly looks up (terror). Camera: slow push, trembling.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'bugeyes', RM, 0); const hp = textPhone(S, SCR.comma, { s: 0.2 }); const fl = burst25(S, 60, { col: 0xfff6e0, size: 0.09, opacity: 0.8 });
    return (t, dur) => { env.update(t + 12.5); const a = dur * 0.6, up = sm(t, a, a + 0.3); R.setFace(t < a ? 'bugeyes' : 'terror'); R.pose(ps(idle(t), PHONE, t < a ? talk(t) : {}, { nod: -up * 44, rFwd: -up * 20, lFwd: -up * 20 })); phoneIn(hp, R); hp.userData.show(2); hp.userData.glow(1.6);
      const h = headOf(R); fl(t, a - 0.2, [h.x, h.y + 3.4, h.z], { spread: 2.2, up: -2, life: 1.2, grav: 3 }); env.keyAt(-4.5, 4.6, 5, 10); faceCam(cam, sm(t, 0, dur), v3(h), 0, { dist: 6.9, lens: 35, side: -0.5, up: -0.3, push: 0.7, look: -0.3 }); if (t > a - 0.1) { cam.position.x += Math.sin(t * 50) * 0.03; cam.position.y += Math.sin(t * 43) * 0.03; } }; },
  // 27 "They poured out of the flour chute like popcorn."   (also the HOOK)
  //   Blocking: low wide looking up the floor at the hopper: ducks blast out of the chute in tumbling arcs straight at the lens, bounce and scatter; Ruby at frame left ducks under her arms (terror → yell), flour puffing from the spout.
  //   Camera: low, wide lens, shaking, creeping back.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'terror', [-3.9, 0, 5.2], 10); const pr = pour(S, 260, [[-3.9, 5.2, 2.3], [-1.1, 13.6, 3.8]]); const fl = burst25(S, 70, { col: 0xfff6e0, size: 0.16, opacity: 0.85 });
    return (t, dur) => { env.update(t + 14); pr(t + 0.4); R.setFace(t < dur * 0.45 ? 'terror' : 'yell'); const cw = sm(t, 0.1, 0.45);
      R.pose(ps(idle(t), { rUp: 40 + cw * 100, lUp: 40 + cw * 100, rFwd: 40, lFwd: 40, lean: cw * 22, nod: cw * 12, bob: -cw * 0.25 + Math.abs(Math.sin(t * 14)) * 0.03, rLeg: cw * 18, lLeg: -cw * 12, turn: -20 })); fl(t, 0, SP, { spread: 3, up: 2, life: 0.5, grav: 4, loop: 0.5 }); env.keyAt(-3.5, 3.6, 9, 16);
      camPath(cam, sm(t, 0, dur), [-1.2, 2.1, 12.6], [-1.0, 2.3, 13.8], [-3.0, 4.4, -2], [-3.0, 4.6, -2], 20); cam.position.x += Math.sin(t * 47) * 0.05; cam.position.y += Math.sin(t * 39 + 1) * 0.05; }; },
  // 28 "Nine hundred of them."  — high angle: the white tide spreads across the whole floor from under the chute; Ruby an island on her square, Mr. Crust (duck still on his hat) flinging his arms up. Camera: crane up.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'stunned', RM, 0); const C = crust(S, 'yell', [1.4, 0, 2.6], -20); const hd = pekin(S, { s: 0.8 }); const av = [[RM[0], RM[2], 2.3], [1.4, 2.6, 2.3]]; const base = crowd(640, 9, { avoid: av, z1: 13.5 }), F = duckFlock(S, 640);
    return (t, dur) => { env.update(t + 17); const rad = 7 + t * 12; F.update(t, (i, tt) => { const b = base[i], dd = Math.hypot(b.x - SP[0], b.z - 0.5); if (dd > rad) return null; const o = mill(b, i, tt + 3, 1.2); o.s = Math.min(1, (rad - dd) * 0.5 + 0.2); return o; });
      R.pose(ps(idle(t), { rUp: 50, lUp: 50, rFwd: 20, lFwd: 20, turn: Math.sin(t * 5) * 40 })); C.pose(ps(idle(t), hit([[0, POSES.hips], [0.3, POSES.armsup]], t), { rUp: Math.sin(t * 15) * 6 })); hatDuck(hd, C, 1.02); hd.update(t, 'sit', { turn: Math.sin(t * 2) * 40 }); env.keyAt(-2, 8, 9, 18);
      camPath(cam, sm(t, 0, dur), [-2, 10.6, 13.4], [-2, 12.4, 14.6], [-2, 0.5, 1.2], [-2, 0.2, 1.6], 20); }; },
  // 29 "They ate the rye. They ate the sourdough."
  //   Blocking: (a) down the length of the belt (long lens): a row of ducks pecking, the loaves vanishing one after another in a wave of crumbs; (b) Tino holds the last loaf over his head inside a ring of staring ducks — and hands it over.
  (S, cam) => { const env = breadFloor(S); const fl = chaos(S, 420, { seed: 6, avoid: [[3.4, 3.2, 2.5], [3.6, 12.6, 3.2], [-4.2, 2.6, 2.6]], nBelt: 9 }); const T = tino(S, 'terror', [3.4, 0, 3.2], 0); const lf = breadLoaf(S); const cr = [0, 1, 2, 3].map(i => burst25(S, 18, { col: 0xe0b068, size: 0.11, seed: i + 5 }));
    return (t, dur) => { env.update(t + 19); env.belt(0.625); const [k, lt] = seg(t, dur, [0.5]); fl(t + 19, { face: k ? [3.4, 3.2] : undefined, k: k ? 0.25 : 1 });
      env.loaves.forEach((l, i) => { const u = sm(t, 0.1 + ((l.position.x - B.x0) / 18) * 0.5, 0.35 + ((l.position.x - B.x0) / 18) * 0.5); l.scale.setScalar(Math.max(0.001, 1 - u)); }); cr.forEach((c, i) => c(t, 0.15 + i * 0.14, [-9.5 + i * 3, B.top + 0.5, B.z], { spread: 1.6, up: 3, life: 0.5, grav: 12 }));
      const g = dur * 0.5 + 0.38; T.setFace(t < g ? 'terror' : 'wince'); T.pose(ps(idle(t), hit([[dur * 0.5, { rUp: 160, lUp: 160 }], [g, { rUp: 160, lUp: 160 }], [g + 0.3, { rFwd: 70, lFwd: 70, rUp: -14, lUp: -14, lean: 14, nod: 10 }]], t))); const a = pinky(T, 'R'), b = pinky(T, 'L'); lf.position.set((a.x + b.x) / 2, Math.max(a.y, b.y) - 0.3, (a.z + b.z) / 2 + 0.2); lf.scale.setScalar(1); lf.visible = true;
      if (k === 0) { env.keyAt(0, 5, -1, 12); camPath(cam, lt, [-4.2, 4.8, 3.0], [-4.2, 4.6, 2.2], [-4.2, 3.2, -4.6], [-4.2, 3.2, -4.6], 28); } else { env.keyAt(3, 6.5, 9, 14); camPath(cam, lt, [3.7, 5.6, 12.8], [3.6, 5.4, 12.0], [3.4, 3.9, 3.2], [3.4, 4.0, 3.2], 26); } }; },
  // 30 "One of them clocked in."  — the time clock: a duck on the crate stack stretches up, pulls the red lever down with its bill (ding), then turns to the lens and nods. Camera: 3/4 close, small push.
  (S, cam) => { const env = breadFloor(S); const [cx, cy, cz] = FLOOR.clockTop; const d = dk(S, cx - 0.1, cy + 0.08, cz + 0.1, 150, 0.8); const fl = chaos(S, 300, { seed: 7, nBelt: 6 });
    return (t, dur) => { env.update(t + 21); fl(t + 21); const a = dur * 0.4, pull = hn([[a - 0.2, 0], [a, 1], [a + 0.35, 0.2]], t), tn = sm(t, a + 0.35, a + 0.6); d.root.rotation.y = (150 - tn * 110) * D; d.update(t, 'stand', { neck: -pull * 0.5, nod: -pull * 20 + hn([[dur * 0.8, 0], [dur * 0.8 + 0.12, 20], [dur * 0.8 + 0.3, 0]], t), hop: Math.sin(Math.min(1, pull) * Math.PI) * 0.12 });
      env.lever.rotation.x = pull * 1.1; env.keyAt(5.5, 5.6, -5.5, 12); camPath(cam, sm(t, 0, dur), [4.5, 6.0, -4.9], [4.8, 5.9, -5.3], [7.8, 4.8, -9.6], [7.8, 4.8, -9.6], 30); }; },
  // 31 ""Fix this!" said Mr. Crust. "Mrs. Drake comes at three!""
  //   Blocking: (a) close on Mr. Crust wading through ducks, jabbing a finger at us (scold), the hat duck unmoved; (b) wide two-shot knee-deep in ducks: he flings his other arm toward the time clock, Ruby (frazzled) nods far too fast.
  (S, cam) => { const env = breadFloor(S); const C = crust(S, 'scold', [0.4, 0, 1.4], -28); const R = ruby(S, 'frazzled', RM, 32); const hd = pekin(S, { s: 0.8 }); const fl = chaos(S, 520, { seed: 8, avoid: [[RM[0], RM[2], 2.3], [0.4, 1.4, 2.3]] });
    return (t, dur) => { env.update(t + 23); fl(t + 23); const [k, lt] = seg(t, dur, [0.42]); const b = dur * 0.42; C.setFace(t < b ? 'scold' : 'furious');
      C.pose(ps(idle(t), talk(t, 1.2), hit([[0, { rFwd: 40 }], [0.2, { rFwd: 88, rUp: -8, lean: 8 }], [b, { rFwd: 88, rUp: -8, lean: 8 }], [b + 0.3, { rFwd: 20, lUp: 112, lean: 0, turn: 30 }]], t), { lUp: t > b + 0.3 ? Math.sin(t * 12) * 6 : 0 })); hatDuck(hd, C, 1.02); hd.update(t, 'sit', { turn: Math.sin(t * 2.2) * 30 });
      R.pose(ps(idle(t), { rUp: 30, lUp: 30, rFwd: 30, lFwd: 30, nod: Math.sin(t * 18) * 9 }, look(lookAt(R, v3(headOf(C))), 0.5))); const h = headOf(C);
      if (k === 0) { env.keyAt(-1.5, 4.6, 7.5, 14); faceCam(cam, lt, v3(h), -20, { dist: 10.8, lens: 32, side: 0.2, up: -0.8, push: 0.8, look: 0.6 }); } else { env.keyAt(-3, 6, 9, 15); camPath(cam, lt, [-2.5, 4.9, 16.3], [-2.5, 4.6, 15.5], [-2.5, 3.6, 1], [-2.5, 3.6, 1], 20); } }; },
  // 32 "Mrs. Drake buys bread for every store in the country."
  //   Blocking: Ruby's mental picture: Mrs. Drake, low angle, in front of a map of the country dotted with loaves ("EVERY STORE."); hands on hips, she checks her watch, then raises one eyebrow at us. Camera: low push-in.
  (S, cam) => { S.userData.look = 'flash'; S.background = new THREE.Color(0x2a1a14); S.add(new THREE.HemisphereLight(0xfff0dc, 0x5a4030, 0.9)); const k1 = new THREE.DirectionalLight(0xffe2b8, 2.6); k1.position.set(-6, 9, 10); k1.castShadow = true; k1.shadow.mapSize.set(1024, 1024); Object.assign(k1.shadow.camera, { left: -10, right: 10, top: 12, bottom: -4 }); S.add(k1);
    const r1 = new THREE.DirectionalLight(0xffb070, 1.6); r1.position.set(6, 7, -8); S.add(r1); const mt = mapTex(); const map = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 6.6), new THREE.MeshStandardMaterial({ map: mt, roughness: 0.9 })); map.position.set(0, 6.5, -4.5); map.receiveShadow = true; S.add(map);
    const fr = new THREE.Mesh(new THREE.BoxGeometry(7.1, 7.1, 0.3), new THREE.MeshStandardMaterial({ color: 0x5a3212, roughness: 0.7 })); fr.position.set(0, 6.5, -4.72); S.add(fr); const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.MeshStandardMaterial({ color: 0x7a2a1c, roughness: 1 })); wall.position.set(0, 10, -5); S.add(wall);
    const flo = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshStandardMaterial({ color: 0x4a3626, roughness: 0.6 })); flo.rotation.x = -Math.PI / 2; flo.receiveShadow = true; S.add(flo); const A = drake(S, 'stern', [0, 0, 0], 8); const lv = [-3.6, 3.4].map(x => { const c = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.6, 1.6), new THREE.MeshStandardMaterial({ color: 0xc8a468, roughness: 0.9 })); c.position.set(x, 1.3, -3.2); c.castShadow = true; S.add(c); return c; });
    return (t, dur) => { const a = dur * 0.36, b = dur * 0.7; A.setFace(t < b ? 'stern' : 'eyebrow'); A.pose(ps(idle(t), hit([[0, POSES.hips], [a, POSES.hips], [a + 0.3, { rUp: 28, rFwd: -8, lFwd: 74, lUp: -26, nod: 24, turn: 14 }], [b, { rUp: 28, rFwd: -8, lFwd: 74, lUp: -26, nod: 24, turn: 14 }], [b + 0.28, { rUp: 28, lUp: 28, rFwd: -8, lFwd: -8, nod: -4, tilt: 6 }]], t)));
      camPath(cam, sm(t, 0, dur), [1.6, 2.4, 9.8], [1.1, 2.8, 7.6], [0, 4.4, 0], [0, 4.5, 0], 27); }; },
  // 33 "One bad visit, and the factory closes."
  //   Blocking: low two-shot, Ruby and Mr. Crust shoulder to shoulder in a sea of ducks, both staring at the lens in dread (nervous / wince); at 40 % a duck flaps down onto Ruby's head too. They gulp together. Camera: low, slow push.
  (S, cam) => { const env = breadFloor(S); const R = ruby(S, 'nervous', [-4.6, 0, 1.2], 6); const C = crust(S, 'wince', [0.2, 0, 1.2], -6); const hd = pekin(S, { s: 0.8 }), rd = pekin(S, { s: 0.8 }); const fl = chaos(S, 520, { seed: 10, avoid: [[-4.6, 1.2, 2.3], [0.2, 1.2, 2.3], [-2.2, 14.0, 4.4]] });
    return (t, dur) => { env.update(t + 26); fl(t + 26); const a = dur * 0.4, g = dur * 0.72; const gulp = (tt) => ({ nod: hn([[g, 0], [g + 0.14, 10], [g + 0.36, 0]], tt), bob: -sm(tt, g, g + 0.14) * 0.05 + sm(tt, g + 0.14, g + 0.36) * 0.05 });
      R.setFace(t < a + 0.15 ? 'nervous' : t < g ? 'wince' : 'blank'); R.pose(ps(idle(t), gulp(t), hit([[a, {}], [a + 0.12, { bob: -0.12, nod: 8 }], [a + 0.4, {}]], t))); C.setFace(t < g ? 'wince' : 'weepy'); C.pose(ps(idle(t, 1, 2), gulp(t + 0.06), { rFwd: 60, rUp: -30, lFwd: 60, lUp: -30 }));
      hatDuck(hd, C, 1.02); hd.update(t, 'sit', { turn: Math.sin(t * 2) * 30 }); const h = headOf(R), u = sm(t, a - 0.5, a), p = arc([-9, 9, 4], [h.x, h.y + 0.7, h.z], 1.5, u); rd.at(p[0], p[1], p[2], 0); rd.update(t, u < 1 ? 'flap' : 'sit', { turn: u < 1 ? 0 : Math.sin(t * 3) * 30 }); rd.root.visible = u > 0.02; env.keyAt(-2.2, 3.4, 8, 15);
      camPath(cam, sm(t, 0, dur), [-2.2, 2.3, 14.6], [-2.2, 2.6, 13.2], [-2.2, 4.3, 1.2], [-2.2, 4.4, 1.2], 21); }; },
];
