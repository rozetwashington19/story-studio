"""Render an episode with three.js in headless Chrome.
  python3 engine/render.py episodes/NNN-slug stills [line numbers...]   -> out/preview.jpg (2 frames per shot, 8 per row)
  python3 engine/render.py episodes/NNN-slug clips [lines...]         -> collision report (must be 0 before rendering)
  python3 engine/render.py episodes/NNN-slug frame 12 0.5            -> out/frame_12.png (full-res check of one shot)
  python3 engine/render.py episodes/NNN-slug thumb                    -> out/thumbnail.jpg (custom thumbnail from thumb.json, see engine/thumbnail.py)
  python3 engine/render.py episodes/NNN-slug video                      -> out/episode.mp4 (+ upload master out/final.mp4), 60 fps over WORKERS browsers; resumable (out/parts/)
Narration + small sound effects (episodes/NNN/sfx.json, engine/sfx.py); no music (user preference)."""
import sys, os, time, subprocess, base64, io, glob
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from captions import Episode
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EPDIR = os.path.abspath(sys.argv[1]); EPID = os.path.basename(EPDIR); MODE = sys.argv[2]; OUT = os.path.join(EPDIR, "out")
# 60 fps (owner 2026-12-01: smooth motion like the reference channels; was 30). Frames are spread over WORKERS headless browsers
# (default: one per CPU core) - software GL uses only one core per browser, so 2 workers render 60 fps in about the time 1 took for 30.
FPS = int(os.environ.get("FPS", "60")); PORT = 8765
WORKERS = max(1, min(4, int(os.environ.get("WORKERS", str(os.cpu_count() or 1)))))
WORKER = os.environ.get("RS_WORKER")   # "k/N" when this process is one of the video workers
E = Episode(EPDIR)
json_faces = sorted(os.path.basename(p)[:-4] for p in glob.glob(os.path.join(ROOT, "engine/faces/*.png")))
open(os.path.join(ROOT, "engine/faces/index.json"), "w").write(__import__("json").dumps(json_faces))
srv = None if WORKER else subprocess.Popen(["python3", "-m", "http.server", str(PORT)], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
PD = os.path.join(OUT, "parts"); CH = 300
def chunks(): return list(range(0, int(E.total * FPS), CH))
def part_path(c0): return os.path.join(PD, f"part_{c0:05d}.mp4")
if MODE == "video" and not WORKER:
    # parent: mix audio, launch the workers (each renders every N-th chunk), then join parts + audio
    try:
        os.makedirs(PD, exist_ok=True)
        stamp = os.path.join(PD, "fps.txt")
        if os.path.exists(stamp) and open(stamp).read().strip() != str(FPS): [os.remove(f) for f in glob.glob(os.path.join(PD, "part_*"))]
        open(stamp, "w").write(str(FPS))
        if os.path.exists(os.path.join(EPDIR, "sfx.json")): subprocess.run(["python3", os.path.join(ROOT, "engine/sfx.py"), EPDIR], check=True)
        AUDIO = os.path.join(OUT, "mix.wav") if os.path.exists(os.path.join(EPDIR, "sfx.json")) else os.path.join(OUT, "narration.wav")
        print(f"rendering {int(E.total * FPS)} frames at {FPS} fps with {WORKERS} workers", flush=True)
        ws = [subprocess.Popen([sys.executable, os.path.abspath(__file__), EPDIR, "video"], env={**os.environ, "RS_WORKER": f"{k}/{WORKERS}"}) for k in range(WORKERS)]
        codes = [w.wait() for w in ws]
        missing = [c for c in chunks() if not os.path.exists(part_path(c))]
        if missing or any(codes): sys.exit(f"render incomplete (worker exit codes {codes}, missing chunks {missing}) - run the same command again to resume")
        mp4 = os.path.join(OUT, "episode.mp4"); lst = os.path.join(PD, "list.txt")
        open(lst, "w").write("".join(f"file '{part_path(c)}'\n" for c in chunks()))
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-i", AUDIO, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
                        "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", mp4], check=True)
        # upload master: high bitrate so YouTube's re-encode keeps the textures (owner 2026-12-01; was crf 25 / 6 Mbit veryfast)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", mp4, "-c:v", "libx264", "-preset", "medium", "-crf", "21", "-maxrate", "10M", "-bufsize", "20M",
                        "-profile:v", "high", "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", os.path.join(OUT, "final.mp4")], check=True)
        print("done ->", os.path.join(OUT, "final.mp4"))
    finally:
        srv.terminate()
    sys.exit(0)
def chrome():
    for p in ["/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"]:
        if os.path.exists(p): return p
    return None
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=chrome(), args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        pg = b.new_page(viewport={"width": 1080, "height": 1920})
        pg.on("console", lambda m: print("console:", m.text) if "GPU stall" not in m.text and "404" not in m.text else None)
        pg.on("pageerror", lambda e: print("PAGEERROR:", e))
        # RQ='&relief=2&creep=0' etc. (env) passes extra renderer options
        URL = f"http://localhost:{PORT}/engine/main.html?ep={EPID}&q={os.environ.get('Q', '0' if MODE == 'clips' else '1')}{'&blink=0' if MODE == 'thumb' else ''}{os.environ.get('RQ', '')}"
        pg.goto(URL); pg.wait_for_function("window.ready===true", timeout=120000)
        n = pg.evaluate("window.NSHOTS")
        if n != len(E.timing): print(f"WARNING: {n} shots but {len(E.timing)} script lines")
        grab = lambda i, lt, d: Image.open(io.BytesIO(base64.b64decode(pg.evaluate(f"renderShot({i},{lt},{d})").split(",")[1])))
        if MODE == "clips":   # collision check: 7 sample times per shot -> out/clips.txt
            ids = [int(x) for x in sys.argv[3:]] or list(range(1, len(E.timing) + 1)); report = []
            for k in ids:
                s, e = E.spans[k - 1]; found = {}
                for f in (0.0, 0.15, 0.3, 0.5, 0.7, 0.85, 0.99):
                    for h in pg.evaluate(f"clipsAt({k-1},{(e-s)*f},{e-s})"): found.setdefault(h, f)
                for h, f in found.items(): report.append(f"line {k:3d} @{f:.0%}: {h}")
            open(os.path.join(OUT, "clips.txt"), "w").write("\n".join(report) + "\n")
            print("\n".join(report)); print(f"CLIPS: {len(report)} problems in {len(set(l[:8] for l in report))} shots -> out/clips.txt")
        elif MODE == "frame":   # full-resolution single frame: frame <line> <fraction 0-1>
            k = int(sys.argv[3]); f = float(sys.argv[4]) if len(sys.argv) > 4 else 0.5; s, e = E.spans[k - 1]; t = s + (e - s) * f
            E.overlay(grab(k - 1, t - s, e - s), t, k - 1).save(os.path.join(OUT, f"frame_{k}.png")); print("frame ->", os.path.join(OUT, f"frame_{k}.png"))
        elif MODE == "thumb":   # custom thumbnail from thumb.json: clean frame (no captions/bubbles) -> out/thumb_raw.png -> out/thumbnail.jpg
            import json as _j; from thumbnail import compose
            cfg = _j.load(open(os.path.join(EPDIR, "thumb.json"))); k = int(cfg["line"]); s, e = E.spans[k - 1]
            grab(k - 1, (e - s) * float(cfg.get("at", 0.5)), e - s).save(os.path.join(OUT, "thumb_raw.png"))
            print("thumbnail ->", compose(os.path.join(OUT, "thumb_raw.png"), cfg, os.path.join(OUT, "thumbnail.jpg")))
        elif MODE == "stills":
            ids = [int(x) for x in sys.argv[3:]] or list(range(1, len(E.timing) + 1)); ims = []
            for k in ids:
                s, e = E.spans[k - 1]
                for f in (0.15, 0.85):
                    t = s + (e - s) * f; ims.append(E.overlay(grab(k - 1, t - s, e - s), t, k - 1).resize((216, 384)))
            cols = 8; sheet = Image.new("RGB", (216 * cols, 384 * ((len(ims) + cols - 1) // cols)))
            for j, im in enumerate(ims): sheet.paste(im, ((j % cols) * 216, (j // cols) * 384))
            sheet.save(os.path.join(OUT, "preview.jpg")); print("preview ->", os.path.join(OUT, "preview.jpg"), "shots:", ids)
        else:
            # video worker k/N: renders chunks k, k+N, ... ; finished chunks are kept in out/parts/ and skipped on a re-run (resumable)
            k, n = map(int, WORKER.split("/")); N = int(E.total * FPS); t0 = time.time(); mine = chunks()[k::n]
            for c0 in mine:
                pf = part_path(c0)
                if os.path.exists(pf): print(f"[w{k}] skip frames {c0}-{min(N, c0 + CH)} (done)", flush=True); continue
                ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1080x1920", "-r", str(FPS), "-i", "-",
                                       "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-pix_fmt", "yuv420p", pf + ".tmp.mp4"], stdin=subprocess.PIPE)
                for f in range(c0, min(N, c0 + CH)):
                    t = f / FPS; i, lt, d = E.shot_at(t)
                    ff.stdin.write(E.overlay(grab(i, lt, d), t, i).convert("RGB").tobytes())
                    if f % 150 == 0: print(f"[w{k}] frame {f}/{N} {time.time()-t0:.0f}s", flush=True)
                ff.stdin.close(); ff.wait(); os.replace(pf + ".tmp.mp4", pf)
                # 2026-12-07 (episode 043): both browsers crashed ("Target crashed") after ~7 chunks of a texture-heavy episode - reload the page after every chunk so GL memory starts fresh
                pg.goto(URL); pg.wait_for_function("window.ready===true", timeout=120000)
        b.close()
finally:
    if srv: srv.terminate()
