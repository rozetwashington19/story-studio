"""Import ElevenLabs "Robloxian narrator" reference clips as the local narrator's mood prompts (owner 2026-12-01).
The local clone (engine/voice.py, ZipVoice) copies the timbre, pace and energy of its reference clip, so feeding it clean
ElevenLabs takes of the owner's voice in each mood makes the local voice sound as close to ElevenLabs as it can.

  python3 tools/import_voice_refs.py normal.mp3 tense.mp3 excited.mp3 slow.mp3 soft.mp3 whisper.mp3

Each file's mood is taken from its name (normal/neutral, tense, excited, slow/sad, soft, whisper). Writes
engine/voice/narrator_ref_<mood>.wav (24 kHz mono, trimmed, loudness-matched) + .txt (the exact line below).
'normal' replaces engine/voice/narrator_ref.wav/.txt; the previous base clip is kept as narrator_ref_orig.wav/.txt."""
import sys, os, re, shutil, subprocess
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); V = os.path.join(ROOT, "engine/voice")
# exact transcripts of the clips generated in ElevenLabs (flow "O2d8Mp5K4Rk2AUUTlj0w"); direction tags are not spoken
LINES = {
    "normal": "So that's how it started. A normal Tuesday, a normal school bus, and a weird little rule that nobody in town ever talked about. I didn't think it mattered. I was wrong.",
    "tense": "Something was moving behind the shed. I held my breath, counted to three, and slowly turned around. The footsteps stopped. Right behind me.",
    "excited": "And it worked! The whole crowd went wild, my little brother was screaming, and the giant chicken did a backflip right over the scoreboard!",
    "slow": "I found the old photo in his jacket pocket. He had kept it all those years. I sat on the porch for a long time, just looking at it.",
    "soft": "She smiled and handed me the tiny glowing stone. Keep it, she said. It'll remind you that you were never really alone.",
    "whisper": "Don't move. Don't make a sound. If it hears us, we're done. Just stay right here and wait until the light goes out.",
}
ALIAS = {"neutral": "normal", "sad": "slow"}
def mood_of(path):
    n = os.path.basename(path).lower()
    for k in list(LINES) + list(ALIAS):
        if re.search(rf"\b{k}", n) or k in n: return ALIAS.get(k, k)
    sys.exit(f"can't tell the mood of {path}: put normal/tense/excited/slow/soft/whisper in the file name")
for f in sys.argv[1:]:
    m = mood_of(f); dst = os.path.join(V, "narrator_ref.wav" if m == "normal" else f"narrator_ref_{m}.wav")
    if m == "normal" and not os.path.exists(os.path.join(V, "narrator_ref_orig.wav")):
        shutil.copy(os.path.join(V, "narrator_ref.wav"), os.path.join(V, "narrator_ref_orig.wav"))
        shutil.copy(os.path.join(V, "narrator_ref.txt"), os.path.join(V, "narrator_ref_orig.txt"))
    # 24 kHz mono, silence trimmed at both ends, loudness normalised so every mood clip sits at the same level
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f, "-af",
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-20:TP=-2",
                    "-ar", "24000", "-ac", "1", dst], check=True)
    open(dst[:-4] + ".txt", "w").write(LINES[m] + "\n"); print(f"{m:8s} -> {os.path.relpath(dst, ROOT)}")
