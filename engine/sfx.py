"""Small procedural sound effects mixed under the narration (no music, no samples: every sound is synthesized here).

  python3 engine/sfx.py episodes/NNN-slug            -> out/sfx.wav + out/mix.wav (render.py uses mix.wav when it exists)
  python3 engine/sfx.py episodes/NNN-slug --remux    -> also swaps the audio of an already-rendered out/final.mp4 (no re-render)
  python3 engine/sfx.py --demo                       -> /tmp/sfx_demo.wav with every sound, one after another

Cues live in episodes/NNN-slug/sfx.json, a list of [line, at, name] or [line, at, name, gain_db]:
  line   = script line number (1-based, same as shots/bubbles)
  at     = seconds after that shot starts, or "50%" of the shot's length
  name   = one of SOUNDS below;  gain_db = optional trim (-6 .. +4), 0 = house level
House level: each cue sits ~14 dB under the voice (clearly audible, never competing) and ducks a further 4 dB while
the narrator is speaking. Keep it sparse: about one cue per 1-3 shots, on actions (pops, steps, snaps, whooshes, chimes).
"""
import json, os, sys, subprocess
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

SR = 48000
RNG = np.random.default_rng(7)
t_ = lambda d: np.arange(int(d * SR)) / SR
def env(n, a=0.005, r=0.2, shape=4.0):  # attack (s) then exponential-ish release over the rest
    x = np.ones(n); na = max(1, int(a * SR)); x[:na] = np.linspace(0, 1, na)
    rest = n - na
    if rest > 0: x[na:] = np.exp(-shape * np.linspace(0, 1, rest) * (len(x) / SR) / max(r, 1e-3))
    return x
def bp(x, lo, hi, order=2): return sosfilt(butter(order, [lo, hi], 'bandpass', fs=SR, output='sos'), x)
def lp(x, f, order=2): return sosfilt(butter(order, f, 'lowpass', fs=SR, output='sos'), x)
def hp(x, f, order=2): return sosfilt(butter(order, f, 'highpass', fs=SR, output='sos'), x)
def sweep(f0, f1, d, curve=1.0):
    tt = t_(d); f = f0 + (f1 - f0) * (tt / d) ** curve; return np.sin(2 * np.pi * np.cumsum(f) / SR)
def noise(d): return RNG.standard_normal(int(d * SR))
def cat(*xs, gap=0.0):
    out = []
    for x in xs: out += [x, np.zeros(int(gap * SR))]
    return np.concatenate(out)

def pop():      d = 0.09; return sweep(380, 950, d, 0.6) * env(len(t_(d)), 0.002, 0.05)
def boing():
    d = 0.45; tt = t_(d); f = 180 + 260 * (1 - np.exp(-tt * 18)) + 25 * np.sin(tt * 55) * np.exp(-tt * 6)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(tt), 0.003, 0.25)
def whoosh(d=0.45, up=False):
    n = noise(d); n = bp(n, 300, 3500); e = np.sin(np.linspace(0, np.pi, len(n))) ** 2
    lo = np.linspace(400, 2200, len(n)) if up else np.linspace(2200, 400, len(n))
    return lp(n * e, 2600) * (0.6 + 0.4 * lo / 2200)
def swoosh_up(): return whoosh(0.6, up=True)
def snap():      # string snapping: sharp click + falling twang
    d = 0.5; tt = t_(d); ks = karplus(220, d) ; click = hp(noise(0.012), 2000) * np.linspace(1, 0, int(0.012 * SR))
    out = ks * 0.8; click = lp(click, 6000); out[:len(click)] += click * 1.5; f = sweep(900, 160, 0.18, 0.5) * env(int(0.18 * SR), 0.001, 0.1); out[:len(f)] += f * 0.5; return out
def twang():    return karplus(330, 0.6)
def karplus(f, d):
    n = int(d * SR); p = int(SR / f); buf = RNG.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = 0.996 * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return lp(out, 2600) * env(n, 0.001, d * 0.5, 2.0)
def chime():     # bright magical chime (3 bell partials, staggered)
    d = 1.1; out = np.zeros(int(d * SR))
    for k, (f, st) in enumerate([(1568, 0), (2093, 0.07), (2637, 0.14)]):
        x = (np.sin(2 * np.pi * f * t_(d - st)) + 0.3 * np.sin(2 * np.pi * f * 2.76 * t_(d - st))) * env(int((d - st) * SR), 0.002, 0.35)
        out[int(st * SR):] += x * (1 - 0.15 * k)
    return out
def sparkle():
    d = 0.9; out = np.zeros(int(d * SR))
    for k in range(9):
        st = k * 0.08 + RNG.uniform(0, 0.03); f = RNG.uniform(2400, 4200); dd = 0.25
        x = np.sin(2 * np.pi * f * t_(dd)) * env(int(dd * SR), 0.001, 0.08); i = int(st * SR); out[i:i + len(x)] += x[:len(out) - i] * (1 - k / 12)
    return out
def glow():      # soft rising magic pad
    d = 1.4; tt = t_(d); f = 220 * (1 + tt / d); ph = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3.01 * ph); e = np.sin(np.linspace(0, np.pi, len(tt))) ** 1.5
    sp = sparkle(); sp = np.pad(sp, (0, max(0, len(tt) - len(sp))))[:len(tt)]; return lp(x * e, 1800) + 0.3 * sp
def step():      d = 0.07; return lp(noise(d), 500) * env(int(d * SR), 0.002, 0.03) + 0.6 * np.sin(2 * np.pi * 70 * t_(d)) * env(int(d * SR), 0.002, 0.03)
def steps(n=4, gap=0.32): return cat(*[step() * (0.85 + 0.15 * (i % 2)) for i in range(n)], gap=gap)
def thud():      d = 0.3; return (np.sin(2 * np.pi * np.cumsum(np.linspace(110, 45, int(d * SR))) / SR) + 0.3 * lp(noise(d), 300)) * env(int(d * SR), 0.002, 0.12)
def knock():     return cat(thud()[:int(0.12 * SR)] , thud()[:int(0.12 * SR)], gap=0.12)
def chirp():
    parts = []
    for k in range(3): parts.append(sweep(2600 + 300 * k, 4200, 0.07, 0.7) * env(int(0.07 * SR), 0.003, 0.04))
    return cat(*parts, gap=0.06)
def flap():      d = 0.5; n = bp(noise(d), 200, 1500); m = (np.sin(2 * np.pi * 18 * t_(d)) > 0.3) * 1.0; return lp(n * m, 1500) * env(int(d * SR), 0.01, 0.3)
def drip():      d = 0.18; return sweep(1400, 520, d, 0.4) * env(int(d * SR), 0.001, 0.06)
def buzz():      # phone vibrating twice
    d = 0.32; tt = t_(d); b = np.sign(np.sin(2 * np.pi * 175 * tt)) * 0.6 + np.sin(2 * np.pi * 350 * tt) * 0.4
    one = lp(b, 900) * np.minimum(1, np.minimum(tt / 0.02, (d - tt) / 0.02)); return cat(one, one, gap=0.12)
def tap():       d = 0.03; return bp(noise(d), 1200, 5000) * env(int(d * SR), 0.0005, 0.01)
def typing():    return cat(*[tap() * RNG.uniform(0.6, 1) for _ in range(7)], gap=0.09)
def ding():      d = 0.9; return (np.sin(2 * np.pi * 1320 * t_(d)) + 0.4 * np.sin(2 * np.pi * 3960 * t_(d))) * env(int(d * SR), 0.002, 0.3)
def rustle():    d = 0.5; return bp(noise(d) * (RNG.random(int(d * SR)) > 0.7), 1800, 6500) * np.sin(np.linspace(0, np.pi, int(d * SR)))
def wind():      d = 2.5; n = lp(noise(d), 700); m = 0.6 + 0.4 * np.sin(2 * np.pi * 0.7 * t_(d)); return n * m * np.sin(np.linspace(0, np.pi, int(d * SR)))
def gasp():      d = 0.35; return bp(noise(d), 600, 2400) * np.sin(np.linspace(0, np.pi, int(d * SR))) ** 2
def zip_():      d = 0.7; return bp(noise(d), 1200, 5000) * (0.5 + 0.5 * np.sin(2 * np.pi * np.cumsum(np.linspace(30, 60, int(d * SR))) / SR)) * np.sin(np.linspace(0, np.pi, int(d * SR)))
def tada():      return cat(chime()[:int(0.5 * SR)], sparkle(), gap=0.0)
# ep 005 (rain): ambient rain bed, thunder, coins, pen scribble, door creak
def rain(d=3.0):  # soft hiss + scattered droplet ticks, fades in/out (use as a bed at -6..-9, one cue per shot)
    n = lp(hp(noise(d), 400), 5200) * 0.55; drops = np.zeros(int(d * SR))
    for _ in range(int(d * 38)):
        i = RNG.integers(0, len(drops) - 2000); f = RNG.uniform(1800, 4200); dd = 0.02
        drops[i:i + int(dd * SR)] += np.sin(2 * np.pi * f * t_(dd)) * env(int(dd * SR), 0.0005, 0.008) * RNG.uniform(0.2, 0.7)
    fade = np.minimum(1, np.minimum(t_(d) / 0.4, (d - t_(d)) / 0.6)); return (n + drops) * fade
def thunder():   # distant crack + long low rumble
    d = 3.2; tt = t_(d); r = lp(noise(d), 160, 3) * (np.exp(-tt * 1.1) * (0.7 + 0.3 * np.sin(2 * np.pi * 3.1 * tt) * np.sin(2 * np.pi * 0.9 * tt)))
    crack = bp(noise(0.25), 300, 2400) * env(int(0.25 * SR), 0.002, 0.08); r[:len(crack)] += crack * 0.6; return r * np.minimum(1, tt / 0.03)
def coins():     # bag of coins jingling / pouring
    d = 1.0; out = np.zeros(int(d * SR))
    for k in range(16):
        st = RNG.uniform(0, 0.7); f = RNG.uniform(3200, 6200); dd = 0.12
        x = (np.sin(2 * np.pi * f * t_(dd)) + 0.5 * np.sin(2 * np.pi * f * 1.51 * t_(dd))) * env(int(dd * SR), 0.0005, 0.04); i = int(st * SR); out[i:i + len(x)] += x[:len(out) - i]
    return out
def scribble():  d = 0.8; return bp(noise(d), 1500, 6000) * (0.5 + 0.5 * np.sin(2 * np.pi * np.cumsum(5 + 4 * np.sin(2 * np.pi * 1.3 * t_(d))) / SR)) * np.sin(np.linspace(0, np.pi, int(d * SR)))
def rewind():    # tape-rewind swish for the cut from the hook back to the start
    d = 0.55; tt = t_(d); w = whoosh(d, up=True)[::-1]; warble = np.sin(2 * np.pi * np.cumsum(900 - 700 * tt / d + 80 * np.sin(2 * np.pi * 14 * tt)) / SR) * 0.25
    return (w + warble) * np.sin(np.linspace(0, np.pi, len(tt)))
def impact():    # scroll-stopping hit for frame 0 of the hook (owner 2026-11-21): sub boom + cinematic crack + bright air
    d = 1.1; tt = t_(d); boom = np.sin(2 * np.pi * np.cumsum(np.linspace(95, 32, len(tt))) / SR) * env(len(tt), 0.001, 0.45)
    crack = hp(noise(d), 2500) * env(len(tt), 0.0005, 0.05); body = lp(noise(d), 900) * env(len(tt), 0.001, 0.18)
    return boom + 0.55 * crack + 0.5 * body
def creak():     d = 0.7; tt = t_(d); f = 140 + 60 * np.sin(2 * np.pi * 1.4 * tt); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (np.sin(2 * np.pi * 31 * tt) > 0); return bp(x, 300, 2200) * np.sin(np.linspace(0, np.pi, len(tt)))

# ---- richer palette (owner 2026-11-25: "richer sound effects like creaking roofs or thuds would boost immersion") ----
def heartbeat(n=3, gap=0.62):   # lub-dub thumps for tension (use as a bed at -6..-3 under scary beats)
    beat = lambda f: np.sin(2 * np.pi * np.cumsum(np.linspace(f, f * 0.6, int(0.12 * SR))) / SR) * env(int(0.12 * SR), 0.003, 0.05)
    one = cat(beat(62), beat(52) * 0.7, gap=0.08); return cat(*[one] * n, gap=gap)
def door():      return cat(creak()[:int(0.55 * SR)] * 0.8, thud()[:int(0.18 * SR)], gap=0.02)   # creaky door swinging + latch thump
def roofcreak(): d = 1.6; tt = t_(d); f = 70 + 25 * np.sin(2 * np.pi * 0.6 * tt); x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (np.sin(2 * np.pi * 17 * tt) > -0.2); return bp(x, 150, 1400) * np.sin(np.linspace(0, np.pi, len(tt))) ** 1.5   # slow, low timber groan
def woodsteps(n=4, gap=0.34):   # footsteps on boards: thump + board knock
    st = lambda: lp(noise(0.09), 900) * env(int(0.09 * SR), 0.002, 0.04) + 0.7 * np.sin(2 * np.pi * 95 * t_(0.09)) * env(int(0.09 * SR), 0.002, 0.04)
    return cat(*[st() * (0.8 + 0.2 * (i % 2)) for i in range(n)], gap=gap)
def roomtone(d=3.0):   # quiet indoor air/hum bed (use at -8..-12, one cue per indoor shot) so interiors aren't dead silent
    n = lp(noise(d), 400) * 0.6 + 0.25 * np.sin(2 * np.pi * 60 * t_(d)) + 0.1 * np.sin(2 * np.pi * 120 * t_(d)); return n * np.sin(np.linspace(0, np.pi, int(d * SR))) ** 0.3
def crowd(d=2.5):      # distant crowd murmur (bandpassed babble)
    x = sum(bp(noise(d), 300 + 120 * k, 900 + 200 * k) * (0.5 + 0.5 * np.sin(2 * np.pi * (2 + k * 0.7) * t_(d) + k)) for k in range(5)); return x * np.sin(np.linspace(0, np.pi, int(d * SR)))
def rumble(d=2.0):     # deep rumble for something huge moving / earth shaking
    return lp(noise(d), 120) * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * t_(d))) * np.sin(np.linspace(0, np.pi, int(d * SR)))
def splash():  d = 0.6; return bp(noise(d), 400, 5000) * env(int(d * SR), 0.004, 0.22) + 0.4 * sweep(500, 140, d, 0.5) * env(int(d * SR), 0.002, 0.1)
def glass():   return cat(*[np.sin(2 * np.pi * f * t_(0.25)) * env(int(0.25 * SR), 0.001, 0.08) for f in (2900, 3600, 4400)], gap=0.04)   # glassy clink/tinkle
def bigwhoosh(): return whoosh(0.9) + 0.6 * lp(noise(0.9), 250) * np.sin(np.linspace(0, np.pi, int(0.9 * SR)))

# ---- railway + clock palette (episode 021) ----
def whistle(d=1.3):    # steam train whistle: three slightly detuned reedy tones + breath, quick swell, falling tail
    tt = t_(d); bend = 1 - 0.035 * np.clip((tt - d * 0.6) / (d * 0.4), 0, 1)
    x = sum(a * np.sign(np.sin(2 * np.pi * np.cumsum(f * bend) / SR)) for f, a in ((392, 1.0), (494, 0.8), (587, 0.6)))
    x = bp(x, 300, 2600) + 0.5 * bp(noise(d), 1500, 6000); e = np.minimum(1, tt / 0.08) * np.minimum(1, (d - tt) / 0.35); return x * e
def chuff(n=5, gap=0.3):   # steam loco pulling away: breathy chuffs that speed up
    one = lambda k: bp(noise(0.22), 200, 2400) * env(int(0.22 * SR), 0.01, 0.09) + 0.5 * np.sin(2 * np.pi * 60 * t_(0.22)) * env(int(0.22 * SR), 0.004, 0.06)
    out = np.zeros(0)
    for k in range(n): out = np.concatenate([out, one(k) * (0.75 + 0.25 * (k % 2)), np.zeros(int(max(0.05, gap * (0.9 ** k)) * SR))])
    return out
def hiss(d=1.0):       return bp(noise(d), 2500, 9000) * np.minimum(1, t_(d) / 0.05) * np.exp(-2.2 * t_(d) / d)   # steam release / brakes
def ticktock(n=4, gap=0.5):   # big station clock: alternating woody tick and lower tock
    tk = lambda f: (bp(noise(0.03), f, f * 3) * env(int(0.03 * SR), 0.0005, 0.012) + 0.5 * np.sin(2 * np.pi * f * 0.5 * t_(0.03)) * env(int(0.03 * SR), 0.001, 0.01))
    return cat(*[tk(1500 if i % 2 == 0 else 1100) for i in range(n)], gap=gap - 0.03)
def clunk():           return cat(tap() * 0.8, thud()[:int(0.16 * SR)], gap=0.0)   # a heavy clock hand / latch dropping into place

def breath(d=1.7):      # something huge breathing out in the dark: low airy swell with a chesty rumble under it (episode 022)
    n = int(d * SR); e = np.sin(np.linspace(0, np.pi, n)) ** 1.6; return (lp(noise(d), 420) + 0.5 * bp(noise(d), 900, 2200) * 0.4 + 0.5 * np.sin(2 * np.pi * 46 * t_(d)) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t_(d)))) * e
def clang():            # a shovel hitting something much harder than a shovel: struck-metal partials + a noisy attack
    d = 1.0; tt = t_(d); x = sum(a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * k) for f, k, a in ((523, 5, 1.0), (1310, 7, 0.7), (2120, 9, 0.5), (3350, 13, 0.35))); return x + 0.8 * bp(noise(d), 2000, 7000) * np.exp(-tt * 40)
def quack(f0=560, d=0.17):   # one duck quack: nasal sawtooth falling in pitch through two formants (episode 025)
    n = int(d * SR); f = np.linspace(f0, f0 * 0.68, n); saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return (bp(saw, 800, 1500) + 0.7 * bp(saw, 1900, 3200) + 0.15 * bp(noise(d), 1500, 4000)) * env(n, 0.012, 0.09, 3.0)
def cluck(): return cat(quack(760, 0.06), quack(990, 0.11), gap=0.03)   # one hen cluck: two short rising nasal notes (episode 031)
def clucks(n=4, gap=0.07): return cat(*[cat(quack(RNG.uniform(700, 820), 0.06), quack(RNG.uniform(900, 1040), 0.1), gap=0.03) for i in range(n)], gap=gap)
def quacks(n=3, gap=0.1): return cat(*[quack(RNG.uniform(500, 640)) * (1.0 - 0.12 * i) for i in range(n)], gap=gap)   # "quack-quack-quack"
def flock(d=2.4, n=22):       # a whole room of ducks: quacks at random times and pitches (bed, -4..-8)
    out = np.zeros(int(d * SR))
    for _ in range(n):
        q = quack(RNG.uniform(430, 700), RNG.uniform(0.12, 0.2)) * RNG.uniform(0.35, 0.9); i = RNG.integers(0, len(out) - len(q)); out[i:i + len(q)] += q
    return out * np.minimum(1, np.minimum(t_(d) / 0.15, (d - t_(d)) / 0.3))
# Episode 082 (the giant toad): a throaty croak and a two-note "rib-bit"
def croak(d=0.3, f0=105):
    n = int(d * SR); tt = t_(d)[:n]; f = np.linspace(f0 * 1.1, f0 * 0.85, n); saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    x = bp(saw, 300, 900) + 0.6 * bp(saw, 1100, 2200) + 0.5 * lp(saw, 220); return x * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 36 * tt))) * env(n, 0.015, d * 0.5, 3.0)
def ribbit(): return cat(croak(0.13, 150) * 0.8, croak(0.32, 105), gap=0.04)
# Episode 034 (the ghost taxi): car + marching-band sounds
def honk(d=0.42):      # old cab horn: two reedy notes at once
    tt = t_(d); x = sum(np.sign(np.sin(2 * np.pi * f * tt)) * 0.5 + np.sin(2 * np.pi * f * tt) * 0.5 for f in (370, 466)); return lp(x, 2200) * 0.5 * np.minimum(1, np.minimum(tt / 0.015, (d - tt) / 0.05))
def engine(d=2.6):     # idling / driving engine bed (use at -6..-10)
    tt = t_(d); f = 62 + 6 * np.sin(2 * np.pi * 0.7 * tt); ph = 2 * np.pi * np.cumsum(f) / SR; x = (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sign(np.sin(ph))) * (0.75 + 0.25 * np.sin(2 * np.pi * 15 * tt))
    return (lp(x, 500) + 0.15 * lp(noise(d), 300)) * 0.6 * np.sin(np.linspace(0, np.pi, len(tt))) ** 0.3
def skid(d=0.7):       # tyres screeching to a stop
    tt = t_(d); x = bp(noise(d), 1500, 3400, 3) * (0.7 + 0.3 * np.sin(2 * np.pi * 34 * tt)) + 0.35 * sweep(2300, 1500, d, 0.6) * (0.5 + 0.5 * np.sin(2 * np.pi * 41 * tt)); return x * 0.7 * np.minimum(1, tt / 0.03) * np.exp(-tt / d * 2.2)
def tuba():            # oom-pah: two fat low notes
    def n(f, d): tt = t_(d); return (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(4 * np.pi * f * tt) + 0.25 * np.sin(6 * np.pi * f * tt)) * env(len(tt), 0.03, d * 0.7, 2.5)
    return cat(n(87, 0.3), n(65, 0.36), gap=0.06) * 0.8
def drumroll(n=6):     # marching snare: rat-a-tat-tat
    return cat(*[bp(noise(0.07), 900, 6000) * env(int(0.07 * SR), 0.001, 0.03) * (1.0 if i % 3 == 0 else 0.6) for i in range(n)], gap=0.075)
# Episode 041 (the talking terrier): one small-dog bark — a rough sawtooth "arf" falling in pitch through two formants, with a breathy onset
def bark(f0=470, d=0.15):
    n = int(d * SR); f = np.concatenate([np.linspace(f0 * 0.8, f0, n // 5), np.linspace(f0, f0 * 0.62, n - n // 5)]); saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return (bp(saw, 500, 1100) + 0.8 * bp(saw, 1300, 2400) + 0.35 * bp(noise(d), 900, 3500)) * env(n, 0.008, 0.08, 3.0) * 1.1
def inflate(d=0.6):    # a balloon blowing up out of nothing: breathy rush rising in pitch + a rubbery squeak at the end (episode 043)
    n = int(d * SR); tt = t_(d); f = 500 + 2600 * (tt / d) ** 1.5; x = bp(noise(d), 300, 4200) * (0.4 + 0.6 * np.sin(2 * np.pi * np.cumsum(f / 90) / SR) ** 2) * np.sin(np.linspace(0, np.pi, n)) ** 0.7
    return 0.8 * x + 0.35 * sweep(700, 1500, d, 2.0) * np.linspace(0, 1, n) ** 3 * env(n, 0.3, 0.3)
def squeak(d=0.22):    # rubber on rubber / on a ceiling
    return sweep(900, 1500, d, 0.5) * (0.6 + 0.4 * np.sin(2 * np.pi * 60 * t_(d))) * np.sin(np.linspace(0, np.pi, int(d * SR))) * 0.7
def bigpop():          # a big balloon bursting: crack + low thump + rubber slap
    d = 0.3; n = int(d * SR); return 1.3 * noise(d) * env(n, 0.001, 0.03) + 0.9 * sweep(220, 60, d, 0.5) * env(n, 0.002, 0.1) + 0.5 * bp(noise(d), 1500, 6000) * env(n, 0.02, 0.06)
def raspberry(d=2.4):  # a very large balloon letting its air out: a long, flapping, falling raspberry (episode 043)
    n = int(d * SR); tt = t_(d); f = 120 - 55 * (tt / d) + 8 * np.sin(2 * np.pi * 3.1 * tt); saw = 2 * ((np.cumsum(f) / SR) % 1) - 1; flut = (np.sin(2 * np.pi * np.cumsum(26 - 8 * tt / d) / SR) > -0.2) * 1.0
    x = (lp(saw, 900) + 0.5 * bp(noise(d), 300, 2500)) * flut; return lp(x, 2400) * np.minimum(1, tt / 0.06) * np.minimum(1, (d - tt) / 0.5) * 0.9
def tick():            # quiz countdown tick: a dry woodblock click with a short pitched body (one per second; owner 2026-12-07 quiz format)
    d = 0.09; tt = t_(d); out = (np.sin(2 * np.pi * 1250 * tt) * 0.8 + 0.5 * np.sin(2 * np.pi * 2500 * tt)) * env(len(tt), 0.001, 0.03)
    c = hp(noise(0.006), 3000) * 0.6; out[:len(c)] += c; return out
def powerup():         # quiz payoff sting ("___ UNLOCKED"): a fast rising sweep into a bright chime
    up = sweep(320, 1500, 0.28, 1.6) * env(int(0.28 * SR), 0.01, 0.25, 1.5) * 0.7; ch = chime(); out = np.zeros(int(0.22 * SR) + len(ch)); out[:len(up)] += up; out[int(0.22 * SR):] += ch; return out
def crow():            # a rooster: cock-a-doodle-doo in four nasal notes (episode 045)
    return cat(quack(760, 0.12), quack(940, 0.1), quack(1080, 0.3), quack(900, 0.5), gap=0.04)
def munch(n=3, gap=0.11):   # something large chewing cloth: soft crunchy bites (episode 045)
    return cat(*[lp(bp(noise(0.09), 300, 2600) * env(int(0.09 * SR), 0.004, 0.05), 3000) * (1.0 - 0.1 * i) + 0.5 * thud()[:int(0.09 * SR)] for i in range(n)], gap=gap)
# Episode 054 (the Viking quiz): goats, a war horn, a very large wolf
def bleat(d=0.5, f0=430):   # a goat: nasal sawtooth with a fast wobble ("meh-eh-eh")
    n = int(d * SR); tt = t_(d); f = f0 * (1 + 0.035 * np.sin(2 * np.pi * 11 * tt)) * np.linspace(1.04, 0.92, n); saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return (bp(saw, 700, 1400) + 0.8 * bp(saw, 1700, 3000)) * (0.7 + 0.3 * np.sin(2 * np.pi * 11 * tt)) * env(n, 0.03, 0.12, 2.0)
def bleats(n=4, gap=0.08): return cat(*[bleat(RNG.uniform(0.3, 0.5), RNG.uniform(360, 520)) * RNG.uniform(0.6, 1.0) for i in range(n)], gap=gap)
def warhorn(d=1.5):         # a deep brass blast that swells
    tt = t_(d); f = 98 * (1 + 0.01 * np.sin(2 * np.pi * 5 * tt)); ph = 2 * np.pi * np.cumsum(np.full(len(tt), 1.0) * f) / SR; x = np.sin(ph) + 0.6 * np.sign(np.sin(ph)) + 0.4 * np.sin(2 * ph) + 0.3 * np.sin(3 * ph)
    return lp(x, 900) * 0.6 * np.minimum(1, tt / 0.12) * np.minimum(1, (d - tt) / 0.3)
def growl(d=1.3):           # a huge animal growling: low rumble chopped at ~28 Hz
    tt = t_(d); x = lp(noise(d), 260) + 0.6 * np.sin(2 * np.pi * 58 * tt) + 0.3 * bp(noise(d), 500, 1200); return x * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 28 * tt))) * np.sin(np.linspace(0, np.pi, len(tt))) ** 0.7
def yelp(d=0.32):           # the same animal, surprised
    return (sweep(1100, 520, d, 0.5) + 0.5 * sweep(2200, 1040, d, 0.5)) * env(int(d * SR), 0.01, 0.12)
def whimper(d=0.9):         # ... and running away
    return cat(yelp(0.22) * 0.8, yelp(0.2) * 0.65, yelp(0.26) * 0.5, gap=0.08)
# Episode 063 (the pigeon king): pigeons, gulls, geese
def coo(d=0.55, f0=330):      # one pigeon coo: a soft, throaty, rolling "prrr-oo" that dips in pitch
    n = int(d * SR); tt = t_(d); f = f0 * (1 - 0.16 * tt / d) + 14 * np.sin(2 * np.pi * 5 * tt); x = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return lp(x * (0.55 + 0.45 * np.sin(2 * np.pi * 23 * tt)), 1200) * np.sin(np.linspace(0, np.pi, n)) ** 0.8 * 0.7
def coos(d=2.4, n=14):        # a square full of pigeons cooing (bed, -5..-9)
    out = np.zeros(int(d * SR))
    for _ in range(n):
        q = coo(RNG.uniform(0.35, 0.6), RNG.uniform(270, 400)) * RNG.uniform(0.35, 0.9); i = RNG.integers(0, len(out) - len(q)); out[i:i + len(q)] += q
    return out * np.minimum(1, np.minimum(t_(d) / 0.15, (d - t_(d)) / 0.3))
def gull(n=3):                # a seagull's cry: nasal "kyow" notes falling in pitch, each a little shorter
    def one(d, f0): m = int(d * SR); f = np.linspace(f0 * 1.25, f0 * 0.8, m); saw = 2 * ((np.cumsum(f) / SR) % 1) - 1; return (bp(saw, 1400, 2600) + 0.5 * bp(saw, 2800, 4200)) * env(m, 0.02, d * 0.5, 2.5)
    return cat(*[one(0.26 - 0.03 * i, RNG.uniform(1050, 1250)) * (1 - 0.15 * i) for i in range(n)], gap=0.07)
def gulls(d=2.6, n=9):        # a pier full of gulls (bed, -6..-10)
    out = np.zeros(int(d * SR))
    for _ in range(n):
        q = gull(int(RNG.integers(1, 4))) * RNG.uniform(0.25, 0.7); q = q[:len(out) - 1]; i = RNG.integers(0, len(out) - len(q)); out[i:i + len(q)] += q
    return out * np.minimum(1, np.minimum(t_(d) / 0.2, (d - t_(d)) / 0.4))
def goose(d=0.34, f0=300):    # one goose honk: a rude two-part nasal "ha-RONK"
    def one(dd, f): m = int(dd * SR); ff = np.linspace(f, f * 1.18, m); saw = 2 * ((np.cumsum(ff) / SR) % 1) - 1; return (bp(saw, 700, 1300) + 0.8 * bp(saw, 1700, 2600) + 0.1 * bp(noise(dd), 1200, 3000)) * env(m, 0.01, dd * 0.45, 2.5)
    return cat(one(d * 0.4, f0 * 0.8) * 0.7, one(d, f0), gap=0.02)
def geese(d=2.6, n=12):       # a V of geese arriving (bed, -4..-8)
    out = np.zeros(int(d * SR))
    for _ in range(n):
        q = goose(RNG.uniform(0.26, 0.4), RNG.uniform(260, 350)) * RNG.uniform(0.3, 0.85); i = RNG.integers(0, len(out) - len(q)); out[i:i + len(q)] += q
    return out * np.minimum(1, np.minimum(t_(d) / 0.2, (d - t_(d)) / 0.4))
def flaps(d=1.4):             # a whole flock taking off: dense overlapping wing beats
    out = np.zeros(int(d * SR))
    for _ in range(9):
        q = flap() * RNG.uniform(0.4, 0.9); q = q[:len(out) - 1]; i = RNG.integers(0, len(out) - len(q)); out[i:i + len(q)] += q
    return out * np.minimum(1, np.minimum(t_(d) / 0.08, (d - t_(d)) / 0.4))
def hic(f0=520):             # a hiccup: a sharp voiced "hic" that jumps up in pitch and is cut off (episode 067)
    d = 0.16; n = int(d * SR); f = np.concatenate([np.linspace(f0 * 0.7, f0 * 1.55, n // 3), np.linspace(f0 * 1.55, f0 * 1.75, n - n // 3)]); saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    x = (bp(saw, 600, 1300) + 0.7 * bp(saw, 1700, 3000) + 0.25 * bp(noise(d), 1500, 5000)) * env(n, 0.004, 0.07, 3.0); x[int(n * 0.8):] *= np.linspace(1, 0, n - int(n * 0.8)) ** 2
    return np.concatenate([0.35 * bp(noise(0.05), 800, 3000) * np.linspace(0, 1, int(0.05 * SR)), x]) * 1.2
def hicpop(): return np.concatenate([hic(), np.zeros(int(0.03 * SR)), pop() * 1.1, 0.5 * sparkle()[:int(0.35 * SR)]])   # hiccup + the teleport pop + a little fizz of bubbles
def bighic(): return np.concatenate([hic(210), np.zeros(int(0.03 * SR)), pop() * 1.1, 0.5 * sparkle()[:int(0.35 * SR)]])   # the lion's
def fizz(d=1.1):             # a soda can opening: tsk + a long fading fizz
    n = int(d * SR); x = bp(noise(d), 3500, 11000) * np.exp(-3.2 * t_(d) / d) * (0.7 + 0.3 * RNG.random(n)); x[:int(0.03 * SR)] += 1.5 * bp(noise(0.03), 1500, 6000) * np.linspace(1, 0, int(0.03 * SR)); return x * 0.9
def glug(n=3):               # drinking fast
    return cat(*[sweep(260 + 40 * i, 150, 0.11, 0.6) * env(int(0.11 * SR), 0.004, 0.06) for i in range(n)], gap=0.07)
def moo(d=1.1):              # a cow: a low nasal note that rises and falls
    n = int(d * SR); tt = t_(d); f = 150 + 45 * np.sin(np.pi * tt / d) ** 2 + 4 * np.sin(2 * np.pi * 5 * tt); saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return (bp(saw, 250, 700) + 0.5 * bp(saw, 900, 1700)) * np.sin(np.linspace(0, np.pi, n)) ** 0.6 * 1.1
def jingle(n=4):             # a small bell on a baby: bright metallic tinkles
    def one(f): dd = 0.22; return (np.sin(2 * np.pi * f * t_(dd)) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t_(dd)) + 0.3 * np.sin(2 * np.pi * f * 5.4 * t_(dd))) * env(int(dd * SR), 0.001, 0.07)
    return cat(*[one(RNG.uniform(2300, 2900)) * RNG.uniform(0.6, 1) for _ in range(n)], gap=-0.0) if False else np.concatenate([np.pad(one(RNG.uniform(2300, 2900)) * RNG.uniform(0.6, 1), (0, int(0.02 * SR))) for _ in range(n)])
def bikebell(): return np.concatenate([(np.sin(2 * np.pi * 2100 * t_(0.3)) + 0.5 * np.sin(2 * np.pi * 3150 * t_(0.3))) * env(int(0.3 * SR), 0.001, 0.12), np.zeros(int(0.02 * SR)), (np.sin(2 * np.pi * 2100 * t_(0.5)) + 0.5 * np.sin(2 * np.pi * 3150 * t_(0.5))) * env(int(0.5 * SR), 0.001, 0.2)])   # ding-ding
def cheer(d=1.8):            # a small crowd cheering: bright babble that swells
    return (bp(noise(d), 500, 2600) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t_(d) + np.cumsum(RNG.standard_normal(int(d * SR))) * 0.01)) + 0.4 * bp(noise(d), 2600, 6000)) * np.sin(np.linspace(0, np.pi, int(d * SR))) ** 0.8
# Episode 071 (the goldfish who kept a boy): under the sea
def undersea(d=3.0):         # underwater bed: a deep muffled wash with a slow swell (use at -7..-10, one cue per underwater shot)
    n = lp(noise(d), 220, 4) * 1.6 + lp(noise(d), 90, 2) * 1.2; m = 0.7 + 0.3 * np.sin(2 * np.pi * 0.45 * t_(d)); return n * m * np.sin(np.linspace(0, np.pi, int(d * SR))) ** 0.35
def bubbles(n=9):            # a little stream of bubbles: rising blips, irregular
    out = np.zeros(int(1.3 * SR)); pos = 0.0
    for i in range(n):
        f0 = 380 + 520 * RNG.random(); dd = 0.05 + 0.04 * RNG.random(); b = sweep(f0, f0 * 1.9, dd, 0.7) * env(int(dd * SR), 0.004, 0.035) * (0.5 + 0.5 * RNG.random()); k = int(pos * SR); out[k:k + len(b)] += b[:len(out) - k]; pos += 0.06 + 0.1 * RNG.random()
        if pos > 1.2: break
    return out
def meow(d=0.6):             # a person doing a cat: nasal, rises then falls
    n = int(d * SR); tt = t_(d); f = 420 + 330 * np.sin(np.pi * (tt / d) ** 0.7) + 6 * np.sin(2 * np.pi * 6 * tt); saw = 2 * ((np.cumsum(f) / SR) % 1) - 1; x = bp(saw, 600, 2600) + 0.4 * bp(saw, 2400, 3600); return x * np.sin(np.linspace(0, np.pi, n)) ** 0.6
def peawhistle(d=0.34):    # a lifeguard's pea whistle: a bright trilled tone + breath (episode 080)
    tt = t_(d); f = 2850 + 140 * np.sin(2 * np.pi * 42 * tt); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.7 + 0.3 * np.sin(2 * np.pi * 42 * tt)) + 0.2 * bp(noise(d), 2200, 6500); return 0.7 * x * np.sin(np.linspace(0, np.pi, len(tt))) ** 0.35
SOUNDS = {'croak': croak, 'ribbit': ribbit, 'peawhistle': peawhistle, 'undersea': undersea, 'bubbles': bubbles, 'meow': meow, 'hic': hic, 'hicpop': hicpop, 'bighic': bighic, 'fizz': fizz, 'glug': glug, 'moo': moo, 'jingle': jingle, 'bikebell': bikebell, 'cheer': cheer, 'coo': coo, 'coos': coos, 'gull': gull, 'gulls': gulls, 'goose': goose, 'geese': geese, 'flaps': flaps, 'bleat': bleat, 'bleats': bleats, 'warhorn': warhorn, 'growl': growl, 'yelp': yelp, 'whimper': whimper, 'crow': crow, 'munch': munch, 'inflate': inflate, 'squeak': squeak, 'bigpop': bigpop, 'raspberry': raspberry, 'bark': bark, 'pop': pop, 'boing': boing, 'whoosh': whoosh, 'swoosh_up': swoosh_up, 'snap': snap, 'twang': twang, 'chime': chime, 'sparkle': sparkle,
          'glow': glow, 'step': step, 'steps': steps, 'thud': thud, 'knock': knock, 'chirp': chirp, 'flap': flap, 'drip': drip, 'buzz': buzz,
          'tap': tap, 'typing': typing, 'ding': ding, 'rustle': rustle, 'wind': wind, 'gasp': gasp, 'zip': zip_, 'tada': tada,
          'rain': rain, 'thunder': thunder, 'coins': coins, 'scribble': scribble, 'creak': creak, 'rewind': rewind, 'impact': impact,
          'heartbeat': heartbeat, 'door': door, 'roofcreak': roofcreak, 'woodsteps': woodsteps, 'roomtone': roomtone, 'crowd': crowd, 'rumble': rumble,
          'splash': splash, 'glass': glass, 'bigwhoosh': bigwhoosh,
          'whistle': whistle, 'chuff': chuff, 'hiss': hiss, 'ticktock': ticktock, 'clunk': clunk, 'breath': breath, 'clang': clang, 'quack': quack, 'quacks': quacks, 'flock': flock, 'cluck': cluck, 'clucks': clucks,
          'honk': honk, 'engine': engine, 'skid': skid, 'tuba': tuba, 'drumroll': drumroll, 'tick': tick, 'powerup': powerup}

# Owner feedback (2026-11-17): effects must stay subtle background sounds that never cover the narrator.
HOUSE_DB = -11.0      # owner 2026-11-25: +3 dB; owner 2026-11-27: +3 dB more ("increase the sound effects volume a bit more") — still under the voice — cue loudness relative to the narration's speech RMS (between lines: clearly audible)
# Owner: effects play exactly on the action and overlap the narration like normal SFX — never moved into pauses —
# but they must not drown the voice. So under speech they are only gently ducked, thinned in the speech band, and capped.
DUCK_DB = -4.0        # gentle reduction while the narrator is talking (starts 80 ms before each word)
CEIL_DB = -9.0        # while talking, effects never get closer than this to the voice's moment-to-moment level (owner 2026-11-27: was -11)
def active_rms(x):
    a = np.abs(x); m = a > a.max() * 0.08; return float(np.sqrt(np.mean(x[m] ** 2))) if m.any() else 1e-6
def db(v): return 10 ** (v / 20)

def build(ep):
    out = os.path.join(ep, 'out'); timing = json.load(open(os.path.join(out, 'timing.json')))
    voice, sr = sf.read(os.path.join(out, 'narration.wav')); assert sr == SR, sr
    if voice.ndim > 1: voice = voice.mean(1)
    total = len(voice) + int(2.0 * SR)
    starts = [0.0] + [t['start'] for t in timing[1:]]; ends = starts[1:] + [total / SR]
    cues = json.load(open(os.path.join(ep, 'sfx.json'))) if os.path.exists(os.path.join(ep, 'sfx.json')) else []
    bus = np.zeros(total)
    vrms = active_rms(voice)
    # where is the narrator speaking? (50 ms envelope, 80 ms look-ahead so ducks begin before the word, 200 ms hold after)
    v = np.concatenate([voice, np.zeros(total - len(voice))]); w = int(0.05 * SR)
    envv = np.sqrt(np.convolve(v ** 2, np.ones(w) / w, 'same')); speech = envv > vrms * 0.2
    la, hold = int(0.08 * SR), int(0.2 * SR)
    sp = np.convolve(speech.astype(float), np.ones(la + hold), 'full')[hold:hold + total] > 0
    for c in cues:
        line, at, name = c[0], c[1], c[2]; g = c[3] if len(c) > 3 else 0.0
        if name not in SOUNDS: print('unknown sfx', name); continue
        s, e = starts[line - 1], ends[line - 1]
        off = (e - s) * float(at[:-1]) / 100 if isinstance(at, str) and at.endswith('%') else float(at)
        x = SOUNDS[name](); x = x / (np.abs(x).max() + 1e-9); x *= vrms * db(HOUSE_DB + g) / active_rms(x)
        lim = db(-3) if name == 'impact' else db(-8)   # the frame-0 hook hit may punch harder than ordinary cues (it lands before the first word)
        if name == 'impact': x *= db(9)
        x = np.clip(x, -lim, lim); i = int((s + off) * SR)   # exactly on the action
        if i >= total: continue
        bus[i:i + len(x)] += x[:total - i]
    # space: short synthetic room reverb (owner 2026-11-25 immersion) — 20% wet, 0.4 s decay
    ir_n = int(0.4 * SR); ir = RNG.standard_normal(ir_n) * np.exp(-np.linspace(0, 7, ir_n)); ir = lp(ir, 5000); ir /= np.sqrt(np.sum(ir ** 2))
    from scipy.signal import fftconvolve
    if bus.any(): wet = fftconvolve(bus, ir)[:total]; bus = bus + 0.2 * wet * active_rms(bus) / (active_rms(wet) + 1e-9)
    # under speech: duck, carve the speech band (1-4 kHz) out of the effects, and cap them under the voice's level
    sm = int(0.06 * SR); talking = np.convolve(sp.astype(float), np.ones(sm) / sm, 'same')
    bus = bus - 0.35 * bp(bus, 1000, 4000) * talking
    bus *= 1 + (db(DUCK_DB) - 1) * talking
    envs = np.sqrt(np.convolve(bus ** 2, np.ones(w) / w, 'same')) + 1e-9
    ceil = np.where(sp, np.minimum(1.0, (envv + vrms * 0.05) * db(CEIL_DB) / envs), 1.0)
    g = np.convolve(ceil, np.ones(sm) / sm, 'same'); bus *= np.minimum(1.0, g)
    mix = v + bus; pk = np.abs(mix).max()
    if pk > db(-1): mix *= db(-1) / pk
    sf.write(os.path.join(out, 'sfx.wav'), bus.astype(np.float32), SR); sf.write(os.path.join(out, 'mix.wav'), mix.astype(np.float32), SR)
    print(f'sfx: {len(cues)} cues -> out/mix.wav ({total / SR:.1f}s)')

def remux(ep):
    out = os.path.join(ep, 'out')
    for name in ('final.mp4', 'episode.mp4'):
        f = os.path.join(out, name)
        if not os.path.exists(f): continue
        tmp = f[:-4] + '_tmp.mp4'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-i', os.path.join(out, 'mix.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                        '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', tmp], check=True)
        os.replace(tmp, f); print('remuxed', f)

if __name__ == '__main__':
    if sys.argv[1] == '--demo':
        sf.write('/tmp/sfx_demo.wav', np.concatenate([np.concatenate([SOUNDS[k]() / (np.abs(SOUNDS[k]()).max() + 1e-9) * 0.5, np.zeros(SR // 2)]) for k in SOUNDS]).astype(np.float32), SR)
        print('demo ->/tmp/sfx_demo.wav', list(SOUNDS))
    else:
        build(sys.argv[1])
        if '--remux' in sys.argv: remux(sys.argv[1])
