# AJASIPO — 60-Second Brand Film Production Notes

## Technical Specifications
- **Primary Output:** `output/AJASIPO_Brand_Film_60sec.mp4` (`1080 × 1920`, `9:16`, `30 fps`, exact `60.000s` / `1800` frames, H.264 / AAC)
- **Lightweight Share Preview:** `output/AJASIPO_Brand_Film_Preview.mp4` (compressed H.264 for WhatsApp / mobile sharing)
- **Landscape Output:** `output/AJASIPO_Brand_Film_16x9.mp4` (`1920 × 1080`, `16:9`, `30 fps`, exact `60.000s`, H.264 / AAC)
- **Subtitles:** `subtitles/AJASIPO_Hindi_Subtitles.srt` (Whisper `small` Hindi pass + manual spelling verification for `AJASIPO` & `KARYO`)

## Authentic Assets Used
- Live AJASIPO website capture (`https://ajasipokaryo.vercel.app/`): `assets/screenshots/live_ajasipo/`
  - Fonts: `Space Grotesk`, `Inter`, `JetBrains Mono`, `Noto Sans Bengali`
  - Hero capture: `assets/screenshots/ajasipo-hero.png`
- Real AJASIPO & KARYO brand marks (exact vector exports from repo components):
  - `assets/logo/ajasipo-mark-dark.svg`, `assets/logo/ajasipo-mark-light.svg`, `assets/logo/karyo-mark.svg`
- Real KARYO interactive prototype UI screenshots (illustrative sample data, disclosed on screen):
  - `assets/screenshots/karyo-overview.png`
  - `assets/screenshots/karyo-3way-match.png`
  - `assets/screenshots/karyo-mobile-assamese.png`

## Visual Direction Note
During production, the `image-generator` model (`gemini-nano-banana-3`) returned a transient server capacity error (`HTTP 503`). Rather than substituting low-quality stock footage or uncanny AI portraits, the film was directed as a cohesive **editorial motion-cinema brand film** grounded directly in the real AJASIPO design system (`#FAF9F6` cream, `#121316` obsidian ink, `#1F4BFF` electric cobalt, architectural drafting grids, tactile device metaphors, soft warm-to-clear lighting progression, and authentic live product UI captures).

## Audio & Sound Design Pipeline
1. **Hindi Narration (`project/build_vo.py`):** 10 short, punchy lines synthesized via Edge TTS (`hi-IN-MadhurNeural`), trimmed with FFmpeg `silenceremove`, polished with `highpass=85Hz` + gentle compression, and verified for **zero overlap** (`+0.95s` to `+4.00s` intentional breathing room between cues).
2. **Original Score & SFX (`project/compose_score.py`):** 100% original, copyright-free 60.000s stereo synthesis (felt piano harmonies, warm pads, muted ticking clock, tactile phone-buzz cues, soft glass UI chimes, and the signature AJASIPO end-card sonic chord).
3. **Final Master Mix (`assets/audio/ajasipo_master_mix_60s.wav`):** Mixed in FFmpeg using `sidechaincompress` (automatic music ducking during narration) and loudness-normalized to `-14 LUFS`, true peak `-1.0 dBTP`.

## Tooling Stack
- **HyperFrames CLI `v0.10.63`:** Live website capture, lint/layout/contrast/motion verification (`hyperframes check`), key-frame QC snapshots (`hyperframes snapshot`), and multi-worker H.264/AAC MP4 rendering (`hyperframes render`).
- **FFmpeg / FFprobe `9.1-full_build`:** Silence trimming, voice EQ/compression, sidechain ducking, loudness normalization, WhatsApp preview encoding, and final spec verification.
- **Edge TTS `7.4.2`:** Natural Hindi male voice (`hi-IN-MadhurNeural`).
- **OpenAI Whisper `20250625` (`small`):** Automated Hindi transcription verification and SRT baseline.

## Editable Project Structure
- `project/index.html` — Primary `9:16` HyperFrames composition (`1080×1920`, `60s`)
- `project/widescreen/index.html` — Secondary `16:9` HyperFrames composition (`1920×1080`, `60s`)
- `project/build_vo.py` — Narration generator & timing verifier
- `project/compose_score.py` — Original musical score & SFX synthesizer
