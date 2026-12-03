# Toolkit reference (`engine/kit.js` — import everything from `'../../engine/kit.js'`)

Coordinates: y up, characters stand on y=0 facing +Z, camera usually at +Z looking toward -Z. 1 unit = 1 Roblox stud.
Avatar: 5.3 tall. Head center y≈4.64, torso y 2–4, legs 0–2. Sitting on the ground: `root.position.y = -1.45` + `SIT` pose.

## Characters
`makeAvatar(opts)` → `A` with `A.root` (Group), joints `A.body A.neck A.armR A.armL A.legR A.legL`, `A.headMesh`,
`A.pose(p)`, `A.setFace(name)`, `A.blob` (contact shadow).
opts: `skin` ('tan'|'light'|'brown'|'yellow'|'pale'), `shirt` (hex), `shirtStyle` ('plain'|'hoodie'|'shirt'|'blazer'|'tee'),
`pants` (hex), `pantsStyle` ('jeans'|'plain'), `hair` (see below), `hairCol`, `hairSeed` (varies part side / spike layout; default from `name`), `hat` (bool, top hat), `hatCol`,
`face`, `name` (required — used by the collision checker), `blob` (false = no contact shadow), `cast` (cast real shadows).
`add(S, A, [x,y,z], rotYdeg)` places it. Presets: `LEO TEACH DAD COUS EX[0..4]` (episode 001 — make new ones).

Pose object (degrees, all optional): `rUp lUp` (arm raised sideways, 150 = overhead; negative = inward),
`rFwd lFwd` (arm forward; 90 = pointing; 125 = hand to mouth), `rLeg lLeg` (leg forward), `rLegOut lLegOut`,
`nod` (+ = look down), `turn` (head yaw, + = to its left/screen right), `tilt` (head roll), `lean` (body forward),
`bodyTurn bodyTilt`, `bob` (body up/down).
Sitting: `sitOn(A, seatTopY)`, `sitGround(A)`. Spacing minimums: `SPACING` (sideBySide 4.3, armsOut 6.5, facing 2.6, facingArmsForward 4.6).
Collision check: `engine/clips.js` (`render.py … clips`); whitelist intended touches with `S.userData.allowContact`.
Library: `POSES.rest hips armsup wave point shrug slump shock spit sprawl`, `SIT HUDDLE HUG`.
Helpers: `addPose(a,b)` sum, `lerpPose(a,b,t)`, `track([[t0,pose],[t1,pose],…], t, easeFn)` keyframes,
`idle(t,k,seed)`, `walk(t,speed,amp)`, `sob(t,k)` crying shake, `ease`, `snap` (fast-out).

## Hair, facial hair and age (`engine/hair.js`)
Sculpted, one merged mesh per avatar. `hair:` style, `hairCol:` color (`HAIR_COLORS.black darkbrown brown auburn ginger blonde
platinum saltpepper gray silver white`), `beard:` `stubble` `mustache` `goatee` `full` `walrus` (`beardCol` optional),
face details `wrinkles: true` (forehead lines, crow's feet, smile lines), `freckles: true`, `rosy: true` (pink cheeks).
Pick by age group — give every character in an episode a different style + color:
| age | hair styles | extras |
|---|---|---|
| baby / toddler | `tuft` | `rosy` |
| kids (6–12) | `short` `spiky` `curly` `pigtails` `puffs` `ponytail` `bob` `braids` `swoop` | `freckles`, `rosy` |
| teens | `swoop` `spiky` `mohawk` `long` `ponytail` `braids` `buzz` `afro` | — |
| adults | `slick` `crew` `receding` `bun` `lowbun` `long` `bob` `afro` `buzz` `braids` | `stubble` `mustache` `goatee` `full`; a few gray strands = `saltpepper` |
| elderly | `balding` `combover` `perm` `lowbun` `bun` `slick` `bob` (gray/silver/white) | `wrinkles`, `full` `walrus` `mustache` |
New styles: add a `case` in `hairGeometry()` using `shell({line, upper, thick, flare, edge, clumps, swirl})`, `lock(points, r)`, `cone`,
`ball`, `ring` (head-local: front +Z, top y=0.61, brows y≈0.28, mouth y≈-0.13 — keep fringes above y≈0.32 and beards below -0.22 in front).
Textures: streaky glossy clumps by default; `COILY` styles (afro curly puffs braids perm) get a coily texture.
Check: `python3 tools/hair_lineup.py out.jpg [style …]` (`SET=new` = age-group set) and `python3 tools/face_lineup.py out.jpg face@style+beard+color+wfr …`.

## Owner hair models (owner 2026-11-27 — `engine/hairs/`, `tools/import_hair.py`)
The owner uploads Roblox hair accessories (OBJ + MTL + diffuse PNG). Import: `python3 tools/import_hair.py <name> <file.obj> <diffuse.png>` → `engine/hairs/<name>.obj/.png` + an entry in
`engine/hairs/index.json` ({ rot, scale, off, tint, note }). Use like any style: `makeAvatar({ hair: 'shag', hairCol: HAIR_COLORS.blonde })` — `hairCol` tints it (TINT=1, default).
Fitting: Roblox hair faces −Z in some exports and +Z in others — check `rot` (0 or 180) first, then `scale` (~1.05–1.1) and `off` (y ≈ +0.1 so fringes sit at the brow, not over both eyes).
Edit index.json and re-render (`STYLES="shag shag+_+blonde" python3 tools/hair_lineup.py out.jpg`) — no re-import needed. Low-res textures are upscaled seamlessly to 1024 at import.
Hats: beanie/helmet/hardhat/bandana/hood hide them like sculpted hair; a `cap` sits on top and the big models poke through it — don't combine.
Import details: parts are split automatically; inside-out duplicate shells (Roblox toon outlines) are kept as `o outline` and drawn as a thin near-black rim (front faces, MeshBasic);
`PARTS=largest` drops extra pieces baked into an accessory (e.g. glasses). Some accessories are built for taller heads: lift them (`off` y up to ~0.5) and shrink a little (`scale` ~0.9) so the fringe clears the eyes (our eyes sit at head-local y ≈ 0.19).
Models: `shag` (messy layered shag, side-swept fringe over the character's right eye — for close-ups favour a 3/4 from their left so both eyes read; teens / young adults) ·
`spikes` (big spiky anime hair with a toon outline, fringe just above the eyes, short at the back; teens / young adults, action heroes) ·
`wolfcut` (long layered wavy wolf cut, wispy fringe with the eyes showing through, falls onto the shoulders at the back; teens / young adults, any gender — skip backpacks/capes/hoods with it, the back hair runs into them) ·
`sweep` (thick layered hair with a heavy side-swept fringe over the character's right eye, ends at the jaw; teens / young adults — like `shag` but fuller and darker-shaded; don't give both to two characters in one scene) ·
`slickback` (swept-back messy hair, face fully clear, longer layered strands at the back of the neck — from directly behind a little scalp shows between the strands, so avoid long back-of-head shots; teens / young adults) · `slickbackdye` (the same cut in its original black with a purple-dyed underlayer; fixed colour, `hairCol` ignored) ·
`tousled` (short messy spiky hair, pointed fringe above the eyes, sticks out at the sides; kids / teens / young adults — smaller and softer than `spikes`; its source texture was one flat colour, so it uses a generated fine-strand texture) ·
`scruffy` (full, scruffy, choppy hair with a jagged fringe touching the eyebrows, covers the whole back of the head; kids / teens / young adults — rounder and fuller than `tousled`; generated strand texture too) ·
`capcut` (messy layered hair under a black distressed baseball cap, brim forward, chains on the back strap — the hair takes `hairCol`, the cap keeps its own colours; street / skater / cool teens. It already is a hat: don't add `cap`/beanie/helmet outfit items) ·
`feathered` (short feathered layered hair, side-swept fringe above the eyes, tapered at the nape; kids / teens / young adults — the neatest of the imported cuts, good for an everyday lead) ·
`longsweep` (long straight hair to the waist, centre part, side-swept fringe over the character's right eye, strands falling in front of the shoulders; teens / adults — the only long imported style; covers the back to the waist, so no backpacks/capes; favour 3/4 shots from the character's left for close-ups) ·
`shaggymullet` (big shaggy layered hair with a long curtain fringe the eyes peek through, wispy flyaways, longer at the nape; emo / alt teens and young adults — eyes read but are half-hidden, so lean on the mouth for big emotions) · `shaggymulletpink` (the same cut in its original pastel pink-lavender; fixed colour) ·
`overshoulder` (very long hair, centre part, face fully clear, brushed over the character's left shoulder to the waist in front and down the back; teens / adults — the open-faced long style, good for emotional close-ups; no backpacks/capes; the front lock hangs over the chest, so keep held props to the other hand) · `overshoulderrose` (the same in its original rose-blonde with darker roots; fixed colour) ·
`gothic` (long straight hair with blunt bangs above the eyes and a black spiked lace headdress with cross clips and a big bow at the back — the hair takes `hairCol`, the headdress stays black; goth / alt / fantasy / vampire characters; a little skin shows under the bow from directly behind, so avoid long back-of-head shots) · `gothicwhite` (the same with its original white hair; fixed colour) ·
`ringlets` (smooth glossy hair with side-swept bangs and two low pigtails ending in curly ringlets; kids / teens, cute or sweet characters — the nape shows between the pigtails from behind, as real pigtails do) ·
`crop` (short neat crop close to the head with a straight fringe just above the eyes; kids / teens / adults, school, sports, everyday — the simplest imported cut, fits under nothing else: no hats) · `cropfade` (the same in its original near-black fading to brown at the edges; fixed colour). Its source was low-poly, so it was smoothed at import. ·
`curlymop` (messy curly mop with wispy curls flicking out, fringe above the eyes, short at the back — the back of the head shows below it, like a short undercut; kids / teens / young adults) ·
`curlybuns` (curly hair pulled up into two high puffs, curly bangs, long ringlet tendrils framing the face; kids / teens / young adults, playful or sweet — it's an updo, so the lower back of the head is bare from behind) ·
`longwaves` (long wavy hair past the shoulders, soft side-swept bangs with both eyes clear, loose waves falling in front of the shoulders; teens / adults — wavy counterpart to `longsweep`/`overshoulder`; no backpacks/capes).
Importer option `CONTRAST=0.55` softens strong dark streaks in a source texture (they become stripes on light colours; used on `longsweep`). Index options also include `tilt` (degrees, tips the front of a model up — used on `capcut` so the brim clears the eyes) and `fixedTex` (written by the importer for parts that keep their own colours).
**Owner accessory models (`engine/accessories/`, loaded by engine/models.js):** use the name as an outfit item — `outfit: ['roundshades']` (`{ col }` tints only models imported with TINT=1).
Import: `DIR=accessories python3 tools/import_hair.py <name> <file.obj> <tex.png>` (+ `PARTS=rest` / `SKIP_PARTS=…` / `NOCENTER=1` / `TINT=0` to cut a piece out of a hair file). `scale` may be `[x, y, z]`.
Accessories: `grayphones` (grey over-ear headphones with a thin band, came with `curlymop`; same fit settings as the hair) · `studiophones` (white over-ear studio headphones, came with `capcut`; fits any head and hairstyle, sits over the ears — skip it with `wolfcut`/long hair that hides the ears) · `roundshades` (round dark sunglasses, silver wire frame, came with `spikes`; fits every head and hairstyle — the eyes are hidden, so the face reads from the mouth: pick faces with a clear mouth, and take them off for the emotional beat).

## Shadows / silhouettes
`wallShadow(S, opts, [x, z], {profile, size, mat})` flat black figure on a wall facing +Z (put z just in front of the wall);
`.flat` group (move it), `.pose()`, `.root.rotation.y` to flip profile. `flat.position.y = -1.45` for a sitting silhouette.
`floorShadow(S, opts, [x, z], dirYdeg, size)` lies on the floor extending toward +Z; `inner.rotation.x = -PI/2` to extend toward -Z.
Shared materials: `shadowMatWall`, `shadowMatFloor` (clone one to fade a single silhouette).

## Camera
`camPath(cam, p, fromPos, toPos, lookFrom, lookTo, lensA, lensB?)` — p = t/dur (eased). Lens 22 wide … 50 tight.
`seg(t, dur, [0.5])` → `[segmentIndex, localProgress]` for internal cuts. Can build several mini-sets in one shot by
offsetting Groups (e.g. x = ±200) and cutting between them (see 001 line 49).

## Sets (each adds geometry + lights to S)
Day exteriors: `dayLight(S,{sunPos,intensity})` (`golden: true` / `dusk: true` = low sun, long shadows, warm haze — the default look for exteriors since 2026-12-01) + `street(S,{farBuildings})`, `wall(S, brickColor)` (brick wall, front z=-2.5),
`bakery`, `field` (soccer), `backyard` (fence front z≈-4.75, picnic blanket), `ocean` (returns airplane).
Interiors: `room(S,{w,d,h,wallCol,floorTex,zBack})`, `classroom(S,desks)`, `dining`, `kitchen` (dining + fridge),
`kidRoomDay`, `hallway` (lockers), `stage` (spelling bee), `cafeteria`, `bus`, `airport`.
Night: `bedroom` (door, window, moon, spot on back wall), `playground` (swings, wall front z=-6; returns swing groups), `porch`.
Props: `trophy(S,pos)`, `cookieJar(S,pos)`, `airplane(S,pos,scale)`, `crumbs(A)`.
Primitives: `box(S,[w,h,d],[x,y,z],material,{r,cast,rot})`, `std({...MeshStandardMaterial})`, `repeatMat(tex,rx,ry)`,
textures `T.brick T.planks T.tiles T.concrete T.asphalt T.plaster T.facade T.chalkboard(lines) T.sky(top,bottom)`,
`T2.lockers T2.grass T2.sand T2.siding T2.fence T2.sign(text,bg,fg) T2.hands T2.calendar`.

## Episode 003 kit (`engine/sets4.js`)
`promiseString(S,{col,r,glow})` glowing tube: `.set(a,b,{sag,fade,r,snap})` (snap 0..1 = broken halves fall), `.path(pts)`, `.at(u)`, `.color(c)`, `.hide()`.
`pinky(A,'R'|'L')` world position of a hand's tip. `kite(S,pos,{s,c1,c2,done,dusty,drawings,tail})` + `kiteFlutter(g,t,k)`, `spool`, `bird` (`userData.flap(t)`),
`birdNest`, `ladder`, `sink(S,[x,z])` (returns `{drip}`), `laundryItem(S,kind,col)`, `phone(S,title,sub)`, `fedora(A,col)` (detachable hat), `glueJar`, `dust` (floating motes updater).
Sets: `hill(S,{sunset,cottage,trees})` + `hillY(x,z)` ground height (flat top r=16 at y=0), `cottage(S,pos)`, `bridge(S)`, `livingRoom(S,{night,sunset,kiteDone,dusty})` (armchair seat top 1.7 at (-1.2,-5.6)).
Framing lesson from 003: two-shots need lens 26 at distance ≥ 15 (or lens 22 at ~12); close-ups at distance ≥ 6.4 with lens ≤ 34 so buns/hats fit. For a close-up of someone not facing +z, use
`faceCam` (episodes/003-kite/common.js) which places the camera along the character's facing direction. Rooms have no front wall: if the camera looks toward +z, add one.

## Themed worlds + monsters (`engine/themes.js`, for wild episodes)
`const env = forest(S, {night})` · `spooky(S)` · `space(S)` · `underwater(S)` · `candy(S)` · `castle(S, {night})` · `cityNight(S)` ·
`snow(S)` · `desert(S)` · `lab(S)` (also `WORLDS[name]`). Each builds floor, backdrop, sky, fog and lights, keeps the play area
(x ±7, z -4..8) and the camera corridor clear, and returns `env.update(t)` for ambient motion (fireflies, bubbles, snow,
waving banners, glowing tanks) — call it in the shot's update. Night worlds set `look='night'` and include a face key light.
`monster(S, { name, col, belly, shape: 'blob'|'box'|'tall', eyes: 1-3, horns, teeth, arms, tentacles, size, spots, seed })` →
`m.root` (position/rotate it), `m.animate(t, 'idle'|'bounce'|'chase'|'scared'|'wave')`, `m.look(vec3)` (pupils follow),
`m.blink(0..1)`. Height ≈ 4 × size, feet on y=0, faces +Z, tagged for the collision checker (keep 4+ units from avatars).
**Scary creatures** (kid-horror, Roblox-horror style — creepy, never gory): `creature(S, { kind, name, col, eyeCol, size, seed })`,
kinds `stalker` (tall, hunched, long clawed arms, too-wide jagged grin, blank glowing eyes) · `brute` (hulking, horns, slit eyes, tusks)
· `crawler` (spider-thing, cluster of glowing eyes) · `shade` (floating hooded shadow, red eyes). `c.animate(t, 'lurk'|'stalk'|'lunge'|'roar'|'hide')`,
`c.look(vec3)` (head snaps toward a target), `c.eyesOn(0..1)` (eyes appear out of the dark). Best in dark worlds (spooky, forest night,
cityNight, castle night, lab); stalker is ~7.5 tall — frame from low angles for menace.
Previews: `python3 tools/world_lineup.py out.jpg [world …]`.

## Sound (engine/sfx.py) — 2026-11-25 additions
heartbeat door roofcreak woodsteps roomtone crowd rumble splash glass bigwhoosh; the effects bus gets a short room reverb. Voice: engine/voice.py uses
VOICE_GUIDANCE (3.0) + mood-shaped reference prompts per delivery tag (MOOD_REF; owner clips engine/voice/narrator_ref_<mood>.wav override) + MASTER chain.

## Look / grade
Compositing (2026-11-25, in the Grade pass at q=1): unsharp mask, highlight halation, anamorphic streaks on practicals, edge chromatic fringe — `S.userData.comp` scales it (`?comp=0` URL param = off).
Set `S.userData.look = 'night'` or `'flash'` (flashback). Post: bloom, split-tone grade, vignette, grain (engine/main.html).

## Faces
**Facial animation (2026-11-25, automatic):** engine/main.html blinks every avatar (~every 2.5–5 s, per-name rhythm; closed-eye faces skip it) and flaps the
mouth while the pose contains `talk(t)` (it now returns `mouth: k`; > 0.3 = talking). `A.anim(blink, mouthOpen)` paints the variants (eyes closed / open mouth found
automatically in each face PNG — works with new faces too). Turn off per scene with `S.userData.faceAnim = false`; thumbnails/lineups render with `blink=0`.
**Face fill (2026-11-25):** at q=1 a soft light rides between camera and subject (`S.userData.faceFill = false | scale`).
Faces are painted into the head's skin texture (cylindrical mapping, seam at the back of the head) — never add face decals/planes.
`A.setFace(name)` swaps the expression instantly.
`engine/faces/*.png` are loaded automatically. Current (33): smile grin shock sad smirk neutral worried cry teary fakesmile determined softsmile
wink awe blush angry laugh scared sleepy sleeping love starstruck confused thinking nervous mischief proud bored disgusted silly pout relieved delighted.
**Owner-supplied faces (2026-11-27, "add these faces moving forward"; 56 in three batches) — set them like any other face (`A.setFace('rage')`).**
**Owner rule (2026-11-27): "these faces should be used if it fits the scenario! not cycled through and spammed randomly." **Owner (2026-11-27, later): "I want the runs to favor mostly my faces." So: reach for the owner's set first — roughly 3 of 4 face choices in an episode — and fall back to a hand-drawn face only when none of the owner's fits the moment. Still choose by what the moment calls for: a character keeps a consistent look within a scene, everyday beats use the calm ones (`happy classic cheerful flat blank eyebrow stern smug chill frown`), and extreme faces (`yell terror rage maniac bigmouth beatup`) are for the one beat that earns them.**
`yell` (huge open mouth, teeth) · `frown` · `sob` (tears flying) · `stunned` · `blackeye` · `gleeful` · `evil` (villain grin) · `derp` · `stern` · `rage` · `eager` · `unimpressed` · `suspicious` · `smug` · `ko` (X eyes) · `dizzy` (spiral eyes) · `gasp` · `haha` (giant laugh) · `chill` · `terror`.
Second batch (same day): `blank` (wide dead stare) · `puppyeyes` (huge teary blue eyes) · `frazzled` · `goofy` · `cheese` (huge toothy grin) · `cyclops` (one big blue eye — creatures/aliens/robots) · `scold` (shouting sideways) · `drowsy` · `droopy` · `grumpy` · `sparkle` (starburst eyes) · `drool` · `happy` (simple smile) · `cocky` · `beam` (eyes shut, big grin) · `maniac` · `furious` (gritted teeth) · `weepy` · `exhausted` · `eyebrow` (one raised brow).
Third batch: `tearful` · `tinysmile` (a deliberately tiny face — a gag) · `whoa` (triangle mouth) · `ooh` · `cheerful` · `bigmouth` (giant red-lipped scream) · `eyeroll` · `classic` (big dot eyes + smile) · `wince` · `sly` · `dopey` · `beatup` (X eye, bandaged look, red drips — slapstick aftermath only; the no-blood rule still applies, so never in close-up and never after real violence) · `flat` (deadpan) · `appalled` · `bugeyes` · `catface`.
The big-mouth ones (`yell rage terror gasp haha gleeful stunned evil derp cheese cocky beam maniac furious scold drool goofy cyclops whoa bigmouth beatup dopey catface sly tinysmile`) keep their own mouth while talking, and `yell ko dizzy haha terror rage blackeye cyclops cheese beam weepy sparkle goofy maniac whoa bigmouth beatup bugeyes wince tinysmile` don't blink (`NO_TALK` / `NO_BLINK` in engine/avatar.js — add new imports there if the automatic blink or mouth flap spoils them; check with `ANIM=b` / `ANIM=o python3 tools/face_lineup.py …`).
Import more with `python3 tools/import_faces.py name=path.png …` (any size; low-res images are rebuilt with crisp edges, soft shading kept), then check them with `tools/face_lineup.py`. Thin black-line faces (`ko`, `frown`, `derp`, `evil`) are hard to read on the darkest skin tones — pick a fuller face there.
New faces: draw with PIL like `tools/faces4.py`. Swap expressions mid-shot with `A.setFace()` for reactions (e.g. smile -> shock -> laugh).

## Rain + Episode 005 kit (`engine/themes.js` rain section, `engine/sets6.js`)
**Rain system** (themes.js, reusable for any rainy scene): `const R = rain(S, { n, radius, top, speed, len, col, opacity, wind, splashes, ground, lightning: [t…], lightMax })`
then call `R.update(t, cam)` in the shot update **after** `camPath` (streaks and splash rings follow the camera; `ground: null` = no splashes, e.g. interiors;
`n: 0` = lightning only). Lightning: list shot-local strike times → double-flash light spike (pair with a `thunder` sfx at the same time); `R.flash(t)` → 0..1.
Helpers: `wetFloor(S, {area, puddles, col})` glossy street with mirror-dark puddles · `lightStreak(S, [x,z], col, {len, w, k})` vertical light reflection on wet
ground · `rainGlass(S, [w,h], [x,y,z], ryDeg)` drops + running streaks on a window (returns `update(t)`) · `patternLight(S, {pos, target, col, intensity, angle,
pattern: 'blinds'|'rain'|'window'})` SpotLight with a cookie texture (blind stripes / rain-streak shadows on walls and faces).
**Sets (sets6.js)** — all return `{ update(t, cam) }` (call every frame): `shopFront(S, {lightning})` rainy neon street + "TIME EXCHANGE" storefront (facade z=-6, door x 2.2..4.8);
`shopInside(S, {lightning})` (counter top y 3.0, front face z=-2.4; shopkeeper z≈-5.9, customer z≈0.2 facing 180; jar shelves, banker's lamp `env.key`, rain window
`env.cold` (`cold.userData.base` = intensity), front wall z=11.6 for reverse shots); `apartment(S, {morning, lightning, lamp})` (couch seat top 1.6 at x=-3.5 z≈-5.3,
table top 2.6 at (4.5,-2.5), door on right wall `env.door`, rainy/sunny back window); `stoop(S, {morning, lightning})` rowhouse door + landing (top 1.5) + 2 steps
(tops 1.0/0.5, z -5.1..-3.5), rails x=±3, streetlamp; `rainStreet(S, {lightning, rainOpts})`.
**Props/helpers**: `lifeClock(A, {side, years, col, light})` glowing wrist clock (`.set(n, col)`, `.glow(k)`, `.hide(b)`, `.world()`); `longSleeve(A, side, col)` (`.pull(0..1)`);
`grayHair(A, k)`; `umbrella(S, col, r)` (hold with `{rFwd: 65, rUp: -22}`, place at `pinky(A,'R')`); `coinBag`, `coinPour(S, from, [x,y,z], n)` → `update(k)`;
`lightStream(S, col, n)` → `update(a, b, k, t, arc)` particles flowing a→b; `yearJar(S, pos, col, {s, light})`; `paperSheet`, `pen`, `broom`, `consoleBox`.
Render cost (005): cityNight + rain + several shadow-casting spot lights renders ≈4.5–5 s/frame at q=1 (vs ≈2 s for daylight sets) — budget ≈3 h for an all-rainy episode, or use fewer point lights.
Lesson from 005: cyan practical lights on 'yellow' skin read green — keep coloured face lights weak (≤1.5) or lerp them toward white (lifeClock does).

## Clouds (`engine/clouds.js`) — every outdoor sky has them
`clouds(S, { n, y: [min,max], z: [near,far], x, size, speed, tint, night, opacity, seed, front })` → puffy low-poly clouds in a band far behind the set
(plus a few on the camera side for reverse shots), unaffected by fog, drifting slowly. Already called by `dayLight`, `rig()` (all themed worlds; `cloud: false`
for space/underwater, `cloud: {…}` to pass options), `hill` (sunset tint), `ocean`, `stoop`, `cityNight`. Drift runs through `S.userData.tickers` (functions of shot time,
run every frame by engine/main.html) — usable for any other ambient motion too.

## Outfits + cast lineup (`engine/outfits.js`, `tools/cast_lineup.py`)
`makeAvatar({ ...preset, outfit: ['cap', ['backpack', { col: 0x2a6ae8 }], 'boots'] })` (or `outfit(A, items)` later). Items: head — cap {col, back} beanie
helmet {visor} spacehelmet hardhat headband headlamp {light} crown wizardhat cowboyhat piratehat bandana goggles glasses sunglasses bow headphones antennae hood;
body — backpack cape scarf vest apron belt badge armor overalls labcoat tie bowtie sash satchel lifevest jetpack; limbs — gloves boots wristband kneepads.
beanie/helmet/hardhat/bandana/hood hide the hair (`{ hair: true }` keeps it). All pieces are tagged for the collision checker (a backpack/cape needs room behind).
Extra shirt styles: stripes plaid jacket sweater uniform spacesuit knight. Skin also accepts any hex (e.g. 0xa3a2a5 classic gray).
`python3 tools/cast_lineup.py episodes/NNN-slug out.jpg` renders `CAST` from the episode's common.js (front + 3/4, labelled).

## Episode 006 kit — farm town that lives at night (`engine/sets7.js`)
Sets (all return `{ update(t) }`, call every frame): `fernway(S, { night, dawn, sunPos, balloon, busstop })` main street — boarded houses back-left (front z=-14),
cornfield behind a fence (x > 5, z < -7), bus-stop shelter at (-12, -2.6) (roof y 5.4 over x -15.2..-8.8, z -4.8..-0.4), lamp posts, string lights at night, Moon Fair
balloon tethered at (-1.5, -8.8) (`env.balloon`, glows at night; `env.corn.sway(t, k)` for a rustle). `cornfield(S, { night, dawn, sunPos })` dirt clearing (x ±8, z > -9)
+ path (|x| < 4.2) in corn, sun disc at dawn. `park(S, { sunPos })` wide open meadow, corn far away. `bedroomDay(S, { night })` two beds (x -5 / 4.5, mattress top 1.7),
boarded window with sunlight slits (patternLight), `env.door.open(k)` floods sunlight in, `env.blankets`. `nightClass(S)` classroom at 9 PM.
Props: `cornRows(S, { x, z, step, dx, night })` alpha-tested crossed-plane corn with shadows (`.sway(t, k)`), `moonBalloon(S, { glow, r })` (`.userData.rope(a, b, sag)`),
`busStop`, `lawnChair(S, [x,z], ry)` (seat top ≈1.1, lean -40 to lounge), `beachUmbrella(S, [x,y,z], col, r)`, `stringLights(S, a, b, n)`, `boardedWindow`, `sunDisc`, `stars`.
Day lighting tip: put the sun where its shadow lands where the story needs shade (the shadow offset per unit height is −sun.x/sun.y, −sun.z/sun.y);
directional-light shadows only include objects in front of the light position, so for tall props (balloons) use a far sun position (e.g. [10, 40, 14]).
Husk v2 (themes.js): deeper slanted sockets under a brow ridge, cheekbones, sunken cheeks, dim eye glow (no more "pumpkin" face light).
Freeze/unfreeze helpers and the scarecrow pose live in episodes/006-daycreatures/common.js (`husk()`, `scarecrow()`, `sitUp()`, `lie()`).

## Episode 007 kit — fading people + family home (`engine/sets8.js`)
`fade(A, k | { body, head, armR, armL, legR, legL }, { glow, glowK, keep })` makes an avatar see-through with a faint ghost glow (k 1 = solid, ~0.1 = a faint glowing
outline, 0.015 = nearly gone); parts listed in `keep` (default `['outfit boots']`) stay solid — e.g. only the sneakers walk around. Per-limb values let someone fade in
or out piece by piece (hands first, then the face). In bright scenes keep the head ~0.3 more solid than the body so the face stays readable (`ghost()` in
episodes/007-seethrough/common.js). `aura(A, k, col)` warm inner glow on a solid avatar (keep k ≤ 0.3 — bloom blows it out). `thoughts(S, col, n)` →
`(from, to, k, t, arc)` golden motes streaming from a thinker's head to someone. `dimLights(S, f)` scales every light in a set.
Sets (all return `{ update(t) }`): `familyKitchen(S, { morning, night, flash })` = kitchen (dining table top 2.75 at (0,-2.8), x ±3.25, z -4.5..-1.1; stand behind it at
z ≤ -6.2 when arms reach forward) + counter/cabinets/cookie jar on the left (front z -6.8), window, fridge drawings. `nursery(S, { night })` crib at (2.5,-6.8)
(solid collider 'crib' — whitelist a baby lying in it), spinning star mobile, rocking chair, bunting. `nightStairs(S, { lamp, day })` wide staircase (x ±5) climbing to -z:
step i top 0.7(i+1), z -(i+1)..-i; sit with `sitOn(A, 1.4)` at z -1.42 (step 1), whitelist 'step*'; moonlit window, warm lamp, banisters. `carInside(S, { sunset })`
two front seats (seat top 1.6) at x ±2.3 facing +z, dash/wheel in front, scenery streaming past; frame through the windshield at z ≈ 9, lens 26–28.
Props: `mug`, `cerealBowl`, `plate`, `pizzaTray` (+`slice`), `crib`, `dinoPancake`, `strawberry`, `strawberryBowl`, `swaddle(A)` (blanket around a small baby avatar), `handMirror`, `pan`.

## Episode 008 kit — neon beach city + the Wait (`engine/sets9.js`)
`neonBeach(S, { time: 'sunset'|'night'|'dark'|'dawn', view: 'strip'|'beach', shop, wires, billboard: [x,y,z], board: {text, sub}, cars, palms, sign: {x,y,z}, signText, signSub })` → env
- strip: pastel art-deco hotels (fronts z=-16, 12–22 tall, neon trim + vertical neon name fins, awnings), street z -13..-6 with retro cars cruising along x (`cars:false` = empty),
  pastel-tile promenade (characters at z > -6), palms at z=-5 (x ±9, ±21, ±33), deco lamps x ±15. `shop:true` = Pixel Palace storefront at x 0 (door x ±1.4, sign y 6.4, front z -16).
  `wires:true` = poles x ±18 at z -7, three wires at y≈12 → `env.wires.sag(k, atX)`. Night: neon point lights + lit windows; `dark` = power cut (neon off, dim moonlight — add phone torches/fills for faces).
- beach: sand to the waterline (z≈-22), rolling ocean, giant sun disc at sunset/dawn, palms, pastel lifeguard tower (-17,-12), umbrellas + towels, distant pastel skyline.
- `env.neon(k)` neon power 0..1 (signs, trims, windows, billboard, neon lights) — animate it for blackouts/power-ups; `env.board` (countdown), `env.key` face light, `env.update(t)` (palms, waves, cars).
`countdown(S, {pos, scale, text, sub, col})` minimap-style "6" billboard: `.set(text, sub, col)`, `.power(k)`, `.top` (y of top edge), `.group`.
`waitBlob(S, {name, size, glow, light})` neon-pink cute blob (monster-based, height ≈ 4×size): `.grow(s)`, `.squash(k)` (k>1 = flattened), `.glow(k)`, `.animate/look/blink`.
`flamingo(S, [x,z], ry, s)` (`.update(t, 'stand'|'walk'|'flap')`, `.head`), `retroCar(S, col, {lights})` (8 long, faces +x), `palm(S, [x,z], h, seed)` (`.sway(t)`), `powerLines(S, {x,z,y})`,
`boombox(S)` (`.pulse(t,k)`), `tvSet(S)` (`.screen('off'|'glow'|'load'|'seven', k, t)` — original abstract graphics only), `gameConsole(S)`, `controller(S, col)`.
`gameRoom(S, { dawn, flash, night })` living room: 3-seat couch along the back (seat top 2.0, seats x -4.6/0/4.6, sit at z -7.0, whitelist 'couch*' + 'box*'), TV (centre y 5.2) + console
(top y 2.1 at (-2.2, 10.6)) on the camera-side wall z 12.2, sunrise window, posters, plant, lamp, rug, ceiling. Camera for the couch wide: (0, 6, 11) lens 22.
Shirt styles: `hawaiian` (hibiscus print all round), `flamingo` (faded flamingo print), `polo` (staff polo + chest logo). Outfit: `skates {col, wheel}`, `sunglasses {up, frame}`.
Episode helpers (episodes/008-launchday/common.js): `SKATE(t)`, `DANCE(t,k,ph)`, `hold(prop, A, side)`, `PHONE_UP`, `hn()` numeric overshoot keys (hit() only works on pose objects!).

## Episode 009 kit — living snowmen + snowy town (`engine/sets10.js`)
`snowman(S, { name, size, scarf, earmuffs, hat: 'top'|'cap'|'bobble', hatCol, glasses, bag, crooked })` living snowman (≈4.6 × size tall, faces +Z; size 4.5 = a
21-stud giant). `.pose({ rUp lUp rFwd lFwd nod turn tilt lean bob hop squash bodyTurn })` stick arms work like avatar arms (rest ≈45); `.face({ mouth -1..1, open 0..1
(roar "O"), brows + angry / − worried, sleep 0..1 })`; `.hand('R'|'L')` world tip of a stick hand; `.head`, `.root`. Tagged for the collision checker (OBBs of the big
spheres are boxy — keep avatars ~1 unit further away than it looks). `catSnowman(S, {name, s})` (`.update(t, 'sit'|'wag'|'hide')`), `pup(S, {name, col})` blocky dog
(`.update(t, 'run'|'sit'|'bark')`), `knitting(S, col)` (needles + crooked scarf, `.click(t)`), `snoreZ(S)` (`.update(t, pos, k)`), `snowBurst(S, {n, size})` (`.fire(origin, t0,
{up, spread, scale})` + `.update(t)` every frame), `snowAngel(S, [x,z], size)` imprint (`.set(k)`), `mailbox`, `bucket`, `rosette` (prize ribbon), `shovel`, `snowMat(rx, ry)`.
Sets (all return `{ update(t) }`): `snowTown(S, { time: 'day'|'morning'|'sunset', mailbox: [x,z], bunting, lamps, fences })` snowy street — houses fronts z=-16 with thick
roof snow (`env.roofSnow(k)` slides it all off), plowed road z -12..-6 (room for a giant at z≈-10 with `lamps:false, fences:false, bunting:false`), chimney smoke, snowfall.
`snowPorch(S)` house front (wall z=-5.2), porch deck top 0.86 (z -5.2..-1.2), bench seat top 2.07 at (-2.6, -4.3) (sitOn + whitelist 'bench*'), icicles, sled.
`frostFair(S, { time: 'day'|'sunset', clear: [[x,z,r]], arch, archX })` = `snow()` world + FROST FAIR banner arch (z -12, x archX±9), bunting, judges' table (top 2.4 at (8,-3.5)),
entry snowmen; `clear` hides trees/rocks around big actors; sunset re-grades sky + sun (pink-gold, front-lit so snow stays white).
Outfit: `earmuffs {col}`. Episode helpers (episodes/009-copycat/common.js): `giant()`, `stompK()` (hop + slam), `shake(cam, t, t0, k)`, `kidStomp()`, `fallBack(A, x, zFeet, k)`, `ANGEL(t)` snow-angel sweep.
Framing lesson from 009: half-width ≈ 0.28 × distance × (30/lens) — two people 6 apart need distance ≥ 16 at lens 24; for a 21-tall giant + a kid use lens 22 at distance 20+.

## Episode 010 kit — missing-you petals + care home (`engine/sets11.js`)
`petals(S, { n, size, seed })` → `update(t, center, { k, r, top, floor, wind: [x,z], speed, spin })` flutter-falling petals in a column over `center` (spawn at center.y+top, land flat on `floor`,
appear out of nowhere); episode helper `shower(S, A, opts)` (episodes/010-petals/common.js) follows a character's head. `petalRiver(S, pts, { n, width, speed, size })` → `update(t, k)` a ribbon of
petals flowing along a CatmullRom path (`.reach(u)`). `petalPile(S, [x,y,z], { rx, rz, h })` (`.set(k)`) textured pink mound (forts, buried beds), `petalCarpet(S, [x,y,z], [w,d], { density })`
(`.set(k)`) petals lying on floors/tables, `onePetal(S)` hero petal. Props: `fishbowl(S, pos, s)` (`.update(t, look)`), `stopSign(S)` (hold at hand, off [0,-0.75,0.1]),
`drawing(S, kind, w)` crayon drawings (rocket sun family flower grandpa cat house rainbow), `drawingStack`.
Sets: `sunnyPines(S, { time: 'day'|'sunset', grandpaWin })` care-home front (building front z=-14, lit window `env.winPos` at x 9 y 4.6, path x ±2.5, lamps x ±4.5 z -4 — keep cameras off that line).
`careRoom(S, { time: 'sunset'|'day' })` room with a big window (x -2.5, back wall z -9, sky plane `env.sky`), armchair seat top 1.7 at (-3.6,-5.3), wooden chair seat top 1.7 at (1.6,-5.4), lamp, bed on the
right (x 4.5..8.7, z -3..4.75 — walk paths must stay at x < 2.6), front wall z 11.2. Seated two-shot: camera (-1, 7, 10) lens 24 looking at (-1, 4.3, -5.3).
Lesson from 010: `street()` has no lights — call `dayLight()` first. Rooms are open toward +z: a far wide camera sees past the floor/ceiling edges (black bars) — extend them (`extendRoom` in 010 shots_a.js).

## Episode 011 kit — worry stones, island ferry + lighthouse (`engine/sets12.js`)
`worryStone(S, text, { s, seed, glow })` grey pebble with a handwritten word on top (`.glow(k)`, `.userData.label`); `stonePile(S, [x,y,z], { n, r, h, labels, s })` (`.set(k)` shows the first k·n, `.stones`).
`bigPack(A, { col, s, anchor })` backpack on an avatar's back that GROWS: `.grow(s)` (1 = school bag, 3.2 = fridge-sized), `.open(k)` flap, `.stuffed(k)` bulge, `.anchor` (ship's anchor hanging below — rescale it with `anchor.scale.setScalar(0.62 / s)`);
tagged as the avatar's outfit for the clip checker. `packProp(S, { col, s })` the same pack as a free prop (bottom y=0, back face z=0, body extends to −z; rotate PI to face the camera). Drop a stone into a pack: `dropper()` in episodes/011-worrystones/shots_a.js.
`lighthouse(S, [x,y,z], { s, night, beam })` red/white tower (18·s tall + lantern) with sweeping beam cones (`.update(t)`); `sea(S, { y, night, speed, dir })` animated sea plane → update(t); `gull(S, s)` (`.update(t, 'fly'|'stand')`).
Sets (all return `{ update(t) }`): `ferryDeck(S, { time: 'morning'|'sunset' })` island ferry deck along x (planks y=0, x ±24, z −8.6..11; back rail z −8.6 with benches seat top 1.6 at z −7.2, x ±(6..13); wheelhouse x −24..−15; mast/pennants, crates, lifebuoys; island + lighthouse on the horizon; camera z ≤ 10.4 (front rail z 11.2)).
`keeperAttic(S, { night })` A-frame attic bedroom (kneewalls x ±9, ridge y 10.5, back wall z −8 with a ROUND window centre (0, 5.2) looking at the lighthouse whose beam sweeps the room; bed left x −7.8..−4.2, desk + lamp right z −5.6, moving boxes x 5–8 z 1.6–6.4; floor free x −3..4, z −4..6).
`lighthouseCliff(S, { time: 'day'|'sunset'|'night' })` cliff top: lighthouse (−11, 0, −19), keeper cottage (14, 0, −17), gravel path curve `x = −11·clamp((10−z)/26)^1.6`, bench seat top 1.6 at (3, −9.6) (sit at z −9.2), lamps (`env.lamps` PointLights), fence at the cliff edge z −25.5, sea far below, stars + moon at night.
`lanternRoom(S)` inside the lighthouse lantern at night: round room r 8 (keep the camera at r < 7.4, or outside the glass at r > 9 looking in), giant turning lens at (0, 0, −3.2) (pedestal top 2.2; beams sweep out), floor hatch `env.hatch` (4.4, 0, 4.0) + `env.lid`, oil lantern practical, logbook desk, glass all round. Two seated kids: June (−2.2, 0.8), Milo (2.2, 0.8).
Lessons from 011: the real 9:16 frame is narrower than the old rule of thumb — width ≈ 2 × distance × 0.5625 × 12/lens (lens 24 at 10 units ≈ 5.6 wide); two seated people 4.4 apart need lens 16–18 inside a small room. A lit near-mirror material (roughness ≤ 0.05) right next to a strong point light can output NaN pixels, which bloom smears into big black blocks — make glowing glass unlit (MeshBasicMaterial).


## Episode 012 kit — candle dragons + castle at night (`engine/sets13.js`)
`flameDragon(S, { name, s, body, belly, light, seed, dist })` cute glowing fire dragon (s 1 ≈ 4 long, 3 tall, faces +Z, feet y 0; tiny 0.13–0.2, grown 0.5, giant 3.6):
`.root` (position/rotate), `.g` (inner group, scale it for grow/shrink), `.head`, `.update(t, 'fly'|'hover'|'perch'|'roar'|'curl'|'eat', k)`, `.look(vec3)`, `.jaw(k)`, `.breath(k)` fire cone, `.glow(k)`, `.blink(k)`, `.mouth()`.
`flame(parent, { s, col, core })` teardrop flame (`.set(k)` 0 = out, `.update(t)`) · `torch(S, [x,y,z], { ry, lit, light, dist })` iron wall sconce (sticks out along its facing; `.set(k)`, `.tip`, `.update(t)`)
· `candle(S, [x,y,z], { h, r, col, lit, light })` · `cake(S, [x,y,z], { n, s, lit })` two-tier birthday cake with n candles (`.candles`, `.set(k)`) · `spark(S)` (`.set(pos, k)`) · `embers(S, n)` trail (`.update(t, pos, k)`)
· `shield(S, col)` · `flourSack(S, [x,y,z], { s, open })` (open = someone can hide inside) · `marshmallowStick(S)` (`.toast(k)`, `.tipLocal`) · `loaf(S, [x,y,z], toastK)`.
Sets (all return `{ update(t) }`): `castleKitchen(S)` stone kitchen at night — bread oven left (glow light `env.oven`), bread table top 2.6 at (0.4, -2.6) x ±3.2 z ±1.1, candle `env.candle` at (2.9, 2.6, -1.9), copper pots, shelves, flour sacks right.
`greatHall(S, { dark, cake, lit })` banquet hall: walls x ±11, back wall z -26 with rose window + throne dais (top 0.6, z -25.8..-21.8; stand at z -22.2, y 0.6), 10 torches (`env.torches`: 0–7 on side walls z -20/-14/-8/-2, even = left; 8–9 back wall), banquet table x -5.5 (top 2.6, z -18..-2), chandelier `env.chL`/`env.chC`, `env.set(k)` all lights; `cake:true` = low round table (top 1.6) at (2.5, -4.2), `env.cake`. Free floor x -2.5..8, z -22..8.
`towerRoom(S)` round tower bedroom (wall r 9.5, arched moon window at the back, canopy bed left, nightstand candle `env.candle`, toy chest, bookshelf, tapestry, round rug at (1.6, 0.8)).
`battlements(S, { lit })` castle courtyard at night: curtain wall front z -14 (h 10, wall-walk y 10 at z -17..-14), stair along the wall face climbing toward -x (step i x 11-0.5i, top 0.5(i+1), walk at z -12.2),
towers x ±17, keep behind, 8 torches (`env.torches`, `env.set(k)`), well (-8, -4), cart (10.5, -2.5), barrels, banners, moon + stars + clouds. Giant dragon perch: (-6, 10, -16.5).
Outfits: `chefhat`, `knighthelm { col, plume }` (open face), `circlet { col, gem }`.
Lessons from 012: bump maps on big boxes seen at grazing angles produced NaN pixels that bloom smeared into huge black rectangles — sets13 uses no bump maps. Keep point lights out of geometry (a light inside a head overflows half-float buffers).
Two-shots: `lookAt` turns heads up to 70°, which can hide faces from a front camera — scale it (×0.45) when both characters should stay readable.

## Episode 013 kit — living science-fair projects + school (`engine/sets14.js`)
`spongeBuddy(S, { name, s })` cute living kitchen sponge (s 1 ≈ 1.65 tall, 1.5 wide; feet y 0, faces +Z): `.update(t, 'idle'|'hop'|'shy'|'yawn'|'giggle'|'drink'|'wave'|'tug'|'squeeze'|'sleep', k)`,
`.plain(1)` = an ordinary sponge (no face/limbs, flat on its plate), `.look(vec3)`, `.face('smile'|'open'|'o'|'grin')`, `.eyes(k)`, `.body` (rotate it to bow). Scales to bus size (s 6+).
`foamMonster(S, { name, s })` bubbly foam creature (s 1 ≈ 6.5 tall, base radius 2.6·s): `.rise(k)` (0 = foam puddle → 1 standing), `.eyesOn(k)`, `.mouth(k)`, `.update(t, 'idle'|'roar'|'chomp'|'reach', k)`, `.look(v)`, `.head`.
`foamPuffs(S, n)` → `(t, origin, k, { up, spread, size, fall })` bubbling eruption · `foamCarpet(S, [x,y,z], [w,d], { n, size })` `.set(k)` floor foam spreading from the centre.
`volcano(S, [x,y,z], s)` paper-mache MEGA VOLCANO with sleepy eyes: `.wake(k)`, `.burp(k)`, `.update(t)`, `.crater` · `potatoClock(S, s)` (`.update(t, 'idle'|'walk'|'hop')`) · `robotMop(S, s)` bucket robot with a mop
(`.update(t, 'idle'|'mop'|'roll')`; mop head at local (0.75, 0, 1.95)) · `robotArm(S, [x,y,z], s)` `.pose(base, shoulder, elbow, wrist)` · `paperPlane(S, col)` (+ `fly()` in episodes/013-sponge/shots_a.js) ·
`handBell(S)` (`.ring(t, k)`) · `triPoster(S, [x,y,z], title, col, ry, s)` · `fairTable(S, [x,z], { w, d, cloth })` (top 2.6, solid) · `eyeDropper(S)` (`.drop`) · `trophy2`.
Sets (all return `{ update(t) }`): `fairGym(S, { clean })` school gym science fair — floor x ±16, z -16..26, ceiling 16; back wall: hoop + SCIENCE FAIR banner + scoreboard; bleachers on the left (x -16..-9);
sun shafts from high right windows; tables: Dex (0,-8.3) with `env.volcano`, Benji (8,-2) (plate (8, 2.68, -1.7), `env.poster`), Priya (-6,-3), robot arm (-5,-9.5) `env.arm`, solar oven, bean maze; `env.foam` carpet; `clean:true` = no tables.
`schoolFront(S)` Sparkhill School from the lawn (building front z -20, entrance block x ±6 front z -18, `env.windows`, flagpole, trees, marquee, bench) — a giant (foamMonster s 5.2) behind the roof at (0, 0, -36).
`bathTest(S)` teal-tiled bathroom with a clawfoot tub (x -4.5..1.5, z -6.6..-3.8, `env.water`, `env.bub`, `env.duck`), test sponges on the rim, sink + mirror, chart; stand at (3, 0, -4.3) facing -x, camera from (-2.5, 4.8, -0.5).
Framing lesson from 013: in a 9:16 frame, a medium of one standing kid needs distance ≥ 9 at lens 26–28; first-pass cameras at 6–8 units were all too tight. Rooms must extend behind the camera (fairGym runs to z 26).

## Growth kit (owner request 2026-11-21) — hook title card, impact hit, thumbnails, story angles
`hook.json` → bold two-line title (+ optional red arrow) over the hook shot (engine/captions.py `title_layer`, `arrow_on`); sfx `impact` = frame-0 boom (may be louder than other cues).
`thumb.json` + `python3 engine/render.py episodes/NNN-slug thumb` → `out/thumbnail.jpg` (engine/thumbnail.py: clean frame, contrast, title top/bottom, arrow, ring, emoji sticker, punch-in zoom).
`tools/pick_mode.py` also rolls an ANGLE (not used in the last 3 notes.md) and doubles down on WINNER rows in `episodes/PERFORMANCE.md`.
`vote.json` (choose-your-path series, owner 2026-11-22) → "PART N / 5" badge top-left all video + red A / green B choice boxes at ~40–55 % height from script line `from`,
with an optional "FOLLOW FOR / PART N+1" title above them (engine/captions.py `badge_layer`, `choice_layer`). Keep that part of the frame calm in the last shot.
Series cast: `episodes/series/fog/cast.js` (YOU, NELL, ABE, BISCUIT) — import it from series parts.

## Episode 014 kit — mountain cable-car town (`engine/sets15.js`)
Sets (all return `{ update(t) }`): `alpineVillage(S)` Kell village street (cobbles along x, free x -18..18 / z -8..8; timber chalets fronts z -14 at x -30/-16/-2 (POST)/12/26, yellow mailbox (4.6,-10.4),
fountain (-24,-3), bench (16,-10.2), lamps, bunting, peaks + cable line with moving cabins). `logCabin(S, { time: 'night'|'morning', bed: 'sol'|'mom' })` open-plan log cabin (walls x ±11, back z -9,
ceiling 10, front wall z 12): bed back-left (x -10.2..-5.6, z -8.8..-2.6, mattress top 1.9; sit on its edge at z -2.0 with root y 0.4), big painted mountain window x -2..4.4, dining table top 2.6 at (3.6,-2.2),
counter (back right), wood stove (9.4,-2.6) `env.stove`, door + coat hooks on the right wall; 'sol' = soccer posters/trophies + blue quilt, 'mom' = photos/lift map + red quilt; `env.blanket`.
`liftStation(S, { icy, stuck })` cable-car base station: open hall x ±18 (floor to z 26, roof y 15 over z -16..12), giant bullwheel (0,10,-8) turning (`env.spin(k)`), cabins circling, outgoing line up the slope
(`env.cableY(z)` = 12 + (-8 - z)·0.24, cabins `env.outs`), console top 2.6 at x 5.5..12.5 z -2..-0.4 (operator at (9,-3.4) facing +z; `env.levers[i].rotation.x`, `env.btn`, `env.radio`), CABIN STATUS board
(`env.board(n)` lights cabin n red), Otto's workbench along the left wall (top 3.0, x -17.6..-15.2, z -2..8, thermos + steaming mugs), drums, spare wheel. `icy` = icicles + frosted cables; `stuck` = swaying cabin of tourists `env.stuck`.
`kellValley(S, { time: 'golden'|'night', focus: 'pitch'|'cabin' })` valley soccer pitch (x ±30, z -22..2, goals x ±30 mouth z -15..-5 `env.goals`), bleachers + blocky crowd `env.update(t, cheer 0..1)`, scoreboard,
village ring, mountains; cable along x at z -10 (`VALLEY.cableY(x)`); CABIN 7 hangs above the field with a full interior (`VALLEY.cab` = { x0 0, x1 12, z0 -15, z1 -5, y 30 }: floor top y 30, glass
y 32.4–37.4, side benches seat top 31.7) — handwritten window on the back glass (`env.write`, readable from inside, mirrored from outside), `env.newLine(k)` reveals a new written line, `env.binos`, `env.radio`,
`env.lantern` (night). `focus: 'cabin'` moves the sun's shadow box to the cabin. Night = stars, moon, lit village windows.
Props: `gondola(S, { num, col, people, s })` (origin = cable grip, body hangs ~8 below; `.userData.body` to sway), `stroller(S, { col })` giant pram (seat top 2.7, solid 'stroller'), `letterStack(S, n)`,
`soccerBall(S, r)`, `fan(S, [x,y,z], { col, seated })` cheap blocky crowd person (`.update(t, cheer)`), `binoMask(S)` binocular vignette glued to the camera (`.update(cam)` after camPath; set `S.userData.dof = false`),
`marker(S, col)`, `mountains(S, { z, n, h, night })`, `pine(S, [x,z], h)`, `chalet(S, [x,z], opts)`.
Shirt style `jerseyN` (avatar.js): soccer jersey with a white V-collar + big number N. Episode helpers (episodes/014-cabinseven): `swapper()` (two avatars, one visible — outfit swap on a poof), `poof()` sparkle ring,
`far(cam)` (camera far plane 900 for big valleys), HEAD/BODY outfit swap presets in common.js. Voice: `PAUSE_GAP=0.45` shortens the silence after [pause] passages (default 0.75).

## Series kit — THE FOG (`engine/sets_fog.js`, first used in episode 015)
Fog: `fogBank(S, { n, area: [x0,x1,z0,z1], y, size, col, opacity, seed })` soft unlit puffs → `.update(t, mask, { k, drift })` with masks `fogFront(x, soft, dir)` (wall rolling along x)
and `fogRing(cx, cz, r, soft)` (clear circle); `fogWisp(S, n, col, size)` small curl (position it, e.g. under a door or around feet); `fogTouch(A, k)` drains a person's colour (pair with face `sleepy`).
Props: `fogPhone(S)` (`.screen('alerts'|'nell1'|'nell2'|'lock', k)`, `.glow`; hold it with `rotation.set(0.5, Math.PI, 0)` so the screen faces the holder; POV camera = head + (0, 0.1, 1.0));
`iceTruck(S)` ABE'S ICE CREAM truck (faces +x, x ±6.5, z ±2.6, `.update(t, { jingle, head })` blinking bulbs).
Sets (all return `{ update(t) }`): `harborStreet(S, { time: 'predawn'|'day', truck: [x,z], siren, pellLit })` · `harborFlat(S, { tv })` (env.tv(mode, k, t), env.door.open(k), env.under(k), landing behind the door) ·
`truckCab(S, { ring })` (two seats facing +z, env.sw switch, env.meter(text, red, k), env.badge, env.spk; `env.update(t, { jingle, r, flicker })`; windshield two-shot: camera (0, 5.3, 9.6) lens 20–22) ·
`hospitalRoof(S)` (env.rise(k) fog sea). Layout details are in the file header. Lessons from 015: the 9:16 frame needs lens ≤ 22 for a two-shot through a windshield; any wall a door opens in needs a real hole;
keep coloured siren lights weak (≤ 55 at 34 range) or the whole street turns red; cameras inside the fog bank white out — keep them inside the clear area.
Part 2 additions (episode 017): `harborFront(S, { truck, flash })` Front Street along the water (road z -4..6, boardwalk z -14..-4, boats, pier x 44..50, DOT'S RECORDS x 26..42 front z -13 with `env.shopDoor.open(k)`,
camera-side houses fronts z 18; `flash` = thirty years ago, everything lit) · `recordShop(S)` inside Dot's, power out (glass shopfront = back wall z -9 looking at `env.truck` (0, 0, -22); counter x 3.6..9.6 top 3.0, Dot at (6.8, 0, -3.8);
bins, jukebox `env.juke(k)`, gramophone table (top 2.4) at (-7.6, 6.6) with `env.gram` under a dust sheet `env.cloth(k)`; `env.update(t, { jingle, ring, inside, music, spin, crank, cam })` — pass `cam` (after camPath) to clear a pocket for cameras outside) ·
`gramophone(S)` wind-up record player (`.update(t, { spin, crank })`, `.bellPos()`, `.knobPos()`) · `musicNotes(S, n)` (`.update(t, origin, k, { up, spread, size })`) · `boat(S, [x, z], opts)` (`.bob(t)`) ·
`fogPhone.screen('chat', k, { time, msgs: [[me, [lines]], …] })` text thread · `truckCab` `env.update(t, { drive })` scrolls the road and streams the fog past.
Lessons from 017: an exterior fog bank needs a clear pocket around the camera too (`fmask` in episodes/017-fog-part2/shots_a.js = ring around the truck ∩ pocket around the camera, updated AFTER camPath — stills render single frames);
a held prop with a tall part (the gramophone horn) must sit below chin height or it covers the face; for the vote end card a low camera (y ≈ 1.8) looking slightly down puts heads above the choice boxes.
Part 3 additions (episode 019): `fogBoardwalk(S, { doorLit })` (Dot's doorway (0, 0, -6) → truck at (2, 0, 9) with `env.cabDoor.open(k)`; `env.update(t, { cx, cz, r, music, glowK, cam, mask })` clear bubble round the music, pass `cam` (after camPath) or use the
ticker trick in episodes/019-fog-part3/shots_a.js `board()`), `towerControl(S)` (transmitter room: `env.needle(k)` VU meter, scopes/reels/lamps `env.update(t, { hum })`), `hospitalStairs(S)` (12 steps toward -z, landing top 7.2, ROOF door, `env.update(t, { level })` fog rising).
Part 4 additions (episode 027): `fogBridge(S, { cars })` (deck along x, road z ±7.6, towers x ±48, `BRIDGE.cars`, `env.truck`, `env.follow(x)`) · `hospitalLobby(S)` (entrance in the back wall x -10..-2 `env.doors.open(k)`, lift in the right wall z 0..4 `env.lift.open(k)/.floor(txt)/.btn(k)`, reception desk, chairs, `env.truck` outside) · `liftHall(S)` (lift car z 12.3..19.5 + top-floor hall z -16..12 with the ROOF GARDEN door `env.door.open(k)`, `env.doorGlow(k)`, floor display `env.lift.floor(txt)`) · `roofGarden(S)` (pergola posts x ±4.2, bench seat top 1.7, hut door on the left `env.door.open(k)`, TOWN SIREN pole at (12.6, -10.8) with `env.box.open(k)` + `env.boxL`, hill + tower across the bay) · props `stalledCar(S, [x, z], { col, ry, door })`, `wheelchair(S, [x, z], ry)`. All four take `env.update(t, { cx, cz, r, cam, cr, k })` = clear ring round the music ∩ pocket round the camera — wrap the env with `lateFog(S, env, cam)` (episodes/027-fog-part4/common.js) so it runs after camPath. Layout details are in the file's Part 4 header.
Lessons from 027: `fogTouch()` used to clone the head material and silently freeze the face (fixed: it re-points `A.faceMat`); a prop on the dash (the gramophone horn) sits between a windshield camera and both faces — keep close-ups within ±15° of the seat's axis on the outer side; a pure side-on two-shot shows no faces (the face only wraps the front of the head) — turn each person 40–50° toward the lens; a 5-line passage with no pauses gives approximate line cuts — check timing.json against the real gaps when a line looks too short; the owner face `eyebrow` reads as a smirk, use `confused` for doubt.
Helper in episodes/019-fog-part3/shots_b.js: `lensSheet(S, cam, { frame })` — a sheet glued in front of the lens for white-flash transitions or a phone-photo bezel.


## Episode 016 kit — living alarm clocks + clockmaker's town (`engine/sets16.js`)
`alarmClock(S, { name, s, col, bell, glasses, seed })` living twin-bell alarm clock (s 1 ≈ 4.6 tall, feet y 0, faces +Z; tiny 0.16, giant 6–8.5): `.update(t, 'idle'|'run'|'stomp'|'crawl'|'ring'|'knock'|'knit'|'wave'|'cheer'|'squeeze', k)`,
`.time(h, m)`, `.spin(turns)` (extra whirl of the hands), `.face('smile'|'grin'|'o'|'flat'|'frown', brow -1 angry..+1 worried)`, `.look(vec3)`, `.blink(k)`, `.ringK` (ring arcs), `.hand('R'|'L')`, `.legs/.arms` pivots (scale legs 0→1 to "grow legs"),
`.root .g .body .shell`. A rider sits on top at body-local (0, 1.25, 0.1) (`riderSeat()` in episodes/016-snooze/common.js — call `root.updateMatrixWorld(true)` first). Sinking a giant into the ground (`root.y < 0`) works as a crouch.
Props: `phoneBooth(S, [x,z])` (`.open(k)`, glass with crossbars at y 2.1/6.7 so faces stay clear), `testCar(S, { col })` open-top hatchback facing +x (`.drive(dist)`, `.seat(-1 driver | 1 passenger)` world seat, top 1.7), `cone(S, [x,z])` (`.knock(k, dirDeg)`),
`clipboard(S)`, `knitScarf(S, text, { len, col })` (curved knitted scarf with big lettering, `.set(k)`), `tinyGear(S, r, col)`.
Sets (all return `{ update(t) }`): `clockLoft(S, { time })` brick loft inside a clock tower — round mirrored clock window centre (2, 5.8, -8.35) r 3.6 (`env.hands.set(h,m)`), bed left (mattress top 1.9, room for tiny clocks underneath),
nightstand top 2.2 at (-4.3, -6.9), desk + car posters right, rug, string lights, gear mobile, `env.blanket`, `env.sunK(k)`. `clockShop(S, { time: 'morning'|'night' })` Tick & Sons: wall of ticking clocks (`env.update(t, shakeK)` rattles them),
grandfather clocks, counter top 3.0 (z -6.2..-4.6), workbench right, rocking chair seat top 1.7 at (-7.2, -2.0) ry 35 (sit at (-7.35, -2.2), `env.rock(t)`), footstool top 1.0 at (-4.2, -1.0), big left window, spiral stair, pendant lamps.
`tickStreet(S)` brick road along x, Dutch-gable pastel townhouses (fronts z -14), the TICK & SONS clock tower at x 4 (tower clock = `env.hands`, centre (4, 19.6, -14.45); rotate it about y to swing it open), door `env.door.open(k)`,
flower market x -36..-14, teal phone booth `env.booth` at (-47, -10.6), lamps, planters, bunting, pigeons (`env.pigeonsFly(t, k)`). `roofscape(S)` row of flat roofs along x at z 0 (top `ROOF.y` 14) with gabled roofs all round; call `env.follow(x)` (moves the sun's
shadow box) + `env.update(t, x)`. `testLot(S)` DRIVING TEST CENTER: asphalt lot, cone slalom (`env.cones`, first 10 at x -12..15, z 2±0.6), test car `env.car`, wall clock `env.wallClock.set(h,m)`, flags, fence, gate.
Lesson from 016: `body.updateMatrixWorld(true)` does NOT refresh a stale parent — use `root.updateMatrixWorld(true)` before reading child positions (stills jump between frames). Houses ~16–20 tall hide anything behind them from a street-level camera: a giant "over the roofs" needs s ≥ 8 and a camera 45+ units back.

## Episode 018 kit — gingerbread village + the giant hand + the kitchen it sits in (`engine/sets18.js`)
`gingerHouse(S, { name, w, d, h, style: 'pretty'|'plain'|'ugly'|'mayor', col, seed, deck, lit })` gingerbread house (origin = footprint centre, front wall z +d/2, ridge along x at `.ridgeY` = h + 0.42·d):
icing-scallop eaves, gumdrop ridge, candy-glass windows (`.light(k)`), candy canes, swirls, peppermints; `deck: true` = flat roof deck on the ridge (top `.deckY`, x ±3.6, z ±1.9, candy-cane rail, hatch) + chimney at x +5.3 (`.chimney` local top);
`.frost(k)` silver frost + sparkles over the roof (call `.update(t)`), `.scrape(k)` bare patch on the front wall, `.pretty(k)` (ugly style) swaps to a pretty dressing, 'mayor' has a roof sign `.sign` (NOT THIS ONE). `.g` group (lift/rotate it).
`giantHand(S, { skin, sleeve, s })` blocky Roblox hand hanging from a knitted snowflake sleeve that runs 160 up into the sky (`.root` = wrist; `.grip(k)` curls the fingers toward local −z; has its own fill light).
Grip a chimney from behind so cameras in front stay clear: `handAt()` in episodes/018-ninehand/shots_a.js (root at top + (0, 9, −2.8), rotation.y = π). `skyCrack(S, [x,y,z], { w, h })` glowing seam in the night sky (`.open(k, power)`, `.g` — tilt `.g.rotation.x ≈ 0.55` to face the street, `.light` SpotLight).
Sets (all return `{ update(t) }`): `sugarStreet(S, { time: 'day'|'morning'|'dusk'|'night', frost })` Sugarby: chocolate-cobble road along x (z −4..6), houses fronts z −10: BAKERY x −41 (giant cupcake), FUDD (ugly) −20, GUS (pretty + deck) 0 (`GUS_Z` −15, deck top 12.65), MAYOR 20, h40/h60/h80/hm40;
far row z ≈ −45, camera-side row fronts z 26 (keep cameras at z < 24!), candy-cane lamps x ±10/±30 z −6 (`env.lamps`), still moon at night (`env.moon`). `env.houses.{fudd,gus,mayor,h40,h60,…}`.
`gingerParlor(S, { night })` inside Gus's house (walls x ±10, back z −9, ceiling 10, front z 13; workbench back-left top 2.8, fireplace back-right `env.fire`, rocking chair (6.4, 1.5) (solid 'rocking chair'), door on the right wall `env.door.open(k)`, `env.tilt(deg)` tips the whole room, jars slide).
`giantKitchen(S)` the real kitchen at night (walls x ±18, back z −16, deep-blue ceiling 17): table top 3.0 (x ±7.5, z −7..1) with the whole village on a cake board scaled `VILLAGE_S` (0.055; `env.mini`), pendant lamp = the moon (`env.lamp`, globe (0, 11.5, −3), `env.halo`), coffee maker + steam,
plates/forks/milk, `env.eaten` = the Mayor's house on a plate (4.6, 3, −5.6). Stand behind the table at z ≤ −9.4. Lessons: avatar ratio — a scale-1 kid's head is only ~2 above a 3.0 table, so frame the reveal from y ≈ 5.5; a giant head peeking down (`giantHead()` in shots_b.js: avatar with only its head visible) must sit clear of the arm's sleeve line.

## Episode 020 kit — desert wishing-well town + the biggest dog (`engine/sets20.js`)
`bigPup(S, { name, s, col, ear, snout, collar })` blocky golden puppy (s 1 ≈ 4.3 tall incl. ears, nose z ≈ +2.8, tail z ≈ −2.6; feet y 0, faces +Z; tiny 0.3, car 1.55, bus 2.4, giant 7–10):
`.update(t, mode, mode2?, k?)` modes idle wag happy pant run sit lie sleep sad sadsit tilt sniff bark bow (blend mode→mode2 by k) · `.params(t, mode)` + `.apply(p)` for overrides (sit lie bow gait ph wag wagSpeed jaw tongue headX headY headZ ears brow blink breathe bob, `_t: t`)
· `.size(s)` · `.world('nose'|'eyeL'|'eyeR'|'mouth'|'back'|'head')` · `.tail .torso .head .jaw`. Riders: `ride()` in episodes/020-noodle/common.js; put a part on a world point: `placeBy()` in shots_b.js (update a parent group's matrixWorld first when the dog lives in an offset group).
`duck(S)` (`.update(t, walk)`) · `duckParade(S, n, [[x,z],…], { spacing, jitter, s })` → `.update(t, lead)`, `.curve`, `.length` · `endlessBread(S, [[x,y,z],…], { r })` baguette tube (`.reach(u)`, scroll `mesh.material.map.offset.x`)
· `wishCoin(S, { s })` (`.userData.glint(k)`) · `goldBurst(S, n)` (`.update(t, origin, k, { up, spread, size, speed })`) · `pickup(S, { col })` (faces +x, 9 long).
Sets (return `{ update(t) }`): `pennyMesa(S, { time: 'day'|'sunset'|'night', tower, flagsOn })` desert adobe plaza: WISHING WELL at the origin (rim top 1.7, posts x ±2.15 at z 0 — cameras looking across it must pass |x| < 1.9 between the bucket (y < 3.45) and the crank (y > 4.68); `env.well.glow(k)`), back row fronts z −16
(Tess's house x −44 with a round window (−43.5, 10.2), BAKERY x −25 + oven hatch (−20, 3.2), STORE x −9.5, CLOCK TOWER x 4 (31 tall), TOWN HALL x 19, SCHOOL x 37), water tower (56, −34) (`env.tower.topple(k)`, `.splash(k)`), windmill, camera-side row (fronts z 35 — keep cameras at z < 34),
palo-verde tree (−15, 2), benches (±12, 6.5) seat top 1.5, lamps (±9, −8), (±24, 12), fruit cart (22, 2), mesas + dunes, free sand behind the back row (a lying giant dog's head clears the roofs from z ≈ −58). `wellShaft(S, { time })` inside the well looking up (camera ≈ (0.6, −11, 0.6), lens 18–22; `env.glow(k)`, `env.ripple(t0)`, `env.roof`).
`tessRoom(S, { night })` attic bedroom: round window hole in the back wall centre (−0.5, 5.4) r 2.3 (wall z −7.6..−7.0), bed left (mattress top 2.0, x −7.7..−3.5, z −6.8..−0.2), nightstand + lamp (−2.6, −6.0), desk right, moving boxes, dog posters, string lights; outside = night sky.
A giant face in the window: eye 4 units behind the wall (s 7) or the snout through the hole (s ≤ 3.6 fits). Lesson: a SpotLight held right next to a small subject throws a huge wall shadow (line 41).


## Episode 021 kit — railway station lost-property office + the Night Train (`engine/sets21.js`)
`nightTrain(S, { cars })` navy-and-gold steam loco (x -8..8, faces +x, driving wheels r 2, side rod; cab floor y 3.4 — stand the driver ~0.4 lower so a cap fits the window (x -5.6..-2.4, y 6.2..8.8, z +2.6);
cab door x -7.7..-6.3 with two steps) + cars behind (first = mail car with a sliding LOST PROPERTY door): `.g` (set position: track centre z; move x yourself), `.update(t, { dist, steam, whistle, door })` (dist rolls wheels + rod; whistle = jet on the cab roof).
`stationClock(S, [x,y,z], { r, cube, rod })` (`.set(h, m)`, `.update(t)` ticking second hand; `cube` = four faces) · `envelope(S, { text, wet, s })` (`.userData.update(t)` drips when wet) · `letterPaper(S, text, { w, sign })` handwritten sheet
· `tagCard(S, [[label, handwriting], …], { s })` luggage tag · `portersCart(S)` (`.userData.roll(dist)`, deck top 1.15, handle at -x) · `temperJar(S, { s })` furious little red monster under a glass dome (`.update(t, 'sulk'|'rage')`, `.lid` meshes, `.m` monster)
· `thoughtTrain(S, { n, s })` toy loco hauling thought-clouds (`.update(t, { cx, cz, rx, rz, lap, y })`) · `hourglass(S, { s, light })` (`.userData.update(t, k, glow)`) · `keyRing` · `teddy(S, col)` · `coffeeCup` · `pigeon(S, { s })` (`.userData.update(t, 'peck'|'walk'|'fly')`)
· `hornSpeaker(S)` (`.userData.ring(t, k)`) · `framedPhoto(S)`.
Sets (all return `{ update(t) }`): `lostHall(S, { time: 'evening'|'morning', h, m })` LOST PROPERTY office (walls x ±13, back z -10, front z 16 with double doors `env.door.open(k)` (negative k swings outward), ceiling 12): counter x -6.2..4.2, z -3.6..-2.0, top 3.08
(solid 'counter'; clerk behind at z -4.9, customers at z ≥ -0.9), shelves of tagged lost things on the back wall (front z -8.45, boards y 2.6/4.8/7.0/9.2; one empty bay `env.slot` — a camera fits inside it at (3.9, 5.75, -9.75) looking out),
hanging clock `env.clock` (2.9, 8.5, -6), sign, pendant lamps, bell (1.3, -2.6), tag spike (2.3), PA mic (3.4, -2.7), banker's lamp (-5.3), arched window with sun shafts (`env.sun`), cart doorway in the right wall (z 0..4), bench left, trunks front-right, `env.key`.
`grandStation(S, { time: 'sunset'|'day'|'dusk', sign, clockX, train, trainX, h, m })` platform along x under an iron-and-glass roof: platform top y 0, z -5..14; track centre z -8; arcade walls z -21 / 14.5; LOST PROPERTY doorway in the end wall x -58;
open arch + sun + clouds at +x; cube clock (clockX, 11, 3), PLATFORM sign (clockX-9), speaker pole `env.speaker` (clockX+6, 0, 9.5), `env.pigeons`, `env.train` (nose at trainX: loco trainX-16..trainX, mail-car door ≈ trainX-22.3), `env.follow(x, z)` moves the sun's shadow box + key light, `env.key`.
`trainCab(S)` inside the cab (walls x ±5.5, back z -4, open to the camera): windows with scenery streaming (`env.update(t, { dist, sway })`), console + brake lever `env.brake(k)` right, sliding MAIL door left `env.door.open(k)`, bench under the windows (seat top 1.82, sit at z -3.0, x -4.9..1.9), stove `env.fire`, lantern, `env.key`.
`letterCar(S, { front })` mail car beyond the cab's left wall (x -30..-5.9, z ±4.2), racks + drifts + towers of envelopes addressed "Mara" (instanced), swaying lamps, falling letters; `front: false` removes the camera-side wall for side-on shots (camera at z 9–12).
Sounds (engine/sfx.py): `whistle` `chuff` `hiss` `ticktock` `clunk`.
Lessons from 021: two full sets in one shot (an intercut) both light the scene — build each in its own `THREE.Group` and toggle `.visible` per segment, copying the group's `background`/`fog` to the scene (shots 3, 25, 39). A prop "held" with `rUp` + `rFwd` together often ends up out of frame —
anchor small hero props at a fixed spot or between both hands (`hands()` in episodes/021-lostproperty/common.js). `look = 'flash'` darkens an already-dark set: add a strong fill (100+) for flashbacks on the platform. Blinks land on preview frames — a face that looks "eyes closed" in a still is usually a blink.

## Episode 022 kit — basement monsters + Marrow Street (`engine/sets22.js`)
`ledgerBeast(S, { name, col, belly })` the tenant downstairs: a seated furry beast ≈ 23 tall (root = seat on the ground, faces +Z; head centre ≈ root + (0, 16.6, 1), eyes r 1.9 at x ±3.3, feet reach z +10.6):
`.update(t, { breathe, blink })` every frame, `.look(vec3)`, `.eyes(open 0..1, glow 0..1)` (glow = eyes shining in the dark), `.brow(k)` (−1 angry … +1 gentle), `.jaw(k)`, `.glasses(bool)` + `.glassesG` (animate it to put them on), `.head` (rotate it),
`.reach('R'|'L', worldPoint, { face, hint })` two-bone IK arm (no point = hand on knee; `face` = palm normal, `hint` = elbow direction), `.grip(side, k)`, `.tip(side)` world point between the claws, `.hold[side]` (Group for props). 'R' is the beast's right = screen left.
Put the claws ON a point with `reachHold(B, side, H, opts)` (episodes/022-downstairs/shots_b.js — iterates the wrist until the hold point lands on H). Tagged for the clip checker as `beast`.
`cellarArm(S, { name, col, nail, s, len })` a monster arm coming up out of a hatch (`.g` position/tilt, `.rise(h)` fingertips ≈ h above the ground, `.wrist`, `.grip(k)`, `.hold` — parent props to it); whitelist `['*Arm*', 'pavement']` (the hatch is a hole).
`monsterHand(S, { s })` a free giant hand (fingers +Y, palm +Z, forearm stub 9 back along −Y; `.grip`, `.hold`, `.thumb` — tuck the thumb (`thumb.rotation.z = 0`) to pass a 4.2-wide doorway at s ≤ 1.25). `cellarHatch(S, [x, z], { w, d, col })` (`.open(k)`, `.light`, `.bang(t)`).
Props: `paper(S, lines, { w, h, tex, glow })` a sheet with text (lines = `[text, font, colour, dy]`; `textTex22` is the texture) — receipts, leases, notices, score cards; darken `userData.front.material.color` under strong lamps · `plateOf(S, { food: 'lasagna'|'spaghetti'|'none', s })` · `lasagnaTray` ·
`spade(S)` (handle end at y 0; `.userData.bend(k)` bends it like a spoon) · `handTorch(S)` flashlight along +z with a real SpotLight + flare (`.userData.on(k)`) · `goldCoin` · `goldSack` · `rat(S, s)` (`.userData.update(t, 'sniff'|'shock')`) · `sock` · `laundryBasket` · `pillow` · `bigPencil(S, len)` (tip at the origin).
Sets (all return `{ update(t) }`): `marrowStreet(S, { time: 'night'|'dawn' })` cobbled street along x — pavement z −10..−2, road z −2..10, fronts z −10: OPERA HOUSE x −51..−25 (columns, marquee, hatch (−38, −4.6)), LAUNDROMAT x −19..−1 (neon WASH, hatch (−11, −4.6)),
No. 9 x 6..22 (stoop top 1.2 at (14, −9.15), door, bins (3.9, −8.6), hatch (9, −4.6)), fillers beyond; lamps x −24.5 / 1.5 / 25; `env.hatch.{opera, wash, nine}`, `env.follow(x)` (moon shadow box), `env.keyAt(x, y, z, i)` face light, `env.shake(k)`. Keep cameras at z < 16 looking toward −z.
`danaFlat(S, { receipts })` studio flat (walls x ±9, back z −8, ceiling 9.5, front z 12): counter + stove back-left (top 3.0), night window, fridge with bills (0.1, −7), cork board (2.35, 5.4) `env.receipts(n)`, front door opening x 3.7..8.2 in the back wall (`env.door.open(k)`, hinge x 3.7 — the leaf sweeps z −8..−3.5),
round table top 2.6 at (−2.6, −2.2) (stand behind at z −4.6), pendant lamp `env.lamp`, daybed right wall, `env.key`. `cellarHall(S)` back hall (walls x ±5.5, back z −9, front z 12): THE basement door x ±2.1 (`env.door.open(k)`, hinge x −2.1, swings toward +z; open stairwell behind it — a camera fits at (0, 2.4, −12)),
`env.glow(k)` gold light from below, `env.dust(k)` gold dust on the handle, `env.bulb` swinging bare bulb, `env.sign`; stairs up on the right at x 3.2..5.7, z 1..8 (keep cameras at x < 2.8 there). `deepStairs(S, { zone: 'boiler'|'bedrock'|'dark' })` endless stair descending toward +z:
steps x ±3.5, `stairY(z)` / `stairWalkY(z)` (step k: centre z 1.4k, top y −0.8k), ledges to walls x ±8; build two zones in two Groups for an intercut; `env.keyAt(...)`; whitelist `[name, 'step']`. `hoardCavern(S)` (`CAVE` has the marks): beast seat (0, 1.2, −14), Dana (3.6, 0, 7), Crane (−3.8, 0, 6), banker's lamp post (−16.5, 4.5),
lectern + open ledger `env.ledger` at (−9.2, 5.5, 0.2), plate shelf at (19, −4) facing (−x, +z) (`env.shelfL`), painting on the left wall (`env.painting`), sacks (7, 8); `env.set(k, { shelf, paint })` lamp on/off, `env.eyes(k)` the light the beast's eyes throw.
Sounds: `breath` (something huge breathing), `clang`. Tool: `python3 tools/anim_strip.py episodes/NNN out.jpg 12 30 …` (4-frame animation strips, one page load).
Lessons from 022: check new export names against the whole kit (`shovel`, `torch`, `flashlight` already existed — a clash only shows as a page that never becomes ready; run the grep in the notes or load the page once before writing shots). Point/spot lights are physical: at 15–25 units a light needs ~50–150, not thousands (first pass whited out the cavern);
pale skin blows out first — check Crane-type characters at q=1. A bare-bulb practical 3–4 units from a face needs ≤ 20. Single-frame renders (stills/thumb) show state set AFTER an `update()` call one frame late — set state first, then update. An avatar with its arms is 4 wide: doors people walk through need a 4.5 opening.

## Episode 023 kit — the midnight visitor: back yard, quarry, lander (`engine/sets23.js`)
`marsLander(S)` tiny dented lander HOPE 7 (legs r 4.8, capsule r 2.7 from y 2.2 to 6, cone to 7.8, dish, hatch facing +z with a ladder at local (0.95, ·, 3.3), engine bell): `.g`, `.update(t, { fire, power, cough })`
(fire = small flame on the front-left foot `.flamePos`, power 0..1 = bulbs chase + blue under-glow, cough = black puffs from the bell). `visorHelmet(A)` white helmet + mirrored gold visor on an avatar (`.lift(k)` raises it off, `.glow(k)`, `.blink(t)`, `.g`;
hide `A.hairMesh` while it is on) · `helmetProp(S)` · `feelers(A, { col, h })` spring antennae that poke up through any hat (`.set(k, t)`, overshoot with `hn`; works on any object with a `headMesh`, e.g. `{ headMesh: dog.head }`).
Props: `gardenGnome(S, s)` · `miniFlag(S)` (`.userData.wave(t)`) · `kettleBbq(S)` (`.userData.lid`) · `kidBike(S, col)` · `yardMailbox(S)` · `wrench(S, s)` · `toolbox(S)` · `jumperCables(S)` · `trapNet(S, r)` see-through net ball (`.userData.rope(len)`) ·
`sprinkler(S)` (`.userData.spray(t, k)`) · `dirtBag(S, s)` · `kidDrawing(S, w)` (COME HOME SOON) · `astroCamera(S)` (`.userData.flash(k)`) · `stick(S, len)` probe along +z · `notePad(S, lines, w)` clipboard · `lawnMower(S)` (`.userData.puff(t, k)`) · `smokePuffs(S, n, col)` → `(t, origin, k, opts)`.
Sets (all return `{ update(t) }` + `keyAt(x, y, z, i, col)` face light + `follow(x, z)` moon shadow box): `dustyYard(S, { time: 'night'|'dusk', yard: 'opal'|'bell', reveal, gnome, flag, dug, bike, bbq, mailbox })` — house back wall front z −12 (x −25..−3) with a real window hole
centre (−8, 5.2) (stand someone inside at (−8, −0.1, −13.6) and whitelist `[name, 'house wall']`), back door x −17 + porch lamp `env.porch`, picket fence z −12 with a gate x 9..12.2 (`env.gate.userData.open(k)`), flower bed x 2..8 (`YARD.gnome`, `env.gnome`, `env.flag`, `env.hole`),
dog house (−0.7, −9.7), shed (20, −9.2), `env.bike` / `env.bbq` / `env.mailbox`, string lights, fireflies, rust dunes; `env.landing(k, t)` fireball coming down behind the ridge (k > 1 = after-glow), `env.win(k)`. `reveal: true` adds wide rust plains, craters, neighbours, two moons,
a blue star and the WELCOME TO MARS sign at (10, 0, 44) (set `cam.far = 1400`). `opalRoom(S)` bedroom (walls x ±8, back z −8 with a real window hole centre (0, 5.2), ceiling 9, front z 11; bed left, desk + lamp right, telescope, pin board on the right wall at (7.95, 5.3, −1.6), fence + sky outside:
a visitor stands at (0.3, 0, −10.5), cameras fit outside at z ≈ −13). `quarry(S, { dot })` rust quarry: lander `env.lander` at (0, 0, −8), floodlight (12.5, −4.5) `env.flood`, crate to sit on (−7.2, −1.8) top 1.2, boulder (14.5, 3.0), ledge on the right rim (top y 8, x 23..35, z −14..−4),
the way in on the right-front (x 17..25, z 3..7); `env.update(t, { fire, power, cough })`; `dot` = moons + blue star high in the sky. `landerInside(S)` (walls x ±6.4, back z −3.6): specimen shelves x −5.6..1.8 (boards y 2.4 / 4.4) with labels, drawing at (3.9, 5.0), console right.
Lessons from 023: the 9:16 frame shows only 13.5·d/lens units of width — a single standing character with gestures needs d/lens ≥ 0.45 (lens 28 → 12.5 away), a two-shot 7 apart needs lens 22 at 20; first-pass mediums at 8–9 units were all too tight. A helmet or hat that covers the head needs `A.hairMesh.visible = false`.
Long side-parted hair hides the face from 40° off-axis: turn such a character almost square to the camera in group shots and keep her head turn ≤ 15°. Glowing paper (`paper` glow 0.5) under a spot light blows out — use glow ≤ 0.15 and darken `userData.front.material.color`. Random set-dressing rocks must skip every mark and walk path (the first ring sat on the path into the quarry and gave black frames).


## Episode 024 kit — the cat that sneezes: flat, vet, floor 40, corner office (`engine/sets24.js`)
`houseCat(S, { name, col, belly, stripe, collar, s, face })` chunky blocky tabby whose head is a real avatar head (fur-coloured skin), so **every face in engine/faces works on it** (`.setFace('catface')`, automatic blinks) —
≈ 3·s tall sitting incl. ears, faces +Z, feet y 0. `.update(t, mode, o)` modes `stand walk run sit loaf sleep knead faint` with `o = { turn, nod, tilt, bob, tail, pawR, pawL (0..1 front paw raised), pawAng (radians, 0.45 = low push, 1.45 = high), pawLen: 0 (keep the leg long), to + mix (blend to another mode) }`;
`.sneeze(t, t0)` → `{ nod, bob, k }` (breath in 0.45 s, snap at t0 — add to `o.nod`/`o.bob`); `.headPos()`, `.pawPos('R'|'L')`, `.root`, `.A` (head avatar; its `name` is the collision name — only the head is checked). A push with a paw: object at cat-local (0.38, 0, 1.3), see `pushOff()` in episodes/024-catpromotion/shots_a.js.
`swapFx(S)` body-swap sparkle, stateless: `.update(t, t0, [x,y,z], [x,y,z])` every frame (two star rings + flash from t0). Episode helper `catBag(S, face)` (common.js) = the pet tote with the cat riding in it (`.at(x, y, z, ry)`, `.up` sinks the cat, `.cat`, `.bag`).
Props: `pepperShaker(S, s)` · `tunaCan(S, open)` · `deskMug(S, col)` (#1 BOSS; `.userData.spill(k, x, z)` puddle) · `toteBag(S, col)` · `laserDot(S)` (`.userData.at(x, y, z, t)`) · `briefcase(S)` (origin = handle) · `thermometer(S)` · `trashBin(S)` · `sugarCup(S)` · `candleJar(S, col)` ·
`pottedPlant(S, [x, z], { s, pot, leaf, n })` monstera (`.userData.shake(t, k)`) · `sunSpot(S, pos, target, opts)` window-pane cookie spot · `sunShaft(S, from, to, w, col, op)` visible light shaft (`.userData.set(k)`) · `textTex24(lines, { w, h, bg, border })`.
Sets (all return `{ update(t), key, keyAt(x, y, z, i, col) }`): `ninaFlat(S, { time: 'day'|'evening'|'night' })` studio flat (walls x ±10, back z −8, ceiling 10, front z 13): mint retro fridge x −7.8..−4.6 (top y 6.4, front z −5.2; `FLAT.fridgeTop`), calendar on its door, navy counter x −4.4..3.0 (top 3.0, front z −6) + window,
front door opening x 4.75..9.25 in the back wall (`env.door.open(k)`, hinge x 9.25 — the leaf sweeps z −8..−3.6; hall behind, `env.hallL`), left-wall window + sunbeam `env.sun` / `env.shaft` on the rug + cat bed at (2, 0.45, 2.6), couch right-front (top 1.5), cat tree left-front (top platform 5.83 at (−8, 8.6)), bookshelf right wall, pendant lamp at (2.5, 7.8, 0.5).
`vetRoom(S)` exam room (walls x ±9, back z −8, ceiling 9.5, front z 12): steel table top 3.05 at (0, −2.2) (x ±2.3, z −3.4..−1.0), exam lamp high above it, cabinets back-left (x −8.8..−3, z < −6.3), posters, goldfish stand top 2.2 at (6.2, −4.6), carrier, scale, chair.
`fortyLobby(S)` floor-40 lobby (walls x ±9, back z −7, ceiling 10, front z 13): lift opening x −7.0..−2.6 (`env.lift(k)`), bench top 1.7 at (−0.2, −5.6), frosted CEO door opening x 2.35..6.85 (`env.door.open(k)`, hinge 6.85), reception desk top 3.3 at (−5.6, 1.6), DAYS SINCE LAST FIRING sign.
`stoneOffice(S, { screen })` corner office (walls x ±11, window wall z −10 with skyline + drifting clouds, ceiling 11, front z 17): desk END-ON x ±1.3, z −5.6..−1.4, top 3.0 (`OFFICE`), sun shaft onto it `env.sun(k)`, presentation screen back-left `env.screenOn(k)`, plant (7.6, −5.2), nameplate `env.np`, `env.update(t, plantShake)`.
Lessons from 024: a side-by-side two-shot is small in 9:16 — stage people at ±60° around a narrow prop and use lens 25–26 at 17 units; an arm reaching over a 3.0 table needs `rFwd ≥ 100` (the arm is 1 thick). The clip report only shows the FIRST sample where a pair overlaps ("@0%" usually means the whole shot).
Set state as a pure function of t (stills render single frames): pass t0 to effects instead of "firing" them. A day-time cookie spot needs ≈ 600, not thousands; white fur blows out under a key > 8. Long hair hides faces in profile handshakes — turn both bodies ±60° to the lens.

## Episode 025 kit — texts that come true: ducks, a phone you can read, a bread factory (`engine/sets25.js`)
`pekin(S, { s, hat, name })` chunky white duck (≈1.75·s tall, faces +Z): `.update(t, mode, o)` modes stand waddle run sit flap peck (o: turn nod tilt neck flap hop foot brow(−1 angry..+1) hat(0..1) quack ph), `.at(x, y, z, ryDeg)`, `.headPos()`.
`duckFlock(S, n)` n instanced ducks in 4 draw calls (900 are cheap): `.update(t, (i, t) => ({ x, y, z, ry, roll, pitch, s, hat }) | null)`; `waddle(i, t, k)` → { roll, y }. Crowd helpers live in episodes/025-typos/common.js:
`crowd(n, seed, { x0, x1, z0, z1, avoid: [[x, z, r]] })` jittered floor spots, `mill(b, i, t, k, face)` wandering, `chaos(S, nFloor, { avoid, hats, nBelt, area })` → `fl(t, { k, hat, face, hop })`. Always add an `avoid` circle around every character AND the camera (r ≈ 4) — a duck on the lens fills the frame.
`textPhone(S, screens, { s, col })` phone with a readable chat (unlit canvas; s 1 = 3.2 × 6.4 for insert shots, 0.2 in a hand): screens = [{ name, sub, col, msgs: [{ t, hl, them, col, note, size }], chips: [...] }], `.userData.show(i)`, `.userData.glow(k)`.
Insert shots: `ins(cam, ph, p, from, toward, { lens, lens2, dist, x, y })` (common.js) floats the phone `dist` (9.2) in front of the lens — keep the camera ≥ 13 from any character or they stand in front of the screen; captions cover y 0.62–0.78, so keep bubbles in the top half (`y` offset).
`camel(S, { s })` (≈6.6·s tall; `.update(t, { chew, turn, nod })`). Props: `breadLoaf(S, { stamp })` (`.userData.stamp(b)` duck footprint on top), `raisinPlate`, `rollingPin(S, len)`, `doughSheet`, `seedShaker`, `shovel25`, `cakeBox(S, text)`, `breadCrate(S, text)`, `flourBag(S, text)`, `clipboard25`,
`burst25(S, n, { col, size, opacity, seed })` → `(t, t0, [x,y,z], { spread, up, life, grav, loop })` stateless particle burst (crumbs, flour, sparkles, splinters; `loop` repeats it).
Sets (all return `{ update(t), key, keyAt(x, y, z, i, col) }`): `breadFloor(S, { hole })` LOAF & SONS factory floor (walls x ±18, back z −10, ceiling 14, front z 17 — camera z ≤ 16.5): oven x −18..−12.5 with a glowing mouth on its +x face, conveyor `FLOOR.belt` (x −12.5..5.5, z −4.5, top 2.6; `env.loaves`, `env.beltSpeed`, `env.belt(t, { stampX, hide })`), ledge behind it (`FLOOR.ledgeZ`), hopper + chute (`FLOOR.spout`), packing table x 5.6..7.9, time clock (`FLOOR.clock`, crate stack top `FLOOR.clockTop`, `env.lever`), roll-up door x 9..15 (`env.door.open(k, shaft)`), window light shafts `env.shafts`, Ruby's lift square `FLOOR.lift` (`env.lift.raise(h)`; `hole: true` opens the ceiling above it).
`sandKitchen(S)` (walls x ±8, back z −8, ceiling 9.5, camera z ≤ 14.8): `env.sand(k)` dune through the back door (0 clean … 1; 0.75 keeps a camel under the ceiling), `env.height(x, z)`, `env.stream(k)` sand jet, `KITCHEN.table`.
`factoryRoof(S)` sunset roof: lift at (0, 0) (`env.lift.raise(h)`), parapet z −12.4, sign at (5.5, 6.6, −11.2), chimneys, water tower (−18, −3), `env.sand(k)` + `env.height` finale dune over the back-right parapet.
Sound: `quack`, `quacks` (three), `flock` (2.4 s bed of many ducks).
Lessons from 025: the 9:16 frame is ~6.5 units wide at 12 units with lens 24 — two people 4.6 apart need lens 20–22 from 15+; white crowds bloom out fast under a strong spot (the door light) — drop the light and `S.userData.comp` for reverse shots; additive light-shaft planes wash out any camera that looks through them (`env.shafts.forEach(s => s.visible = false)`); a set built into a Group (two sets in one shot) keeps its `background`/`fog` on the group — copy them to S per segment; lone letters ("One S.") are dropped by the voice — reword.

## Episode 026 kit — the sock hop: living socks, a laundromat, the inside of a dryer (`engine/sets26.js`)
`sockGuy(S, { col, cuff, toe, pattern: 'plain'|'stripes'|'argyle'|'dots', pcol, s, shades, glasses, phones, hole, crown, plain })` living sock (≈ 4.1·s tall, faces +Z, the foot sticks out toward +Z; a real sock next to a person is s ≈ 0.3):
`.update(t, mode, o)` modes stand hop inch dance sit (o: turn lean tilt (degrees), mouth 0..1, brow −1 angry … +1 worried, hop, squash, sp, ph), `.at(x, y, z, ryDeg)`, `.top()` (world point on the cuff — balance a coin there), `.root`, `.leg`. `plain: true` = an ordinary sock without a face (frames, hands, baskets).
`sockFlock(S, n, { seed })` n instanced socks in 6 draw calls: `.update(t, (i, t) => ({ x, y, z, ry, lean, roll, turn, s, sq }) | null)`; `sockDance(i, t, k)` and `sockInch(i, t, sp)` give the pose bits. Crowd helpers in episodes/026-sockhop/common.js: `spots(n, seed, { x0, x1, z0, z1, gap, avoid: [[x, z, r]], lanes: [[ax, az, bx, bz, r]] })`
(a jittered grid that REJECTS spots inside circles and inside capsules — always add a lane from the camera to the subject, a sock 3 units from the lens fills a 9:16 frame), `clubCrowd(S, n, opts)` → `fn(t, { k, face: [x, z], faceK, hop, lean })`, `giantHank()` (an avatar ×8 behind the club's round door), `queue()` (shots_a.js), `scroll()` (a paper that unrolls along the floor, shots_b.js).
Props: `quarter(S, s)` · `bigPen(S, len)` (ballpoint along +Y, tip at the origin) · `lid26(S, col, r)` (plastic lid on its edge; roll it with `rotation.z = -x / r`) · `coffeeCup26(S)` · `laundryBasket26(S, [x, z], { col, heap })` (`.userData.wiggle(t, k)`) · `sheet26(S, lines, [w, h], { cw, bg, border, glow, pos, rot, draw })` text sheet / poster / sign (lines = `[text, font, colour, dy]`)
· `feet26(A, { R, L })` footwear on an avatar, each side `{ sock: col, pattern, pcol, cuff, sandal: true, shoe: col, bare: skinCol }` (socks with sandals, one bare foot, lace-ups…).
Sets (all return `{ update(t), key, keyAt(x, y, z, i, col) }`): `sudsPalace(S, { time: 'day'|'night'|'dawn', rules, posters, cups, chair, h, m })` laundromat (walls x ±16, back z −10, ceiling 12, front z 17 — camera z ≤ 16.5): dryer bank on the back wall (fronts z −7.3; No. 5–9 at x −9.2 … 9.2),
DRYER NINE at `SUDS.nine` with a real drum cavity (r 1.75, z −9.7..−7.5 — a camera fits inside looking out): `env.nine.open(k)`, `.glow(k)`, `.shake(t, k)`, `.sign` (OUT OF ORDER), `.glass`, `.light`; CHANGE machine back-right (`SUDS.slot`, `env.coins(k)`), soap vending back-left, washers along the left wall (the open one = `SUDS.washer`, `env.suds(k)`),
folding table top 2.8 (`SUDS.table`: x −7..1, z 0..3), orange chair seat top 1.7 at `SUDS.chair` (`chair: false` removes it — it blocks cameras looking at the right half of the dryers), baskets `env.baskets` (`SUDS.baskets`), notice board at `SUDS.board` (MISSING posters, or `rules: true`), `env.clock(h, m)`, neon sign, fan, bubbles (`env.bub`), `cups` = coffee cups on the table.
`backOffice(S, { night, strings, frame, cups })` (walls x ±8, back z −7, ceiling 9, front z 11): string wall `OFFICE26.board` (`env.strings(k)`), framed pink sock `OFFICE26.frame` (`env.twin`), desk `OFFICE26.desk` (top 2.8, x −2.4..4.4, z −3.6..−1.4; lamp left, complaints box, CCTV monitor right — a camera fits behind it at z ≈ −5.5 looking toward +z), filing cabinet, blinds window, cupboard on the right wall (`env.cup.open(k)`, lidless tubs).
`drumClub(S, { glass })` inside dryer nine at sock scale (socks at s 1, a person at scale 1 is "sock-sized"): dance floor x ±11, z ±11 (drum wall r 17 round it), round door at −z (`CLUB.port`, r 7.5, a spool step under it at z −14.4..−9.2, x ±2.6 — keep low cameras out of it), DJ stage at +z (`CLUB.dj`, top 1.2, z ≥ 9.4), softener bar left (`CLUB.bar`), quarter tables right, mirror-button ball `env.ball`, light dots, bulbs; `env.update(t, { beat })` (beat 0 = the music has stopped).
Lessons from 026: a `CylinderGeometry` with `BackSide` needs `openEnded` or its caps wall you in; a crowd needs a clear LANE between camera and subject, not just a circle round each (reject spots, don't push them — pushed spots pile up on the circle's edge); soles of blocky feet read as plain boxes — show feet from above or the side; small light-coloured props 4 units from the lens blow out under the automatic face fill (`S.userData.faceFill = false | 0.4`); set furniture that sits between the usual camera and the action (the chair) needs an off switch.


## Episode 028 kit — the moon driver: open sky, the moon as a vehicle, the sun as a character (`engine/sets28.js`)
`skyWorld(S, { time: 'night'|'predawn'|'dawn'|'day', sea, town, high, seaY })` open sky with no ground: gradient dome, stars, a scrolling instanced cloud sea below (`env.update(t, { speed })`, negative speed = flying toward +Z), town lights under the clouds at night, hemi + sun + rim lights.
`env.dark(k)` cross-fades any time of day to an eclipse night (dome, stars, lights, cloud tint), `env.starsSeq(u)` brings the big stars out one by one, `env.lit(k)` scales the lights. The dome is r 250 round the origin — keep cameras and props inside it (camera far plane is 300).
`moonRig(S, { time, flour, scorch, melted, toast, lunch, flag })` the moon, stationary at the origin (scroll the sky): sphere R 10 whose top is a plank deck (top y 0, r 5.2, rope posts at r 4.85 with a gap at the front). `MOON28`: `seat` [x, z] + `seatY` 2.2 (sit with `sitOn` + the `PEDAL(t, speed, amp)` pose),
handlebars `bars`, crank, the flywheel at `wheel` (x −2.7), lantern at `lamp`, lunch crate + plate at `plate` (x 2.35..4.25, z 0.45..1.95). Free standing spots: (2.2, 3.5), (1.2, 3.2), (2.3, −0.5), (−2.3, −2.4). `env.update(t, { pedal | phase })`, `env.glow(k)`, `env.group` (move / tilt the whole moon; parent a rider with `env.group.add(A.root)`), `env.sand` (the sandwich), `env.wheel`, `env.bars`, `env.lamp`.
Options dress the clues: `flour` (white deck), `scorch` (a burnt trail from the front edge to the saddle), `melted` (drooping bars), `toast` (toasted sandwich + steam). Cameras outside the rail must aim between posts (posts every 30° starting at 45° from +Z).
`sunBeing(S, { r, coat, light, lightK })` the sun as a character (r 4.5; scale the root — ×0.74 next to an avatar, ×1.5–2.4 far away in a town sky): `.face(name)` happy smile sleepy asleep yawn sorry shy awe cry ouch, `.say(t, face, on)` mouth flap while talking, `.arms(l, r)`, `.squash(k)`, `.glow(k)`, `.update(t, { droop, spin, pulse })`, `.root`, `.body`, `.halo`, `.light`. `coat: true` = trench coat + fedora + shades (faces smile / ooh / yawn).
Her point light is strong: next to an avatar use `lightK: 0.12`, and keep cameras out from between her and the avatar (the additive halo sprite washes the frame orange).
`skyDepot(S, { time, letters, parked })` DEPARTMENT OF SKY moon depot (platform x ±17, z −8..12, facade front z −7.1): `DEPOT28.clock / board / plaque / box / bench`; `parked: false` hides the dummy moon so a `moonRig` can dock in front (`group.position.z = 22.7`, camera at z ≈ 31 looking back at the sign).
`sundialPlaza(S, { time: 'day'|'predawn' })` town square: sundial at `PLAZA28.dial`, clock tower at `PLAZA28.tower` (`env.clock(h, m)`), stall, sunflower bed (`env.flowers(k)` droop), rooster fence, lamps; `env.dark(k)` (lamps come on), `env.update(t)`. Stage people at z −3..3, |x| ≤ 5 for a camera at z 15–18, lens 22–24.
Props: `rooster28(S, { col })` (`.userData.update(t, crow)`), `sandwich28(S, toasted)`, `medal28`, `flourBag28`, `eclipseDisc28(S, pos, r)` (black disc + corona, `.userData.set(k)`).
Lessons from 028: head gear that sits near the brow (goggles, cap) hides the eyes on avatars — check a close-up before committing; a character much bigger than an avatar needs its own scale for two-shots (decide it before blocking); a canvas brow that slants down toward the nose reads angry — worried is inner-end-up;
tinting far clouds toward night at small `dark` values leaves odd blue polygons in a day sky (tint with k²).

## Episode 029 kit — Muchmore, the town where every gift must be topped (`engine/sets29.js`)
Sets (all return `{ update(t) }`, call every frame; all are listed in episodes/SETS.md — do not reuse them as backgrounds):
`tulipLane(S, { time: 'day'|'morning'|'sunset', cake, piano, boat, lake, lighthouse, toaster, couch })` two-sided street of gift-wrapped houses (polka dots, ribbon bands, roof bows): Felix's plain blue house
(door x −10, front z −12, step top 0.3), Mrs. Plum's plum house (door x 10), picket fence along x 0 (z −12..2, collider `fence29`), lawns z −12..2.5, sidewalk z 2.5..6, road z 6..14, far house row fronts z 24 (reverse shots),
GIFT ALARM pole at the house end of the fence (`env.siren(t, k)`), mailboxes at (±2.6, 3.3). Options add the gift war (`TL29` has the spots): cake by Felix's door (`env.sparks`), piano, couch, boat (floats when `lake`), a pond over
Felix's whole lawn (ellipse centre (−10.2, −3.2), radii 9.3 × 5.4), a lighthouse in it (`env.beam`). `mayorOffice(S)` room x ±9, z −9..5: desk top 2.9 (colliders `desk29`/`deskbody29`, stand behind it at z ≤ −6.7),
card drifts + towers (instanced), THE BASKET portrait at (4.6, 5.9), window left. `giftShop(S)` room x ±10: bays SMALL / LARGE / UNREASONABLE on the back wall, counter along z at x 4.2 (`counter29`), the catalog `env.book`
(`env.page(k)` flips to the VOLCANO page). `townLine(S, { time: 'day'|'sunset', market })` road along x, white line across it at x 0 (town on −x), WELCOME sign at (−6, −7), bus stop at (10, −6.6), `market` = three swap tables + bunting.
Props: `whale29(S)` (`.root`, `.tag` gift tag, `.update(t, { spout, wag })`; 7 long — scale the root; half-submerge with root y ≈ 0.35), `gift29(S, [w,h,d], col, ribbon)` wrapped box + bow, `bow29(col, s)`, `piano29`, `couch29`,
`toaster29(g, stand)`, `muffin29`, `cookie29`, `candle29` (`.userData.flame`), `coffee29`, `pen29`, `card29` (thank-you card).
Framing lessons from 029: at lens 30 a two-shot of people 5 apart needs distance ≈ 14 at lens 24 (`two()` in episodes/029-muffin/common.js); never stage a conversation in pure profile — big fringes (`feathered`, `afro`,
`longwaves`) hide the whole face from the side and from high angles: turn both people ±55° toward the camera and shoot walkers from ahead; `faceCam`'s `side` is along the character's right (for ry = +90 a positive side moves the camera to −z).


## Episode 030 kit — Loon Lake marina + THE LAZY SUSAN, a houseboat that is a character (`engine/sets30.js`)
`susan30(S, { dirty, arms, ribbon, night })` the houseboat as a character (root pivot (0, 0, −7); cabin front wall z −6 faces +z; deck top y 0, front deck z −6..−2.6, hull x ±7.3): porthole eyes `.eyes(open 0..1, glow 0..1)`,
`.look(dx, dy)` (−1..1), `.brow(k)` (−1 angry … +1 worried), `.eyeList[i].lid/.pup` for a wink or crossed eyes; the door is the mouth `.door(k)` (`.knob()`, `.knobGlint`), `.ribbon(b)`; gangplank `.plank(k)` (0 down, 1 pulled up — a raised plank hides the door from the front:
shoot the door from x ≥ 6); pole arms with a mop (side −1) and a sponge (+1): `.reach(side, [x, y, z])` two-bone IK to a world point (reach ≈ 6.3 from the shoulders at (±5.25, 3.3, −7)), `.arm(side, { yaw, pitch, bend })`, `.rest(t)`, `.tip(side)`, `.armsOn(b)`;
`.setDirty(k)` (grime, junk, no flower boxes), `.lit(k)` roof bulbs + windows + warm light, `.update(t, { bob, shake, tilt, bubbles, sparkle })` every frame.
`loonLake30(S, { time: 'day'|'morning'|'sunset'|'night', susan: {…}|false, party })` → `{ susan, update(t), keyAt(x, y, z, i, col, k) }`: pier along x (top y 0, z 0..5), Susan at x 0, Pearl's lawn-roofed DAISY at x −25 (roof top `LAKE30.roofY`), OL' RUSTY at x 25,
lamps x ±15.5 (z 0.35), crates x −18.5..−22.6, bench x 20.5, heron post `LAKE30.heron`, rowboat, buoys, lily pads, BAIT shack on the +x shore, pines, hills, mountains, mist; night = stars, moon, fireflies, lamp streaks; `party` = coloured bulbs + glow on DAISY's deck.
`susanCabin30(S, { state: 'messy'|'clean', time: 'day'|'night' })` inside the houseboat (walls x ±8, back z −7, front z 12): the face wall from inside (portholes at (±3.2, 5) with pupils `env.look(dx, dy)`, shutters `env.eyes(open)`, the door between), kitchenette on the left wall
(counter top 2.9, sink at `CABIN30.sink`), bunk back-right (mattress top ≈ 2.0, x 4.4..7.8, z −6.8..−0.8), pendant lantern `env.key`, `env.keyAt(x, y, z, col, k)`. A high camera (y ≈ 6.6, z 8–10) puts the wall's eyes above a seated character's head.
`baitShop30(S)` BAIT & TACKLE (walls x ±7, back z −6, front z 11): LIVE BAIT fridge back-left, sink + mirror at `BAIT30.sink`, lure board, mounted fish, rods, net, counter right.
Props: `heron30(S)` (`.update(t, { turn, nod, squint })`, `.head` — aim close-ups at `head.getWorldPosition()`), `mop30(S)` (base at the origin), `armchair30(S)` (seat top ≈ 1.82), `rug30(S)` (`.userData.roll(k)`, `.userData.rollG` — parent a lying avatar to it), `swan30(S, s)` towel swan,
`plate30`, `pizza30`, `boots30`, `footprint30` (fade `material.opacity`), `splash30(S, n)` → `(t, t0, [x, y, z], k)`, `stink30(S)` (`.userData.update(t, pos, k)`), `tie30(A)`. Episode helpers (episodes/030-lazysusan): `lake`, `gaze`, `burst` (stateless particle burst), `seat`, `mopAt`, `lie(A, x, y, z, ry, pitch)` (ry −90 = head toward +x, 0 = head toward −z), `FLAIL`.
Lessons from 030: a dark pupil on dark glass is invisible — give a character's eyes a light iris/glass; a prop that folds up in front of a face (the gangplank) decides the camera side for every later shot; lamp posts beside the hero prop sit in every wide — keep them outside the action width;
hands scrubbing "the head" cover the face unless the arms go outward (`rUp` +20); a hook that reuses a shot needs that shot timed in seconds, not fractions of `dur`; a 5-line passage can cut one line very short (line 32 came out at 1.0 s — the boundary was moved by hand in timing.json).

## Episode 031 kit — Emberton, the dragon town + Doris the hen + the worm (`engine/sets31.js`)
`hen31(S, { s, name, col })` plump hen (s 1 ≈ 1.75 tall, feet y 0, faces +Z): `.update(t, 'idle'|'stare'|'strut'|'run'|'peck'|'sit', k)`, `.brow(a)` (−1 furious … +1 worried), `.beak(k)`, `.puff(k)`, `.pupil(k)`, `.head` / `.neck` / `.legs` / `.g` for overrides (set them AFTER `update`). `chick31(S, col, s)` cheap crowd hen (`.userData.update(t, ph)`).
`dragon31(S, { s, col, belly, wing, name, collar, horn })` cute blocky dragon (s 1 ≈ 2.7 tall, 4 long): `.update(t, 'idle'|'walk'|'run'|'laugh'|'scared'|'fly'|'peck'|'sit'|'proud', k)`, `.fire(k)` flame jet, `.pupil(k)`, `.jaw(k)`, `.mouth()` world point, `.head .neck .bodyG .wings .tail .legs`. `DRAGON_COLS` = eight [body, belly] palettes. Not tagged for the clip checker — keep them clear of avatars by eye.
`worm31(S, { n, r, col })` giant earthworm made of n spheres: `.place(curve, u, du, wig, t)` lays it along a THREE curve with the head at arc-length fraction u (segments behind it; u past the start sinks straight down, so start paths deep underground), `.mouth(k)` (0.3 closed … 2+ swallowing), `.scared(k)`, `.bulge(i, k)` a lump at segment i, `.head`, `.segs`, `.at(curve, u)`. `path31(pts)` = CatmullRom through points. Episode helpers `upPath` / `outF` (episodes/031-doris) build a path that rises out of the sinkhole.
Sets (all return `{ update(t) }`): `emberSquare31(S, { time: 'day'|'sunrise'|'dusk'|'night', parade, fountain, statue, float, sign, race, show, pop, eggs })` cobbled square: dragon fountain at `EMBER31.hole` (0, −6) (`env.fountain`), BAKERY left (front z −21, x −31..−15), town hall centre back (front z −29), egg-shaped HATCHERY tower at `EMBER31.egg` (25, −27) (31 tall; `eggs: true` = eggs in the straw ring), mayor statue `env.statue` (11.5, −3), parade float `env.float` (17, 6), welcome sign `env.sign` (−8.5, 7), picket fence at (−17, 9) (x −23..−11 — it hides anything behind it from a camera at +z), pie cart (−12.5, −15), laundry line (−40, −9), flame-bowl lamps (±14, −16), (−26, 2), (27, 0), far rows of houses, volcano skyline; `race` = FINISH arch at z 4, `show` = JUDGES table (top 2.65) at (8, 1), `parade` = bunting. Sinkhole: `env.holeG.position` (move it), `env.hole(k)` opens it, `env.lid(k)` closes it with cobbles. `env.keyAt(x, y, z, i, col, k)` face light.
`hatchery31(S, { time: 'day'|'night', chickens })` inside the egg tower (round, r 13, 17 high + dome): three ring shelves (y 2.6 / 6.6 / 10.6, radius 11.6) of nests + eggs round the back 230° (`env.eggs`, `env.shake(t, k)`, `env.hatch(k)` swaps eggs for chickens when built with `chickens: true`), golden pedestal + nest at `HATCH31.ped` (0, −2), top `HATCH31.top` 2.6 (it blocks low cameras looking across the room — shoot over it from y ≥ 5.5), braziers at (±8.4, 1.5) `env.braziers`, skylight spot + shaft down the middle (anything within ~6 of the centre is brightly lit by day), EGG DAY banner `env.banner`, ladder, hay.
`coopYard31(S, { time: 'day'|'sunrise'|'dusk'|'night' })` Maggie's hilltop yard: cottage at (−15, −14), giant red stable (x 1.5..16.5, front z −9.4, sign DRAGON struck out / DORIS) with a tiny nest box in its doorway at (9, −8.2) (top 1.5), white picket fence along z 5.5 with a gate gap at x ±2.2 (gateposts top 3.55), cobbled path toward +z, haystack (17.5, −2), feed sacks, trough, veggie patch, tree, the town + egg tower far below, sun disc at sunrise (the stable hides it from most angles).
Props: `egg31(r, col, spot)`, `nest31(parent, [x, y, z], r)`, `sign31(parent, lines, [w, h], pos, ry, { bg, fg, sizes, strike })` painted board, `flame31(s)` (`.userData.flick(t)`). Sound: `cluck`, `clucks` (engine/sfx.py).
Lessons from 031: stills of a big outdoor set take ~7 s per shot to build — budget 7–8 min for a full Q=0 sheet and run it with nohup; a hook that reuses a shot must run that shot on absolute time (again); a fence or lamp line in the foreground silently hides ground-level action behind it — stage chases on the camera side of it; `lie()` pitch −90 tips an avatar backwards (away from the way it faces), so the catcher stands behind it; a spot light straight down the middle of a pale room blows out anything standing in it at q=1.

## Episode 032 kit — Gale's End, the town where every storm gets a name (`engine/sets32.js`)
`storm32(S, { s, name, col, seed, tag, eyes, drops })` a storm cloud that is a character (s 1 ≈ 10 wide × 5 tall, origin = centre of its flat base, faces +Z; not tagged for the collision checker): `.face({ angry, sad, happy, open, pupil, lx, ly })`
(cloud-puff lids over blank white eyes; pupils optional), `.flash(k)` lightning inside, `.tint(k)` 0 storm-black … 1 fluffy white, `.rain(t, k, h, wind)`, `.cry(t, k)` big tears, `.knock(worldPoint | null, k, r)` a cloud fist on an arm,
`.eye(i)`, `.update(t)`. `tag: 'AGNES'` hangs a wooden name tag. Fog is off on its materials so a far storm stays black against a dusk sky. Lesson: flat lid planes in front of the lobes read as slabs / ears from low angles — lids must be lit puffs hugging the eye.
`letter32(ch, { h, col, edge })` flat unlit sign letter; `shopSign32(parent, text, pos, { h, board, gone: [i…] })` → `{ letters, at(i) }` (hide `letters[i]` and fly a `letter32` from `at(i)`; a darker ghost stays on the board).
`cannon32(S)` brass cannon on a carriage: `.aim(deg)`, `.fuse(k, t)`, `.muzzle()`.
Sets (all return `{ update(t), key(x, y, z, k, i) }`): `galeStreet32(S, { time: 'golden'|'day'|'dusk'|'night', gone: { DONUTS: [0, 1] … }, sunPos })` (`GALE32`: shop x positions, fronts z −12, sign y 8.3, bus stop, beds; `env.signs`, `env.flowers`, `env.dim(f)`);
`weatherHill32(S, { time, sunPos, dark })` (`HILL32.door`, `env.door` hinge group, `TOWER32` {x, z, r, top, pole}, `stair32(u)` → [x, y, z, ryDeg] on the spiral stair, `env.arrow`, `env.gale(k)`);
`weatherOffice32(S, { time: 'day'|'night'|'flash', extra })` (`OFFICE32`: desk top 2.9, ledger, door; `env.open(k)` opens the ledger, `env.door`, `env.sky`); `ledgerPage32(extra, { w, rows, from })` the A–Z page of storm names as a readable plane (`userData.rowH`).
Framing lessons: someone "on" a pole must stand beside it (a pole 0.75 in front of a face hides it from every angle under ~60°); a giant face needs the camera on one eye or far enough back for both — never aimed between them; with ElevenLabs narration write ≈370–380 words.

## Episode 033 kit — Tagalong, the town where the game of tag never ended (`engine/sets33.js`)
`itArrow33(S)` the red "IT" arrow that floats over whoever is it: `.follow(A, t, { k, dy })` (k = scale: 1 in wides, 0.6–0.7 in close-ups or it fills the frame), `.at(x, y, z, t, k)`, `.ry` (extra yaw — set −π/2 for a side-on camera, the arrow is flat), `.light`.
`crowd33(S, n, { seed })` n cheap instanced townsfolk in 6 draw calls (torso, legs, head with a simple face, hair, two arms; random skin / shirt / hair colours): `.update(t, (i, t, info) => ({ x, y, z, ry (radians), arms | armR + armL (degrees forward-up: 0 down, 85 reaching, 150 hands up), spread, lean, bob, nod, turn, s }) | null)`.
`y: -1.9` hides the legs = "sitting on the ground". 250 are cheap. Episode helpers (episodes/033-timeout/common.js): `spots(n, seed, { x0, x1, z0, z1, avoid: [[x, z, r]], lanes: [[ax, az, bx, bz, r]] })` and `mob(S, pts, seed)` → `.update(t, { to: [x, z], arms, hop, fn })`; `runMob` (shots_b.js) moves a mob along +x.
Props: `balloon33(S)` striped hot-air balloon (`.root` = basket floor centre — stand an avatar at root y + 0.12; `.flame(k)`, `.update(t)`), `bus33(S)` town bus facing +x (`.roll(dist)`, open doorway on the +z side at `.doorX` — a rider stands at (door, 0.95, bus z + 2.75)), `pole33(S, len)` the baker's bread pole along +x from the origin (`.loaf`), `tray33(S, n)` (`.donuts`, each with `userData.home`), `donut33(col)`, `pie33(S)`, `pieBox33(S)` FREE PIE cardboard box (3.4 cube; scale 1.3 so an avatar with arms fits inside), `blanket33(S, [x, z], col)` picnic blanket + basket.
Sets (all return `{ update(t), key(x, y, z, k, i, col) }`): `tagStreet33(S, { time: 'day'|'morning'|'golden'|'dusk', sunPos })` (`TAG33`: cottage x −34 with a real doorway x −36..−32 — `env.door.open(k)`, stand in the hall at (−34, 0.25, −13); oak `tree` + branch `perch` points; bakery x −6; hall x 10; post x 26; `fence` x 34..46 at z −5; `statue`; `balloon` mooring point). Road z −5..8, pavement z −12..−5, camera-side hedge z 25: keep cameras at z < 23.
`poolPark33(S, { time: 'day'|'golden'|'dusk', sunPos })` (`POOL33`: basin x ±9, z −16..0, water y −0.45; tower z −19, platform top 12, board top `boardY` 12.36 out to the tip z −8.6; ladder at x −3.1 — a climber hangs at (ladder x − 1.05, y, −19) facing +x; arch (−25, 6)); golden / dusk put the sun behind the tower, so light faces with `env.key`. `env.board`.
`cinema33(S)` (`CINE33.seat(row, i)` → [x, seatTopY, z]; rows 0–6, seats 0–8; camera on the screen side at z 5..16; lens 15–19 to see the whole house). `bath33(S)` (`BATH33.tub`, `BATH33.sitY` root height for someone sitting in the tub, rim y 2.5).
Lessons from 033: instanced crowd members inside ~8 units of a low camera become giant dark blocks — `avoid` a circle round the whole camera move, not just its start; a flat prop (the arrow) vanishes edge-on, give it a yaw toward side cameras; anything set-dressing-sized on the camera side of the action (hedge, tree row) must sit behind the furthest wide camera — decide the camera corridor before dressing; shots are only ≈1.7 s with the no-pause pacing, so time gags in absolute seconds against timing.json (a 1.0 s line cannot hold a 1.8 s action); a shrug or tree-pose needs ≥ 5.5 between neighbours; the clip checker's `bugeyes` face reads as sunglasses — use `gasp` / `stunned`.

## Episode 034 kit — Hollow Gate, the haunted town + the ghost taxi (`engine/sets34.js`)
`taxi34(S, { col })` chunky yellow checker cab built to be shot from outside AND inside (no glass; 13 long × 5.4 wide × 6 tall + lit TAXI roof sign; faces +X, origin on the ground under its centre; not tagged for the clip checker):
`.sit(A, 'driver'|'front'|'rear'|'rearL')` parents an avatar into a seat (seat top 1.5, avatars face +X; pose with `SIT`; driver = car's left = the far side from a camera at +Z), `.clock(text)` green dash clock and `.meter(text)` (both face the seats — read them from a camera at local (−2.6, 5.25, 0.1) looking at (2.75, 3.7, 0.9)),
`.flame(k, t)` meter on fire, `.spin(angle)` wheels, `.hub` (near front hubcap — `S.attach` it to throw it), `.dice`, `.dome` (cabin light near the mirror), `.head` (headlight spot), `.under` (teal ghost under-glow), `.frontSeat` (meshes of the empty front passenger seat: hide them when a camera looks down at the back seat), `.update(t, k)` dice swing + engine shake, `.body` (tilt `.rotation.z` for brake dives / jumps), `.g`.
Camera lessons: head centres are local (0.45, 4.64, −1.25) driver / (−3.15, 4.4, 1.25) rear; front close-ups from x ≈ 7.2–8, |z| ≥ 2.2 on the subject's own side (the mirror + dice hang at z 0); two-shot through the windscreen from (10, 4.6, 0.7) lens 28; the doors hide seated legs from every outside angle; pillars sit at x 2.55 / −0.75 / −3.75 (z ±2.55) — check a sight line against them before shooting through a side window. Episode helpers `cab()` / `drive()` / `CL()` (camera path in cab-local coordinates) / `L()` live in episodes/034-ghosttaxi/common.js.
`hollow34(S, { time: 'night'|'predawn'|'pink'|'sunrise'|'day'|'dusk', spot: 'street'|'pond'|'gate'|null, x0, clock: [h, m], sunPos, hole })` the haunted road (along X, centre z 0, 9.4 wide; sky, clouds, sun and lights are built in a group moved to `x0`, so shots can happen anywhere along it): dead trees, ghost-light lamps (z −5.9), graves, pumpkins, crooked far houses, the crooked clock tower (hands set by `clock`), drifting motes.
`spot` adds a location (`SPOT34`: street 0, pond 150, gate 300): **street** = BAKERY (`STREET34.rolls` = the roll on its window shelf, `env.roll`, `env.bakeLight`), the nephew's porch house (`env.rocker` at `STREET34.rocker`, porch top 0.8, seat top 2.3), COFFINS & SOFAS, the TAXI stand; **pond** = `POND34` monster pond (r 15), dock `POND34.dock`, DO NOT FEED sign, mist;
**gate** = Hollow Gate Cemetery: hedge along z −8 (`env.hole(k)` opens the gap at `GATE34.burst`), locked iron gates + arch at x 300, rows of graves, PLOT 40 headstone + glowing way-home door (`GATE34.plot`, `env.doorK`), bench by the gate (`GATE34.bench`, seat top 1.6, faces −Z). `env.key(x, y, z, k, i, col)` face light, `env.sun`, `env.update(t)`. Sunrise comes from +X (slightly −Z): shoot toward +X for backlit hero shots.
Props: `card34(lines, [w, h], { bg, fg, glow, border })` painted text board (lines = 'TEXT' or ['TEXT', px, colour]), `roll34(s)` cinnamon roll, `cup34()` paper cup, `leafBurst34(S, n)` → `.fire(origin, t0, dir)` + `.update(t)`. Face `skull`. Sounds: `honk`, `engine` (bed), `skid`, `tuba`, `drumroll`.
Lessons from 034: a low golden sun barely lights flat ground, so a real cast shadow has almost no contrast — for a shadow that must tell the story, draw it (a dark transparent shape on the ground along the sun direction) and add a higher warm fill; never line the camera up with the shadow direction (the caster hides it); themed sky helpers (`dayLight`, `clouds`, `skySun`) are built around the world origin — sets far from x 0 must move them (hollow34's sky group); a camera inside a car needs every seat back and pillar checked on paper first.

## Episode 035 kit — Humble, the town where compliments make things grow (`engine/sets35.js`)
`humble35(S, { time: 'day'|'golden'|'dark', heat: 0..1 })` the village green of Humble on a wedding day (`HUM35`): flower arch at `arch` (0, −8) + pink aisle runner to z 12, POLLY + NORM · COULD BE WORSE banner (z −13.5, casts no shadow), gift table, the white chapel at x −24 (front z −18, tower top y 17) with a **detachable spire** `env.spire` (group, origin at its base, rest position `HUM35.spire`), cake table at `HUM35.cake`, duck pond `HUM35.pond` (r 7; `env.ducks`, set `duck.userData.free = true` to animate one yourself), DUCKS (AVERAGE) sign,
Carl's lane at x −46 (WELCOME TO HUMBLE / PLEASE DON'T BE NICE sign at `HUM35.sign`, two cottages, a picket fence between the gardens), thatched half-timbered cottages along z −30, a turning windmill, lamps + string lights (lit in 'dark'), drifting petals, daisies; hedge z 30 + cottages z 44 on the camera side for reverse shots (keep cameras at z < 29).
The **sun is a character**: `env.sun` = `sun35` sitting in the sky behind the town at `HUM35.sun` (golden / dark) or `HUM35.sunDay` (day). The key light comes from it (from −z, x +10), so people who face the sun are front-lit for *reverse* shots (camera at z ≈ −6..−11 looking +z) and rim-lit from the front; `env.key(x, y, z, k, i, col)` adds a face light, `env.sunL` is the directional light. `heat` (static per shot) reddens sky, fog and light; `dark` = night with stars (the sun shrunk to a marble).
`sun35(S)` flat storybook sun (three sprites: glow, turning rays, face disc — always faces the camera, ignores fog, sits in front of the far clouds): `.set(x, y, z)`, `.size(r)`, `.face('calm'|'smile'|'fine'|'blush'|'grin'|'shock'|'hurt'|'sulk')`, `.glowK(k)`, `.update(t, { wob })`. Regular size r 9 at distance ≈ 150; r 60–80 fills the sky.
`studio35(S)` Vince's photo studio (paper backdrop sweep x ±6.5 at z −8.4, two softbox practicals, framed photos, sign; stage people at z −5..1, camera z 9..12, lens 20–24; `S.userData.creep = 0`).
Props: `cake35(S)` three-tier wedding cake (3.6 tall, origin at the base; scale `.g` non-uniformly to make a tower; `.top` = the plastic couple; `.melt(k)` drips), `bouquet35(S)` (`.g`), `camera35(S)` photographer's camera (`.flash(k)`), `pram35(S)` (basket top y 2.2), `duck35()`.
Episode helpers (episodes/035-compliment): `guests` (two crowd blocks beside the aisle), `townBack` (the town behind the hero, for reverse shots), `townFront` (the same crowd seen from behind with a clear lane for the lens), `row` (named front row), `sunAt(E, r)` (the sun's size + drift as it grows), `gripSpire`, `bigCake`, `snow`, `fist` / `shiver` poses.
Lessons from 035: in 9:16 the usable half-width is only ≈ 0.225 × distance at lens 26 (two people side by side need distance ≈ 18–19 at lens 23); a banner or arch between a low sun and the cast puts a hard shadow stripe across their faces — switch its castShadow off; sprites that don't write depth are overdrawn by any cloud, so keep clouds out of the patch of sky where a sprite sun sits (cloud `y`/`z`);
`vince()`-style cast helpers that fix the scale ignore an extra scale argument — set `root.scale` + `A.s` by hand for a giant; an ASR check can't tell "Bea and Norm" from "being Norm" — pick names that don't collide with common words.
