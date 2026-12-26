"""
Compose an original, copyright-free 60.000s cinematic brand-film musical score & subtle SFX bed
for AJASIPO using pure numpy synthesis (48kHz stereo WAV).

Emotional arc:
  0.0-5.5s   Morning pulse + 2 crisp tactile phone-vibe pings
  5.5-17.5s  Subtle ticking clock + low warm cello-like tension drone + muted harmonic pulse
  17.5-25.0s Sudden quiet drop -> single resonant felt-piano realization chord
  25.0-39.5s Confident modern studio arpeggio (Dmaj9 -> Bm9 -> Gmaj9 -> A6/9) + warm pluck bass + soft rim pulse
  39.5-49.5s Elevated clean rhythmic momentum for KARYO proof (subtle glass UI chimes at 39.6s & 44.6s)
  49.5-54.2s Golden emotional lift (Gmaj9 -> Aadd9 -> Dmaj9)
  54.2-60.0s Signature AJASIPO sonic logo (D-A-F#-E airy chime + warm sub fifth) fading cleanly to zero
"""
import os
import subprocess
from pathlib import Path
import numpy as np

SR = 48000
DUR = 60.0
N = int(SR * DUR)
t = np.arange(N, dtype=np.float64) / SR

OUT_DIR = Path(r"c:\Users\chetr.DESKTOP-5MOLGG6\Downloads\karyo\AJASIPO_BRAND_FILM\assets\music")
OUT_DIR.mkdir(parents=True, exist_ok=True)
FFMPEG = os.path.join(os.environ["LOCALAPPDATA"], "Programs", "ffmpeg", "bin", "ffmpeg.exe")

def midi_hz(m):
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))

def add_stereo(buf, start_s, sig_l, sig_r=None):
    i0 = int(round(start_s * SR))
    if i0 >= N:
        return
    if sig_r is None:
        sig_r = sig_l
    m = min(len(sig_l), N - i0)
    if m <= 0:
        return
    buf[i0:i0 + m, 0] += sig_l[:m]
    buf[i0:i0 + m, 1] += sig_r[:m]

def felt_piano_note(freq, dur, vel=0.25):
    n = int(SR * dur)
    x = np.arange(n, dtype=np.float64) / SR
    attack = np.minimum(1.0, x / 0.012)
    env = attack * np.exp(-x * 1.45) * np.minimum(1.0, (dur - x) / 0.08)
    # Warm felt-piano harmonic profile (strong fundamental, soft upper partials)
    sig = (
        1.00 * np.sin(2 * np.pi * freq * x)
        + 0.34 * np.sin(2 * np.pi * freq * 2.0 * x) * np.exp(-x * 2.4)
        + 0.11 * np.sin(2 * np.pi * freq * 3.0 * x) * np.exp(-x * 4.2)
        + 0.035 * np.sin(2 * np.pi * freq * 4.0 * x) * np.exp(-x * 6.0)
    )
    return sig * env * vel

def warm_pad_chord(freqs, dur, vel=0.06, fade_in=0.6, fade_out=0.8):
    n = int(SR * dur)
    x = np.arange(n, dtype=np.float64) / SR
    env = np.minimum(1.0, x / fade_in) * np.minimum(1.0, np.maximum(0.0, (dur - x) / fade_out))
    l = np.zeros(n)
    r = np.zeros(n)
    for k, f in enumerate(freqs):
        det = 0.0022 * (k - len(freqs) / 2.0)
        l += np.sin(2 * np.pi * f * (1 - det) * x) + 0.25 * np.sin(2 * np.pi * f * 2 * (1 + det * 0.5) * x)
        r += np.sin(2 * np.pi * f * (1 + det) * x) + 0.25 * np.sin(2 * np.pi * f * 2 * (1 - det * 0.5) * x)
    # Gentle slow breathing modulation
    lfo = 0.90 + 0.10 * np.sin(2 * np.pi * 0.22 * x)
    norm = max(1, len(freqs))
    return (l / norm) * env * lfo * vel, (r / norm) * env * lfo * vel

def soft_pluck(freq, dur=0.45, vel=0.14):
    n = int(SR * dur)
    x = np.arange(n, dtype=np.float64) / SR
    env = np.minimum(1.0, x / 0.004) * np.exp(-x * 8.5)
    sig = (
        0.9 * np.sin(2 * np.pi * freq * x)
        + 0.38 * np.sin(2 * np.pi * freq * 2.0 * x) * np.exp(-x * 14.0)
    )
    return sig * env * vel

def soft_kick(vel=0.18):
    dur = 0.28
    n = int(SR * dur)
    x = np.arange(n, dtype=np.float64) / SR
    f = 48.0 + 70.0 * np.exp(-x * 26.0)
    phase = 2 * np.pi * np.cumsum(f) / SR
    env = np.minimum(1.0, x / 0.004) * np.exp(-x * 12.0)
    return np.sin(phase) * env * vel

def tick_sfx(vel=0.055):
    dur = 0.035
    n = int(SR * dur)
    x = np.arange(n, dtype=np.float64) / SR
    sig = np.sin(2 * np.pi * 2400 * x) * np.exp(-x * 180) + 0.4 * np.sin(2 * np.pi * 1150 * x) * np.exp(-x * 120)
    return sig * vel

def phone_buzz(dur=0.22, vel=0.08):
    n = int(SR * dur)
    x = np.arange(n, dtype=np.float64) / SR
    carrier = np.sin(2 * np.pi * 155 * x) + 0.3 * np.sin(2 * np.pi * 310 * x)
    mod = 0.65 + 0.35 * np.sin(2 * np.pi * 28 * x)
    env = np.minimum(1.0, x / 0.015) * np.minimum(1.0, (dur - x) / 0.025)
    return carrier * mod * env * vel

def subtle_chime(freq=1174.66, vel=0.08):
    dur = 0.9
    n = int(SR * dur)
    x = np.arange(n, dtype=np.float64) / SR
    env = np.minimum(1.0, x / 0.005) * np.exp(-x * 4.2)
    sig = np.sin(2 * np.pi * freq * x) + 0.3 * np.sin(2 * np.pi * freq * 2.0 * x) * np.exp(-x * 7.0)
    return sig * env * vel

def simple_reverb(stereo, delay_ms=(73, 119, 173), decay=0.30):
    out = stereo.copy()
    for d_ms in delay_ms:
        d = int(SR * d_ms / 1000.0)
        tmp = np.zeros_like(stereo)
        tmp[d:, 0] = stereo[:-d, 1] * decay
        tmp[d:, 1] = stereo[:-d, 0] * decay
        out += tmp
        decay *= 0.68
    return out

def main():
    music = np.zeros((N, 2), dtype=np.float64)
    sfx = np.zeros((N, 2), dtype=np.float64)

    # --- ACT 1 & 2 (0.0 - 17.5s): Warm tension + subtle operational pulse ---
    pl, pr = warm_pad_chord([midi_hz(38), midi_hz(45), midi_hz(53)], 17.8, vel=0.095, fade_in=1.0, fade_out=0.7)  # Dm low drone
    add_stereo(music, 0.0, pl, pr)
    pl, pr = warm_pad_chord([midi_hz(50), midi_hz(55), midi_hz(57)], 12.2, vel=0.048, fade_in=1.5, fade_out=0.6)  # Dm(add4) tension
    add_stereo(music, 5.2, pl, pr)

    # Subtle rhythmic ticks 1.0 - 17.0s
    for idx, ts in enumerate(np.arange(1.0, 17.0, 0.5)):
        # Accelerate slightly feel in act 2 via subtle velocity climb
        v = 0.025 + (0.032 * (ts / 17.0))
        if idx % 2 == 1:
            v *= 0.65
        tk = tick_sfx(vel=v)
        pan = 0.65 if idx % 2 == 0 else 0.35
        add_stereo(sfx, ts, tk * pan, tk * (1 - pan))

    # Phone buzzes for recognition hook + problem
    for bt in [1.15, 2.85, 6.75, 11.15]:
        bz = phone_buzz(0.20, vel=0.065)
        add_stereo(sfx, bt, bz * 0.85, bz * 0.55)

    # Subtle muted notification ping (distinct clean tone, non-trademark)
    add_stereo(sfx, 1.38, subtle_chime(midi_hz(74), 0.040), subtle_chime(midi_hz(81), 0.025))
    add_stereo(sfx, 7.05, subtle_chime(midi_hz(70), 0.035), subtle_chime(midi_hz(77), 0.025))

    # Low muted heartbeat pulse in Act 2 (6.0 - 16.5s)
    for kt in np.arange(6.0, 16.8, 1.0):
        kk = soft_kick(0.11 + 0.04 * ((kt - 6.0) / 11.0))
        add_stereo(music, kt, kk, kk)

    # --- ACT 3 (17.5 - 25.0s): Quiet Turn ---
    # Single warm felt-piano chord after sudden hush
    for note_m, dt, vel in [(50, 17.85, 0.14), (57, 17.92, 0.12), (62, 18.00, 0.11), (66, 18.08, 0.10)]:
        p = felt_piano_note(midi_hz(note_m), 6.4, vel=vel)
        pan = 0.45 + 0.05 * (note_m % 3)
        add_stereo(music, dt, p * pan, p * (1 - pan + 0.2))

    # Subtle airy pad bridge rising gently from 22.8s into Act 4
    pl, pr = warm_pad_chord([midi_hz(45), midi_hz(52), midi_hz(61)], 2.8, vel=0.045, fade_in=1.6, fade_out=0.6)
    add_stereo(music, 22.8, pl, pr)

    # --- ACT 4 & 5 (25.0 - 49.5s): AJASIPO Clarity & Momentum (108 BPM -> 0.5556s per beat) ---
    beat = 60.0 / 108.0
    progression = [
        # (start_s, dur_s, pad_notes, arp_notes, bass_note)
        (25.0, 4.44, [50, 57, 61, 66], [62, 66, 69, 73], 38),  # Dmaj7
        (29.44, 4.44, [47, 54, 57, 62], [59, 62, 66, 69], 35),  # Bm7
        (33.88, 4.44, [43, 50, 54, 59], [55, 59, 62, 66], 31),  # Gmaj7
        (38.32, 4.44, [45, 52, 57, 61], [57, 61, 64, 69], 33),  # A
        (42.76, 3.60, [50, 57, 61, 66], [62, 66, 69, 74], 38),  # Dmaj7 (Proof peak)
        (46.36, 3.20, [43, 50, 54, 59], [59, 62, 66, 71], 31),  # Gmaj7
    ]
    for st, dr, pad_m, arp_m, bass_m in progression:
        pl, pr = warm_pad_chord([midi_hz(m) for m in pad_m], dr + 0.5, vel=0.068, fade_in=0.45, fade_out=0.7)
        add_stereo(music, st, pl, pr)
        # Warm soft bass pulse
        bn = felt_piano_note(midi_hz(bass_m), dr * 0.9, vel=0.14)
        add_stereo(music, st, bn, bn)
        # Gentle studio arpeggio every half-beat
        steps = int(dr / (beat / 2.0))
        for k in range(steps):
            note_m = arp_m[k % len(arp_m)]
            ts = st + k * (beat / 2.0)
            if ts >= 49.4:
                break
            vel = 0.085 if k % 2 == 0 else 0.055
            plk = soft_pluck(midi_hz(note_m), 0.42, vel=vel)
            pan = 0.32 + 0.36 * ((k % 4) / 3.0)
            add_stereo(music, ts, plk * pan, plk * (1.0 - pan))
        # Subtle warm kick on beats 0 and 2 of each bar
        for b in range(int(dr / beat)):
            ts = st + b * beat
            if ts < 49.4 and b % 2 == 0:
                kk = soft_kick(0.11 if st < 39.0 else 0.14)
                add_stereo(music, ts, kk, kk)

    # Crisp glass transition chimes for KARYO proof reveals
    add_stereo(sfx, 39.55, subtle_chime(midi_hz(78), 0.052), subtle_chime(midi_hz(85), 0.040))
    add_stereo(sfx, 44.55, subtle_chime(midi_hz(81), 0.050), subtle_chime(midi_hz(88), 0.038))

    # --- ACT 6 (49.5 - 60.0s): Golden Payoff & Signature Sonic Logo ---
    # Warm resolving chords: A6 -> Dmaj9
    pl, pr = warm_pad_chord([midi_hz(45), midi_hz(52), midi_hz(54), midi_hz(61)], 4.8, vel=0.075, fade_in=0.6, fade_out=1.0)
    add_stereo(music, 49.5, pl, pr)
    for note_m, dt in [(57, 49.65), (61, 49.85), (66, 50.05), (73, 50.25)]:
        add_stereo(music, dt, felt_piano_note(midi_hz(note_m), 3.8, 0.11))

    # Sonic logo at 54.25s (AJASIPO reveal!)
    pl, pr = warm_pad_chord([midi_hz(38), midi_hz(45), midi_hz(50), midi_hz(57), midi_hz(66)], 5.7, vel=0.092, fade_in=0.25, fade_out=2.6)
    add_stereo(music, 54.20, pl, pr)
    sig_notes = [(62, 54.22, 0.13), (69, 54.34, 0.13), (74, 54.48, 0.12), (78, 54.64, 0.10), (88, 54.82, 0.08)]
    for m, dt, vel in sig_notes:
        ch = subtle_chime(midi_hz(m), vel)
        p = felt_piano_note(midi_hz(m - 12), 4.8, vel * 0.9)
        add_stereo(music, dt, ch * 0.7, ch * 0.8)
        add_stereo(music, dt, p * 0.6, p * 0.5)

    # Gentle stereo reverb on music
    music = simple_reverb(music, delay_ms=(67, 113, 179), decay=0.26)

    # Clean master fade-in (0.4s) & fade-out (2.0s)
    fade_in = np.minimum(1.0, t / 0.40)[:, None]
    fade_out = np.minimum(1.0, np.maximum(0.0, (DUR - t) / 2.2))[:, None]
    bed = (music + sfx * 0.85) * fade_in * fade_out

    # Soft limiter & normalize peak cleanly to -3 dBFS
    peak = np.max(np.abs(bed)) + 1e-9
    bed = bed / peak * 0.72

    # Save raw PCM WAV via Python wave module
    import wave
    out_wav = OUT_DIR / "ajasipo_score_60s.wav"
    pcm = np.int16(np.clip(bed, -1.0, 1.0) * 32767)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())

    out_mp3 = OUT_DIR / "ajasipo_score_60s.mp3"
    subprocess.run([FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", str(out_wav), "-c:a", "libmp3lame", "-b:a", "192k", str(out_mp3)], check=True)
    print(f"Original score + SFX written: {out_wav} ({DUR:.3f}s)")

if __name__ == "__main__":
    main()
