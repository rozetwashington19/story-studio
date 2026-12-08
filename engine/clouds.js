// Sky clouds (owner request 2026-11-18: "get some clouds in the sky" — every outdoor sky gets clouds from now on).
// clouds(S, opts) builds soft puffy cumulus clouds in a band far behind the set and makes them drift slowly.
// It is called automatically by dayLight(), the themed worlds' rig() (day + night variants), hill(), ocean(), stoop() and cityNight().
// Default style is MISTY (owner 2026-12-08): soft see-through vapour layers + a hazy horizon bank — mistClouds(). { style: 'puffy' } = the old solid cumulus.
// For a custom sky call it yourself:  clouds(S)  (day)  ·  clouds(S, { night: true })  (dim moonlit)  ·  clouds(S, { tint: 0xffc8a0 })  (sunset).
// Drift needs no code in the shot: it registers itself in S.userData.tickers, which engine/main.html runs every frame.
// opts: n (count), y [min,max] height, z [near,far] distance behind the origin (negative), x half-width, size, speed (units/s),
//       tint (colour), night (dark blue-grey, dimmer), opacity, seed, front (also put a few clouds behind the camera side, for reverse shots)
import * as THREE from 'three';

function rng(seed = 1) { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
// Owner 2026-12-01 (reference short): soft, smooth, puffy cumulus — many round lobes heaped on a flat base, bright sunlit tops, cool grey-blue
// undersides, a soft glowing rim on every lobe, and haze toward the horizon. Replaces the old faceted low-poly clouds.
const geo = new THREE.SphereGeometry(1, 22, 14);
const VS = `varying vec3 vN; varying vec3 vW; varying vec3 vV;
void main(){ vec3 q=position*2.3+vec3(modelMatrix[3].x*0.37,modelMatrix[3].y*0.53,modelMatrix[3].z*0.29); float bump=sin(q.x*1.7+sin(q.y*2.1))*sin(q.y*1.9+q.z*1.3)*sin(q.z*1.5+q.x*0.9);
  vec4 w=modelMatrix*vec4(position+normal*bump*0.11,1.0); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); vV=normalize(cameraPosition-w.xyz); gl_Position=projectionMatrix*viewMatrix*w; }`;
const FS = `uniform vec3 top; uniform vec3 under; uniform vec3 rimCol; uniform vec3 haze; uniform vec3 sunDir; uniform float base; uniform float height; uniform float opacity; uniform float hazeAmt;
varying vec3 vN; varying vec3 vW; varying vec3 vV;
void main(){ vec3 n=normalize(vN);
  float h=clamp((vW.y-base)/height,0.0,1.0);                       // 0 at the flat base, 1 at the top of the cloud
  float lit=clamp(dot(n,normalize(sunDir))*0.5+0.5,0.0,1.0);        // wrapped light: soft shading across each lobe
  float up=n.y*0.5+0.5;                                             // lobes darken toward their own undersides (self-shadow)
  float k=clamp(0.05+0.45*h+0.6*lit*up, 0.0, 1.0); vec3 c=mix(under, top, k*k*(3.0-2.0*k));
  float fr=pow(1.0-clamp(dot(n,normalize(vV)),0.0,1.0),2.6);        // fresnel: the bright, slightly see-through rim on every lobe
  c=mix(c, rimCol, fr*0.6);
  float toward=pow(max(dot(-normalize(vV),normalize(sunDir)),0.0),10.0);   // looking toward the sun: edges light up (silver lining), lobes glow through
  c+= vec3(1.0,0.9,0.75)*(fr*0.9+0.04)*toward;
  c=mix(c, haze, hazeAmt);                                          // aerial haze: far clouds melt into the sky
  gl_FragColor=vec4(c, opacity*(1.0-fr*0.18)); }`;

export function clouds(S, opts = {}) {
  // Owner 2026-12-08 (reference screenshot): default sky clouds are now MISTY — soft, see-through, feathered layers that melt into the
  // haze, not solid puffs. style: 'puffy' brings back the old solid cumulus (night skies keep 'puffy' only if asked).
  if ((opts.style ?? 'mist') === 'mist') return mistClouds(S, opts);
  return puffyClouds(S, opts);
}

// ---------- misty clouds (owner 2026-12-08) ----------
// Billboards far behind the set, each painted from fractal noise: dense soft cores, ragged feathered edges with no hard outline, a bright top and a
// cool grey-lavender base, low contrast so they look like vapour. Three layers: a thick hazy BANK hugging the horizon (melts into the sky glow),
// MID heaps above it, and thin streaky WISPS high up. Drifts slowly via S.userData.tickers like the old clouds.
// opts: n (mid heaps), wisps, bank (true/false), y [min,max], z [near,far] (negative), x half-width, size, speed, tint, night, opacity, seed, front, sunDir
function vnoise(seed) { const R = rng(seed), P = new Float32Array(256), Q = new Uint8Array(512);
  for (let i = 0; i < 256; i++) { P[i] = R(); Q[i] = i; } for (let i = 255; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [Q[i], Q[j]] = [Q[j], Q[i]]; } for (let i = 0; i < 256; i++) Q[i + 256] = Q[i];
  const h = (x, y) => P[Q[(Q[x & 255] + y) & 255]]; const f = t => t * t * (3 - 2 * t);
  return (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = f(x - xi), yf = f(y - yi);
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1); return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf; }; }
const mistTex = {};
// kind: 'bank' (very wide, flat-topped haze), 'heap' (soft rounded mass), 'wisp' (thin stretched streaks)
function mistTexture(kind, seed) {
  const key = kind + seed; if (mistTex[key]) return mistTex[key];
  const W = kind === 'heap' ? 384 : 512, H = kind === 'wisp' ? 128 : kind === 'bank' ? 160 : 224;
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); const img = x.createImageData(W, H);
  const N = vnoise(seed), N2 = vnoise(seed * 7 + 3);
  const sx = kind === 'wisp' ? 2.6 : kind === 'bank' ? 7 : 4.2, sy = kind === 'wisp' ? 8 : kind === 'bank' ? 3.2 : 3.6;   // match the billboard's aspect so puffs stay round            // wisps: noise stretched sideways into streaks
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const u = i / W, v = j / H;                                                        // v 0 = top of the texture
    // warped fBm (5 octaves): billowy, irregular, no repeating blobs
    const wx = N2(u * 3, v * 3) * 0.6, wy = N2(u * 3 + 5, v * 3 + 9) * 0.6;
    let a = 0, amp = 0.5, fr = 1; for (let o = 0; o < 5; o++) { a += amp * N((u * sx + wx) * fr, (v * sy + wy) * fr); amp *= 0.5; fr *= 2.03; }
    // envelope: where the cloud lives inside the billboard
    const ex = Math.min(1, Math.min(u, 1 - u) / (kind === 'bank' ? 0.18 : 0.3));
    let ey;
    if (kind === 'bank') ey = Math.min(1, Math.max(0, (v - 0.12 - 0.22 * N(u * 3.5, 1.7)) / 0.45));      // ragged top, solid toward the bottom
    else if (kind === 'wisp') ey = Math.max(0, 1 - Math.abs(v - 0.5 - 0.15 * (N(u * 2.5, 4) - 0.5)) / 0.32);
    else { const dy = (v - 0.62) / 0.5, dx = (u - 0.5) / 0.5; ey = Math.max(0, 1 - (dx * dx + dy * dy * (v > 0.62 ? 3.2 : 1.1))); }  // rounder top, flatter base
    const fb = kind === 'bank' ? Math.min(1, (1 - v) / 0.18) : 1;                    // bank fades out at its base too (no seam)
    const env = ex * ex * (3 - 2 * ex) * Math.min(1, ey * 1.6) * fb * (kind === 'heap' ? 0.75 + 0.5 * N2(u * 5 + 2, v * 5 + 7) : 1);   // ragged outline
    const d = Math.max(0, a * 1.35 - 0.3) * env;                                    // density
    const al = kind === 'wisp' ? Math.min(1, d * 1.5) * 0.7 : Math.min(1, Math.pow(d * 1.9, 1.35));   // feathered: alpha ramps up slowly, no hard edge
    // shading (baked, multiplied by the sprite colour later): bright top, cool grey-lavender base, denser cores slightly darker inside
    const lit = Math.min(1, Math.max(0, 1.05 - v * 0.75 + (a - 0.5) * 0.5));
    const r = 196 + 59 * lit, g = 202 + 53 * lit, b = 222 + 33 * lit;
    const k = (j * W + i) * 4; img.data[k] = r; img.data[k + 1] = g; img.data[k + 2] = b; img.data[k + 3] = Math.round(al * 255);
  }
  x.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.generateMipmaps = false;
  return (mistTex[key] = t);
}
export function mistClouds(S, { n = 8, wisps = 6, bank = true, y = [24, 90], z = [-100, -190], x = 150, size = 1, mistSize = 1, speed = 0.5, tint = 0xffffff, night = false,
  opacity = 1, seed = 7, front = true } = {}) {
  const R = rng(seed + 11);
  const mscale = mistSize;   // `size` (made for the puffy clouds, which did not scale with distance) is ignored: misty clouds already size themselves by distance
  const col = night ? new THREE.Color(0x6c7cb0) : new THREE.Color(0xffffff).multiply(new THREE.Color(tint).lerp(new THREE.Color(0xffffff), 0.35));
  const op = (night ? 0.75 : 1) * opacity;
  const all = [];
  const add = (kind, vseed, px, py, pz, w, h, o, sp) => {
    const m = new THREE.SpriteMaterial({ map: mistTexture(kind, vseed), color: col, transparent: true, opacity: o * op, depthWrite: false, fog: false });
    const s = new THREE.Sprite(m); s.position.set(px, py, pz); s.scale.set(w * mscale, h * mscale, 1); s.renderOrder = -1; S.add(s);
    all.push({ s, x0: px, sp: speed * sp });
  };
  const ring = (zz) => [zz, ...(front ? [-zz] : [])];
  // 1) horizon bank: wide overlapping haze sitting low, its base below the horizon so it melts into the sky glow
  // everything is sized by its distance (kz), so a set that asks for close clouds (a courtyard) or far ones (mountain skies) keeps the same look
  const zb = -Math.max(Math.abs(z[0]), Math.abs(z[1])) * 1.05, kb = Math.abs(zb) / 185;
  if (bank) for (const zz of ring(zb)) for (let i = 0; i < 6; i++) {
    const px = -x * 1.6 + (i + R() * 0.5) * x * 0.62;
    add('bank', 1 + (i % 4), px, (8 + R() * 8) * kb, zz + (R() - 0.5) * 20 * kb, (160 + R() * 60) * kb, (52 + R() * 16) * kb, 0.9 + R() * 0.1, 0.4);
  }
  // 2) mid heaps: soft rounded masses, lower = bigger and denser
  for (let i = 0; i < n; i++) { const px = -x + 2 * x * (i + R() * 0.7) / n, h = (i * 0.618 + R() * 0.3) % 1, py = y[0] + h * (y[1] - y[0]) * 0.75, pz = z[0] + R() * (z[1] - z[0]);
    const w = (80 + R() * 60) * (1.15 - h * 0.35) * Math.abs(pz) / 145; add('heap', 10 + (i % 6), px, py, pz, w, w * (0.5 + R() * 0.12), 0.8 + R() * 0.2, 0.7 + R() * 0.6); }
  if (front) for (let i = 0; i < Math.ceil(n / 3); i++) { const pz = Math.abs(z[0]) + R() * 60, w = (50 + R() * 40) * pz / 120; add('heap', 20 + i, -x + R() * 2 * x, y[0] + R() * 14, pz, w, w * 0.45, 0.8, 0.8); }
  // 3) high wisps: thin, stretched, faint
  for (let i = 0; i < wisps; i++) { const pz = z[1] + R() * 0.25 * Math.abs(z[1]), w = (70 + R() * 70) * Math.abs(pz) / 180;
    add('wisp', 30 + (i % 4), -x + R() * 2 * x, y[0] + (y[1] - y[0]) * (0.55 + R() * 0.6), pz, w, w * (0.12 + R() * 0.06), 0.45 + R() * 0.35, 1.2); }
  const tick = (t) => { for (const c of all) c.s.position.x = c.x0 + c.sp * t; };
  (S.userData.tickers = S.userData.tickers || []).push(tick); tick(0);
  return { group: all.map(c => c.s), update: tick };
}

export function puffyClouds(S, { n = 14, y = [20, 42], z = [-55, -140], x = 130, size = 1, speed = 0.6, tint = 0xffffff, night = false, opacity = 1, seed = 7, front = true, sunDir = [0.35, 1, 0.25] } = {}) {
  const R = rng(seed);
  const tc = new THREE.Color(tint);
  const top = night ? new THREE.Color(0x343d5c) : new THREE.Color(0xdfe6f2).multiply(tc);
  const under = night ? new THREE.Color(0x1c2238) : new THREE.Color(0x5d6984).lerp(tc, 0.12);
  const rim = night ? new THREE.Color(0x5c6a94) : new THREE.Color(0xf4f6fa).lerp(tc, 0.5);
  const haze = night ? new THREE.Color(0x202840) : new THREE.Color(0xc8d6ea).lerp(tc, 0.4);
  const op = (night ? 0.85 : 1) * opacity;
  const all = [];
  const make = (cx, cy, cz, s) => {
    const g = new THREE.Group(); g.position.set(cx, cy, cz); g.scale.setScalar(s); S.add(g);
    const w = 3.5 + R() * 4, tiers = 2 + Math.floor(R() * 2);
    const m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, fog: false, transparent: op < 1, depthWrite: true,
      uniforms: { top: { value: top }, under: { value: under }, rimCol: { value: rim }, haze: { value: haze }, sunDir: { value: new THREE.Vector3(...sunDir) },
        base: { value: cy }, height: { value: 5.5 * s }, opacity: { value: op }, hazeAmt: { value: Math.min(0.32, Math.max(0, (-cz - 70) / 200)) } } });
    const puff = (px, py, pz, r, sy = 1) => { const p = new THREE.Mesh(geo, m); p.position.set(px, py, pz); p.scale.set(r * (1.05 + R() * 0.2), r * sy, r); p.castShadow = false; g.add(p); };
    // flat base: a row of wide, squashed lobes whose bottoms line up
    const nb = 6 + Math.floor(R() * 3);
    for (let i = 0; i < nb; i++) { const u = i / (nb - 1) - 0.5, r = 1.7 + R() * 0.8; puff(u * w * 2 * 0.9, r * 0.5, (R() - 0.5) * 1.4, r, 0.62); }
    // cauliflower tiers: rounder lobes heaped up, smaller and fewer toward the top, biggest near the middle
    for (let t = 1; t <= tiers; t++) {
      const k = 6 + Math.floor(R() * 3) - t, span = w * (1.0 - t * 0.22);
      for (let i = 0; i < k; i++) { const u = k === 1 ? 0 : i / (k - 1) - 0.5, r = (2.1 - t * 0.35 + R() * 0.8) * (1 - Math.abs(u) * 0.5);
        puff(u * span * 2 + (R() - 0.5) * 0.8, 0.6 + t * 1.45 + R() * 0.5, (R() - 0.5) * 1.8, r); }
    }
    // a few small bumps on the outline so the silhouette stays lumpy
    for (let i = 0; i < 5; i++) puff((R() - 0.5) * w * 1.8, 1.2 + R() * 2.4, 1.2 + R() * 0.6, 0.6 + R() * 0.5);
    all.push({ g, x0: cx, sp: speed * (0.6 + R() * 0.8) });
  };
  for (let i = 0; i < n; i++) make(-x + (2 * x) * (i + R() * 0.8) / n, y[0] + R() * (y[1] - y[0]), z[0] + R() * (z[1] - z[0]), (2.2 + R() * 2.4) * size);
  if (front) for (let i = 0; i < Math.ceil(n / 3); i++) make(-x + R() * 2 * x, y[0] + R() * (y[1] - y[0]), 70 + R() * 60, (1.6 + R() * 1.6) * size);
  const tick = (t) => { for (const c of all) c.g.position.x = c.x0 + c.sp * t; };
  (S.userData.tickers = S.userData.tickers || []).push(tick); tick(0);
  return { group: all.map(c => c.g), update: tick };
}

// skySun(S, dir, { color, size, glow }) — the sun in the sky (owner 2026-12-01, reference short): a crisp creamy disc with a bright core, a soft halo,
// and a big warm glow that tints the sky around it (blue sky turns beige near the sun). Everything sits far along `dir`, so clouds pass in
// front of it and catch a bright silver lining. dayLight() adds one automatically; it only shows when the camera looks toward the sun —
// for a backlit hero shot give dayLight a sunPos with negative z (in front of the camera) or aim the camera at it.
function radial(stops, n = 512) { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d');
  const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); stops.forEach(([o, col]) => g.addColorStop(o, col)); x.fillStyle = g; x.fillRect(0, 0, n, n);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
let discTex = null, glowTex = null;
function texes() {
  if (!discTex) discTex = radial([[0, 'rgba(255,255,252,1)'], [0.3, 'rgba(255,253,244,1)'], [0.4, 'rgba(255,248,228,1)'], [0.44, 'rgba(255,240,210,0.6)'],
    [0.52, 'rgba(255,232,195,0.22)'], [0.75, 'rgba(255,225,185,0.07)'], [1, 'rgba(255,220,180,0)']]);
  if (!glowTex) glowTex = radial([[0, 'rgba(255,236,205,0.75)'], [0.12, 'rgba(255,228,190,0.5)'], [0.35, 'rgba(255,215,170,0.2)'], [0.65, 'rgba(255,205,160,0.06)'], [1, 'rgba(255,200,150,0)']]);
  return [discTex, glowTex]; }
export function skySun(S, dir, { color = 0xffffff, size = 30, glow = 1, dist = 240 } = {}) {
  const [dt, gt] = texes(); const d = new THREE.Vector3(...dir).normalize();
  const mk = (tex, sc, col, op, ro, add) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: col, opacity: op, fog: false, depthWrite: false,
      transparent: true, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: true }));
    sp.position.copy(d.clone().multiplyScalar(dist + ro)); sp.scale.setScalar(sc); sp.renderOrder = -2 + ro * 0.001; S.add(sp); return sp; };
  const sky = mk(gt, size * 9, new THREE.Color(color).lerp(new THREE.Color(0xffd8a8), 0.4), 0.85 * glow, 20, false);   // wide warm sky glow (behind)
  const disc = mk(dt, size, new THREE.Color(color).multiplyScalar(2.6), 1, 0, true);                                                                     // the disc + halo
  return { disc, sky };
}
