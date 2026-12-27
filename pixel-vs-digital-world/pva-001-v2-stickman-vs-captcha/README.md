# PVA-001-V2: STICKMAN VS CAPTCHA (Pixel vs Digital World)

Pure code-driven 2D character animation short film built with **HTML5 Canvas + JavaScript** (articulated 2-bone IK rig, world-locked gait, spring physics, parallax Digital Desktop City) and **Python 3.12 stdlib** procedural 48 kHz stereo sound synthesis, exported via **FFmpeg** at `1080x1920 @ 60fps`.

## Architecture
- `engine/math.js` — Deterministic PRNG (`mulberry32`), easing/bounce curves, 2-bone analytical Inverse Kinematics (`solveTwoBoneIK`), and tapered outlined limb drawing.
- `engine/rig.js` — Reusable character rigs (`drawPixel`, `drawRobo`, `drawLeggedCheckbox`) with world-locked gait (`computeWorldLockedGait`), eye tracking, blinking, eyebrows, and squash-stretch deformation.
- `engine/particles.js` — Deterministic dust bursts, sparks, starbursts, and radial speed lines.
- `engine/world.js` — Parallax desktop towers, perspective grid street, folder obstacle, floating `SYSTEM.EXE` clearance window, crashing file stack, CAPTCHA security gate, and next-episode password modal.
- `episode_pva_001_v2.js` — Complete 28.0s deterministic storyboard and 7-shot camera choreography.
- `audio_synth.py` — Zero-dependency Python 3.12 48 kHz stereo SFX synthesizer (footsteps, impacts, spring boing, chimes, buzzer, silence beat).
- `render_video.cjs` / `render.py` — Deterministic headless Chromium + FFmpeg H.264 `yuv420p` Rec.709 exporter.

## Requirements
- **Node.js** >= 20 (`puppeteer-core`)
- **Python** >= 3.12 (standard library only — zero pip packages required)
- **FFmpeg & ffprobe** on `PATH`
- **Google Chrome / Chromium** installed

## Installation & Verification
```bash
npm install
node test_pva_001.mjs
```

## Run Live in Browser
Serve this directory over HTTP (ES modules require HTTP rather than `file://`) and open `index.html`:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080/`.

## Render Final Video (`Final.mp4`)
```bash
node render_video.cjs
# Or via Python orchestrator:
python render.py
# Preview keyframes only (~10s):
node render_video.cjs --preview-only
```
