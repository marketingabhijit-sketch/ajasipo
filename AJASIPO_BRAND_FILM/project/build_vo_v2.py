import asyncio
import json
import os
import subprocess
from pathlib import Path
import edge_tts

FFMPEG = os.path.join(os.environ["LOCALAPPDATA"], "Programs", "ffmpeg", "bin", "ffmpeg.exe")
FFPROBE = os.path.join(os.environ["LOCALAPPDATA"], "Programs", "ffmpeg", "bin", "ffprobe.exe")
BASE = Path(r"c:\Users\chetr.DESKTOP-5MOLGG6\Downloads\karyo\AJASIPO_BRAND_FILM")
OUT = BASE / "assets" / "audio"
SUB = BASE / "subtitles"

def probe_dur(p: Path) -> float:
    return float(
        subprocess.run(
            [FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(p)],
            capture_output=True, text=True, check=True
        ).stdout.strip()
    )

def fmt_srt(s: float) -> str:
    ms = int(round(s * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    sec, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{sec:02d},{ms:03d}"

async def main():
    raw = OUT / "07_proof_v2_raw.mp3"
    wav = OUT / "07_proof_v2.wav"
    text = "जैसे कार्यो — प्रोजेक्ट, वेंडर, पेमेंट और लॉजिस्टिक्स सपोर्ट, एक साफ़ सिस्टम में।"

    await edge_tts.Communicate(text, voice="hi-IN-MadhurNeural", rate="+10%", pitch="+0Hz").save(str(raw))
    subprocess.run([
        FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", str(raw),
        "-af", "silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.08,areverse,aresample=48000",
        "-ar", "48000", "-ac", "1", str(wav)
    ], check=True)
    raw.unlink(missing_ok=True)
    dur = probe_dur(wav)
    start_s = 39.85
    print(f"07_proof_v2: start={start_s:.2f}s dur={dur:.3f}s end={start_s+dur:.3f}s | gap to 08 (46.20s): {46.20-(start_s+dur):+.2f}s")

    meta = json.loads((OUT / "vo_timings.json").read_text(encoding="utf-8"))
    for item in meta:
        if item["id"] == "07_proof":
            item["start"] = start_s
            item["duration"] = round(dur, 3)
            item["end"] = round(start_s + dur, 3)
            item["text"] = text
            item["file"] = str(wav.resolve())

    (OUT / "vo_timings_v2.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")

    # Verify zero overlaps
    for i in range(len(meta) - 1):
        g = meta[i + 1]["start"] - meta[i]["end"]
        print(f"  gap {meta[i]['id']} -> {meta[i+1]['id']}: {g:+.2f}s")
        assert g > 0.25, f"Overlap between {meta[i]['id']} and {meta[i+1]['id']}: {g:.2f}s"
    print("ALL v2 VO gaps verified clean — ZERO OVERLAP!")

    # Build v2 60.000s narration WAV
    inputs, fparts, labels = [], [], []
    for idx, item in enumerate(meta):
        inputs += ["-i", item["file"]]
        d_ms = int(round(item["start"] * 1000))
        lbl = f"a{idx}"
        fparts.append(f"[{idx}:a]aresample=48000,highpass=f=85,acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120,adelay={d_ms}|{d_ms},aformat=channel_layouts=stereo[{lbl}]")
        labels.append(f"[{lbl}]")
    fc = ";".join(fparts) + f";{''.join(labels)}amix=inputs={len(meta)}:normalize=0:dropout_transition=0,apad=whole_dur=60.0,atrim=0:60.0,loudnorm=I=-16:TP=-1.5:LRA=9[out]"
    vo_v2 = OUT / "ajasipo_hindi_vo_60s_v2.wav"
    subprocess.run([FFMPEG, "-y", "-hide_banner", "-loglevel", "error", *inputs, "-filter_complex", fc, "-map", "[out]", "-ar", "48000", "-ac", "2", str(vo_v2)], check=True)

    # Sidechain-ducked v2 master mix
    sc = BASE / "assets" / "music" / "ajasipo_score_60s.wav"
    mix_v2 = OUT / "ajasipo_master_mix_60s_v2.wav"
    proj_mp3 = BASE / "project" / "assets" / "audio" / "ajasipo_master_mix_60s_v2.mp3"
    subprocess.run([
        FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", str(sc), "-i", str(vo_v2),
        "-filter_complex", "[1:a]asplit=2[vo_sc][vo_mix];[0:a]volume=0.82[mus_pre];[mus_pre][vo_sc]sidechaincompress=threshold=0.025:ratio=4.5:attack=35:release=320:knee=4[mus_duck];[mus_duck][vo_mix]amix=inputs=2:normalize=0:dropout_transition=0,apad=whole_dur=60.0,atrim=0:60.0,loudnorm=I=-14:TP=-1.0:LRA=8[out]",
        "-map", "[out]", "-ar", "48000", "-ac", "2", str(mix_v2)
    ], check=True)
    subprocess.run([FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", str(mix_v2), "-c:a", "libmp3lame", "-b:a", "192k", str(proj_mp3)], check=True)
    print(f"Saved v2 master mix: {mix_v2} ({probe_dur(mix_v2):.3f}s)")

    # Write verified v2 SRT (keep v1 SRT untouched!)
    display_map = {
        "01_hook": "आपका बिज़नेस बढ़ गया… पर आपके सिस्टम?",
        "02_chaos": "ऑर्डर चैट पर। हिसाब अलग फाइलों में। हर फैसले पर वही कॉल — सर, अप्रूव हुआ?",
        "03_weight": "बढ़ता बिज़नेस, और पुराने तरीकों का बोझ।",
        "04_turn": "पर हर समस्या का हल, एक और सॉफ्टवेयर नहीं होता।",
        "05_approach": "AJASIPO में, हम पहले बिज़नेस समझते हैं।",
        "06_process": "प्रोसेस सुधारते हैं। फिर बनाते हैं — बिल्कुल आपके काम के हिसाब से।",
        "07_proof": "जैसे KARYO — प्रोजेक्ट, वेंडर, पेमेंट और लॉजिस्टिक्स सपोर्ट, एक साफ़ सिस्टम में।",
        "08_proof_note": "बस एक उदाहरण।",
        "09_payoff": "ताकि आप सिस्टम नहीं… बिज़नेस बढ़ाएँ।",
        "10_brand": "AJASIPO — We Build What Your Business Needs.",
    }
    blocks = []
    for i, item in enumerate(meta, 1):
        blocks.append(f"{i}\n{fmt_srt(item['start'])} --> {fmt_srt(item['end'] + 0.18)}\n{display_map.get(item['id'], item['text'])}\n")
    srt_v2 = SUB / "AJASIPO_Hindi_Subtitles_v2.srt"
    srt_v2.write_text("\n".join(blocks), encoding="utf-8")
    print(f"Saved v2 SRT: {srt_v2}")

if __name__ == "__main__":
    asyncio.run(main())
