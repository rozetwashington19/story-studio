"""Daily voice training (owner 2026-12-01: "keep training [the local voice] each day till it sounds perfect").

The local narrator (ZipVoice) copies the voice in its reference clip, so "training" = finding the reference clips that make it
sound most like the owner's ElevenLabs voice. Run after each ElevenLabs-narrated episode (the evening run):

  python3 tools/voice_train.py episodes/NNN-slug

1. Every ElevenLabs passage take of that episode (out/el/gNNN.mp3, 5-14 s) becomes a candidate reference for its mood and is kept
   in engine/voice/bank/ (grows every day, capped per mood).
2. For each mood, the current reference and the candidates each voice the same test lines with ZipVoice; a speaker-similarity
   model (WeSpeaker ResNet34) scores how close each result is to real ElevenLabs takes held out from that test (cosine similarity).
3. A candidate replaces engine/voice/narrator_ref[_<mood>].wav only if it scores higher than the current one (+0.01 margin).
   Scores are appended to engine/voice/TRAINING.md so progress is visible day by day.
Costs no ElevenLabs credits (it only reuses takes the episode already paid for). ~5-10 min on CPU."""
import sys, os, json, glob, shutil, subprocess, datetime, numpy as np, soundfile as sf, librosa, sherpa_onnx
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = os.path.join(ROOT, "engine/voice"); BANK = os.path.join(V, "bank")
EP = os.path.abspath(sys.argv[1]); EL = os.path.join(EP, "out/el")
ZV = os.path.expanduser(os.environ.get("ZIPVOICE_DIR", "~/models/sherpa-onnx-zipvoice-distill-zh-en-emilia")) + "/"
SPK = os.path.expanduser("~/models/wespeaker_en_voxceleb_resnet34.onnx")
if not os.path.exists(SPK):
    subprocess.run(["curl", "-sSL", "-o", SPK, "https://github.com/k2-fsa/sherpa-onnx/releases/download/speaker-recongition-models/wespeaker_en_voxceleb_resnet34.onnx"], check=True)
MOODS = ["normal", "tense", "excited", "slow", "soft", "whisper"]; CAP = 8
TEST = {"normal": "So that was the deal. One rule, one town, and one very bad idea.",
        "tense": "The door creaked open by itself. Something was waiting in the dark.",
        "excited": "And then the whole thing took off, straight over the rooftops!",
        "slow": "I didn't say anything for a long time. I just held his hand.",
        "soft": "It's okay, she said. You can come home now.",
        "whisper": "Shh. Stay down. It's right outside the window."}
TEST2 = "Nobody in town believed me. Not my mom, not my teacher, not even my dog."
ref_path = lambda m: os.path.join(V, "narrator_ref.wav" if m == "normal" else f"narrator_ref_{m}.wav")

tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(zipvoice=sherpa_onnx.OfflineTtsZipvoiceModelConfig(
    tokens=ZV + "tokens.txt", encoder=ZV + "text_encoder.onnx", decoder=ZV + "fm_decoder.onnx", vocoder=ZV + "vocos_24khz.onnx",
    data_dir=ZV + "espeak-ng-data", lexicon=ZV + "pinyin.raw", guidance_scale=float(os.environ.get("VOICE_GUIDANCE", "3.0"))), num_threads=2)))
ext = sherpa_onnx.SpeakerEmbeddingExtractor(sherpa_onnx.SpeakerEmbeddingExtractorConfig(model=SPK, num_threads=2))
def emb(y, sr=16000):
    s = ext.create_stream(); s.accept_waveform(sr, y.astype(np.float32)); s.input_finished(); e = np.array(ext.compute(s)); return e / np.linalg.norm(e)
def clean(y, sr): yt, _ = librosa.effects.trim(y, top_db=40); return yt
def synth(ref_wav, ref_txt, text):
    r = librosa.load(ref_wav, sr=24000)[0].tolist(); a = tts.generate(text, open(ref_txt).read().strip(), r, 24000, speed=1.0, num_steps=8)
    return librosa.resample(np.array(a.samples, dtype=np.float32), orig_sr=24000, target_sr=16000)

# 1. bank this episode's takes
want = json.load(open(os.path.join(EL, "passages.json"))); added = []
for w in want:
    f = os.path.join(EL, w["file"])
    if not os.path.exists(f): continue
    y, sr = librosa.load(f, sr=24000); y = clean(y, sr); d = len(y) / sr
    if not 5 <= d <= 14: continue
    text = __import__("re").sub(r"\s*\[[^\]]*\]\s*", " ", w["text"]).replace('"', "").strip()   # drop every [delivery tag]
    m = w["mood"]; os.makedirs(os.path.join(BANK, m), exist_ok=True); dst = os.path.join(BANK, m, f"{os.path.basename(EP)}_{w['file'][:-4]}")
    sf.write("/tmp/_vt.wav", y, 24000)   # bank as small mp3s (keeps the repo light); references themselves stay wav
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/_vt.wav", "-b:a", "96k", dst + ".mp3"], check=True)
    open(dst + ".txt", "w").write(text + "\n"); added.append((m, dst))
print(f"banked {len(added)} takes from {os.path.basename(EP)}")

# 2-3. per mood: score current reference vs candidates against held-out real ElevenLabs takes of that mood
log = [f"\n## {datetime.date.today()} — {os.path.basename(EP)} ({len(added)} new takes)"]
for m in MOODS:
    bank = sorted(glob.glob(os.path.join(BANK, m, "*.mp3")), key=os.path.getmtime)
    if len(bank) > CAP:
        for old in bank[:-CAP]: os.remove(old); os.remove(old[:-4] + ".txt")
        bank = bank[-CAP:]
    new = [d + ".mp3" for mm, d in added if mm == m and os.path.exists(d + ".mp3")]   # a take the cap just pruned (more new takes than CAP) is no candidate
    if not new: continue
    pool = [b for b in bank] + [ref_path(m)]
    def target(exclude):   # mean speaker embedding of real ElevenLabs audio, leaving out the clip being tested as a reference
        es = [emb(librosa.load(b, sr=16000)[0]) for b in pool if b != exclude]; e = np.mean(es, 0); return e / np.linalg.norm(e)
    def score(ref):   # average over two test lines so one lucky take doesn't swap the reference
        t = target(ref); return float(np.mean([emb(synth(ref, ref[:-4] + ".txt", line)) @ t for line in (TEST[m], TEST2)]))
    cur = score(ref_path(m)); best, bs = None, cur
    for c in new:
        s = score(c); print(f"  {m:8s} candidate {os.path.basename(c)}: {s:.3f} (current {cur:.3f})", flush=True)
        if s > bs + 0.01: best, bs = c, s
    if best:
        sf.write(ref_path(m), librosa.load(best, sr=24000)[0], 24000); shutil.copy(best[:-4] + ".txt", ref_path(m)[:-4] + ".txt")
        log.append(f"- {m}: {cur:.3f} → **{bs:.3f}** (new reference {os.path.basename(best)})")
    else: log.append(f"- {m}: {cur:.3f} (kept; best candidate didn't beat it)")
tp = os.path.join(V, "TRAINING.md")
if not os.path.exists(tp): open(tp, "w").write("# Local voice training log\nSimilarity of the local voice to the owner's ElevenLabs voice (1.0 = identical speaker), per mood. Higher is better.\n")
open(tp, "a").write("\n".join(log) + "\n"); print("\n".join(log))
