"""
PixelDev UI V2.0 — Event-Driven Procedural Stereo Audio Synthesizer (Python 3.12 stdlib)
Zero third-party pip packages, zero copyrighted loops. Reads a JSON/CLI event timeline
and synthesizes crisp 48 kHz 16-bit stereo SFX synchronized to exact frame action timestamps.
"""

import array
import json
import math
import random
import sys
import wave
from pathlib import Path

SAMPLE_RATE = 48000


def _add_tone(left, right, t0, dur, f_start, f_end, vol, pan=0.0, waveform="sine", decay=2.2):
    n0 = max(0, int(t0 * SAMPLE_RATE))
    n_len = min(int(dur * SAMPLE_RATE), len(left) - n0)
    if n_len <= 0 or dur <= 0:
        return
    l_gain = math.sqrt(0.5 * max(0.0, 1.0 - pan)) * vol
    r_gain = math.sqrt(0.5 * max(0.0, 1.0 + pan)) * vol
    inv_sr = 1.0 / SAMPLE_RATE
    inv_dur = 1.0 / dur
    df = f_end - f_start
    two_pi = 2.0 * math.pi

    for k in range(n_len):
        t = k * inv_sr
        u = t * inv_dur
        phase = two_pi * (f_start * t + 0.5 * df * t * u)
        if waveform == "sine":
            sig = math.sin(phase)
        elif waveform == "tri":
            cy = (phase / two_pi) % 1.0
            sig = 2.0 * abs(2.0 * cy - 1.0) - 1.0
        elif waveform == "square":
            sig = math.tanh(3.5 * math.sin(phase))
        else:
            sig = math.sin(phase)

        env = (1.0 if t * 220.0 >= 1.0 else t * 220.0) * ((1.0 - u) ** decay)
        s = sig * env
        idx = n0 + k
        left[idx] += s * l_gain
        right[idx] += s * r_gain


def _add_noise(left, right, rng, t0, dur, vol, hp=False, pan=0.0, decay=2.0):
    n0 = max(0, int(t0 * SAMPLE_RATE))
    n_len = min(int(dur * SAMPLE_RATE), len(left) - n0)
    if n_len <= 0 or dur <= 0:
        return
    l_gain = math.sqrt(0.5 * max(0.0, 1.0 - pan)) * vol
    r_gain = math.sqrt(0.5 * max(0.0, 1.0 + pan)) * vol
    inv_sr = 1.0 / SAMPLE_RATE
    inv_dur = 1.0 / dur
    prev = 0.0
    lp = 0.0

    for k in range(n_len):
        t = k * inv_sr
        u = t * inv_dur
        raw = rng.gauss(0.0, 1.0)
        if hp:
            val = (raw - prev) * 0.65
            prev = raw
        else:
            lp = lp * 0.88 + raw * 0.12
            val = lp
        env = (1.0 if t * 180.0 >= 1.0 else t * 180.0) * ((1.0 - u) ** decay)
        s = val * env
        idx = n0 + k
        left[idx] += s * l_gain
        right[idx] += s * r_gain


def build_audio_from_events(events, duration_sec: float, out_wav: Path, seed: int = 202701) -> Path:
    rng = random.Random(seed)
    n_total = max(1, int(duration_sec * SAMPLE_RATE))
    two_pi = 2.0 * math.pi
    left = [0.008 * math.sin(two_pi * 64.0 * (i / SAMPLE_RATE)) for i in range(n_total)]
    right = left[:]

    for ev in events:
        kind = ev.get("kind", "pop")
        t = float(ev.get("t", 0.0))
        pan = float(ev.get("pan", 0.0))
        vol = float(ev.get("vol", 1.0))

        if kind == "step":
            _add_tone(left, right, t, 0.055, 175, 72, 0.21 * vol, pan=pan)
        elif kind == "tiny_step":
            _add_tone(left, right, t, 0.04, 580, 390, 0.10 * vol, pan=pan)
        elif kind == "servo":
            _add_tone(left, right, t, 0.065, 430, 235, 0.13 * vol, pan=pan, waveform="square", decay=3.0)
        elif kind == "whoosh":
            _add_noise(left, right, rng, t, float(ev.get("dur", 0.32)), 0.25 * vol, hp=True, pan=pan, decay=1.5)
            _add_tone(left, right, t, 0.26, 220, 520, 0.16 * vol, pan=pan, decay=1.8)
        elif kind == "impact":
            _add_tone(left, right, t, 0.44, 132, 32, 0.65 * vol, pan=pan, waveform="tri", decay=2.6)
            _add_noise(left, right, rng, t, 0.32, 0.42 * vol, hp=False, pan=pan, decay=2.4)
        elif kind == "skid":
            _add_noise(left, right, rng, t, float(ev.get("dur", 0.5)), 0.22 * vol, hp=True, pan=pan, decay=1.6)
            _add_tone(left, right, t, 0.36, 700, 390, 0.10 * vol, pan=pan, waveform="tri", decay=1.8)
        elif kind == "spring":
            for k in range(5):
                _add_tone(left, right, t + k * 0.075, 0.16, 290 + k * 48, 630 - k * 25, 0.30 * vol * (0.85 ** k), pan=pan)
        elif kind == "pop":
            _add_tone(left, right, t, 0.11, float(ev.get("f0", 380)), float(ev.get("f1", 860)), 0.28 * vol, pan=pan)
        elif kind == "click":
            _add_tone(left, right, t, 0.05, 880, 1240, 0.24 * vol, pan=pan, decay=3.2)
        elif kind == "error":
            _add_tone(left, right, t, 0.14, 210, 190, 0.28 * vol, pan=pan, waveform="square", decay=1.6)
            _add_tone(left, right, t + 0.17, 0.20, 165, 148, 0.28 * vol, pan=pan, waveform="square", decay=1.6)
        elif kind == "chime":
            for idx, freq in enumerate((523.25, 659.25, 783.99)):
                _add_tone(left, right, t + idx * 0.11, 0.38, freq, freq, 0.22 * vol, pan=pan, decay=1.8)
        elif kind == "bell":
            _add_tone(left, right, t, 0.45, 1318.5, 1318.5, 0.22 * vol, pan=pan, decay=2.3)
            _add_tone(left, right, t + 0.02, 0.34, 2637.0, 2637.0, 0.10 * vol, pan=pan, decay=2.8)
        elif kind == "firework":
            _add_tone(left, right, t, 0.24, 260, 980, 0.18 * vol, pan=pan, decay=2.0)
            _add_tone(left, right, t + 0.24, 0.32, 160, 48, 0.45 * vol, pan=pan, waveform="tri", decay=2.4)
            _add_noise(left, right, rng, t + 0.24, 0.48, 0.34 * vol, hp=True, pan=pan, decay=1.9)
        elif kind == "glitch":
            for k in range(3):
                _add_tone(left, right, t + k * 0.055, 0.045, 900 - k * 210, 320 + k * 140, 0.20 * vol, pan=pan, waveform="square", decay=2.6)
        elif kind == "sweep":
            f0 = float(ev.get("f0", 240))
            f1 = float(ev.get("f1", 720))
            dur = float(ev.get("dur", 0.4))
            _add_tone(left, right, t, dur, f0, f1, 0.18 * vol, pan=pan, decay=1.5)

    pcm = array.array("h")
    for lv, rv in zip(left, right):
        pcm.append(int(math.tanh(lv * 1.15) * 29500.0))
        pcm.append(int(math.tanh(rv * 1.15) * 29500.0))

    out_wav.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())
    return out_wav


if __name__ == "__main__":
    # Usage: python studio_audio.py events.json duration_sec out.wav
    events_path = Path(sys.argv[1])
    dur_s = float(sys.argv[2])
    out_path = Path(sys.argv[3])
    data = json.loads(events_path.read_text(encoding="utf-8"))
    build_audio_from_events(data, dur_s, out_path)
