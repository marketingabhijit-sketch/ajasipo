import asyncio
import json
import os
import subprocess
from pathlib import Path
import edge_tts

FFMPEG = os.path.join(os.environ["LOCALAPPDATA"], "Programs", "ffmpeg", "bin", "ffmpeg.exe")
FFPROBE = os.path.join(os.environ["LOCALAPPDATA"], "Programs", "ffmpeg", "bin", "ffprobe.exe")

BASE = Path(r"c:\Users\chetr.DESKTOP-5MOLGG6\Downloads\karyo\AJASIPO_BRAND_FILM")
OUT_DIR = BASE / "assets" / "audio"
OUT_DIR.mkdir(parents=True, exist_ok=True)

VOICE = "hi-IN-MadhurNeural"

# Tight, punchy, cinematic Hindi lines — trimmed cleanly with FFmpeg silenceremove
# and spaced with generous breathing room inside each Act window (zero overlap!).
LINES = [
    ("01_hook", 0.55, "+6%", "+0Hz", "आपका बिज़नेस बढ़ गया… पर आपके सिस्टम?"),
    ("02_chaos", 5.80, "+10%", "-1Hz", "ऑर्डर चैट पर। हिसाब अलग फाइलों में। हर फैसले पर वही कॉल — सर, अप्रूव हुआ?"),
    ("03_weight", 13.70, "+4%", "-2Hz", "बढ़ता बिज़नेस, और पुराने तरीकों का बोझ।"),
    ("04_turn", 18.60, "+4%", "-1Hz", "पर हर समस्या का हल, एक और सॉफ्टवेयर नहीं होता।"),
    ("05_approach", 25.40, "+7%", "+0Hz", "अजासिपो में, हम पहले बिज़नेस समझते हैं।"),
    ("06_process", 30.20, "+8%", "+0Hz", "प्रोसेस सुधारते हैं। फिर बनाते हैं — बिल्कुल आपके काम के हिसाब से।"),
    ("07_proof", 40.00, "+7%", "+0Hz", "जैसे कार्यो — प्रोजेक्ट, डिलीवरी और पेमेंट एक साफ़ सिस्टम में।"),
    ("08_proof_note", 46.20, "+6%", "+0Hz", "बस एक उदाहरण।"),
    ("09_payoff", 49.90, "+4%", "+0Hz", "ताकि आप सिस्टम नहीं… बिज़नेस बढ़ाएँ।"),
    ("10_brand", 54.45, "+0%", "-1Hz", "अजासिपो। वी बिल्ड, व्हाट योर बिज़नेस नीड्स।"),
]

def probe_duration(path: Path) -> float:
    res = subprocess.run(
        [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(path)],
        capture_output=True, text=True, check=True
    )
    return float(res.stdout.strip())

async def synth_all():
    meta = []
    for name, start_s, rate, pitch, text in LINES:
        raw_mp3 = OUT_DIR / f"{name}_raw.mp3"
        clean_wav = OUT_DIR / f"{name}.wav"
        communicate = edge_tts.Communicate(text, voice=VOICE, rate=rate, pitch=pitch)
        await communicate.save(str(raw_mp3))
        # Trim leading/trailing TTS dead air cleanly so timing is razor accurate
        subprocess.run([
            FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", str(raw_mp3),
            "-af", "silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.08,areverse,aresample=48000",
            "-ar", "48000", "-ac", "1", str(clean_wav)
        ], check=True)
        raw_mp3.unlink(missing_ok=True)
        dur = probe_duration(clean_wav)
        end_s = start_s + dur
        meta.append({"id": name, "start": start_s, "duration": round(dur, 3), "end": round(end_s, 3), "text": text, "file": str(clean_wav)})
        print(f"{name:15s} start={start_s:5.2f}s dur={dur:5.2f}s end={end_s:5.2f}s | {text}")

    # Enforce strict non-overlap check
    ok = True
    for i in range(len(meta) - 1):
        gap = meta[i+1]["start"] - meta[i]["end"]
        print(f"  gap {meta[i]['id']} -> {meta[i+1]['id']}: {gap:+.2f}s")
        if gap < 0.25:
            print(f"  [WARN] Tight gap: {gap:.2f}s")
            ok = False
    if meta[-1]["end"] > 59.0:
        print(f"  [WARN] Last line ends late: {meta[-1]['end']:.2f}s")
        ok = False
    if ok:
        print("  ALL VOICEOVER GAPS CLEAN — ZERO OVERLAP!")

    (OUT_DIR / "vo_timings.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")

    # Build single clean 60.000s narration WAV (48kHz stereo, gentle voice polish)
    inputs = []
    filter_parts = []
    mix_labels = []
    for idx, item in enumerate(meta):
        inputs += ["-i", item["file"]]
        delay_ms = int(round(item["start"] * 1000))
        lbl = f"a{idx}"
        filter_parts.append(
            f"[{idx}:a]aresample=48000,highpass=f=85,acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120,adelay={delay_ms}|{delay_ms},aformat=channel_layouts=stereo[{lbl}]"
        )
        mix_labels.append(f"[{lbl}]")

    n = len(meta)
    filter_complex = (
        ";".join(filter_parts)
        + f";{''.join(mix_labels)}amix=inputs={n}:normalize=0:dropout_transition=0,"
        + "apad=whole_dur=60.0,atrim=0:60.0,loudnorm=I=-16:TP=-1.5:LRA=9[out]"
    )
    out_wav = OUT_DIR / "ajasipo_hindi_vo_60s.wav"
    out_mp3 = OUT_DIR / "ajasipo_hindi_vo_60s.mp3"
    cmd = [FFMPEG, "-y", "-hide_banner", "-loglevel", "error", *inputs, "-filter_complex", filter_complex, "-map", "[out]", "-ar", "48000", "-ac", "2", str(out_wav)]
    subprocess.run(cmd, check=True)
    subprocess.run([FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", str(out_wav), "-c:a", "libmp3lame", "-b:a", "192k", str(out_mp3)], check=True)
    print(f"\nSaved narration track: {out_wav} ({probe_duration(out_wav):.3f}s)")

if __name__ == "__main__":
    asyncio.run(synth_all())
