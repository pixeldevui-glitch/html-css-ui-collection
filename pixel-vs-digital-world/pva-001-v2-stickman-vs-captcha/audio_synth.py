"""
PixelDev UI V2.0 — Original Procedural Stereo Sound Designer (48 kHz WAV)
Pure Python 3.12 stdlib implementation (zero external pip dependencies).
Generates synchronized foley, footsteps, impacts, springs, UI chimes, and comic reactions
for PVA-001-V2 (STICKMAN VS CAPTCHA) strictly from mathematical synthesis.
"""

import array
import math
import random
import wave
from pathlib import Path

SAMPLE_RATE = 48000
DURATION_SEC = 28.0


def add_tone(left, right, t0, dur, f_start, f_end, vol, pan=0.0, waveform="sine", decay=2.2):
    n0 = max(0, int(t0 * SAMPLE_RATE))
    n_len = min(int(dur * SAMPLE_RATE), len(left) - n0)
    if n_len <= 0:
        return
    l_gain = math.sqrt(0.5 * (1.0 - pan)) * vol
    r_gain = math.sqrt(0.5 * (1.0 + pan)) * vol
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


def add_noise(left, right, rng, t0, dur, vol, hp=False, pan=0.0, decay=2.0):
    n0 = max(0, int(t0 * SAMPLE_RATE))
    n_len = min(int(dur * SAMPLE_RATE), len(left) - n0)
    if n_len <= 0:
        return
    l_gain = math.sqrt(0.5 * (1.0 - pan)) * vol
    r_gain = math.sqrt(0.5 * (1.0 + pan)) * vol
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


def synthesize_pva001_audio(out_wav: Path) -> Path:
    rng = random.Random(20261227)
    n_total = int(DURATION_SEC * SAMPLE_RATE)

    # Subtle clean digital room ambience (gentle low bed, zero musical loops)
    two_pi = 2.0 * math.pi
    left = [
        0.011 * math.sin(two_pi * 62.0 * (i / SAMPLE_RATE))
        + 0.007 * math.sin(two_pi * 124.0 * (i / SAMPLE_RATE))
        for i in range(n_total)
    ]
    right = left[:]

    # 1) 0.0-1.85s: Fast sprinting footsteps + Gate Drop Whoosh (1.15s) + MEGA CRASH (1.48s)
    st = 0.08
    while st < 1.75:
        add_tone(left, right, st, 0.06, 175, 72, 0.22, pan=-0.1)
        st += 0.22
    add_noise(left, right, rng, 1.15, 0.34, 0.28, hp=True, pan=0.15, decay=1.4)
    add_tone(left, right, 1.48, 0.45, 130, 34, 0.65, pan=0.0, waveform="tri", decay=2.8)
    add_noise(left, right, rng, 1.48, 0.32, 0.42, hp=False, pan=0.0, decay=2.5)
    add_tone(left, right, 1.48, 0.24, 520, 290, 0.18, pan=0.1, waveform="square", decay=3.0)

    # 2) 1.90-2.75s: Skid screech + dust hiss
    add_noise(left, right, rng, 1.92, 0.62, 0.22, hp=True, pan=-0.2, decay=1.5)
    add_tone(left, right, 1.95, 0.42, 740, 410, 0.12, pan=-0.2, waveform="tri", decay=1.8)

    # 3) 5.75-11.9s: Checkbox pops legs + scurrying tip-taps
    add_tone(left, right, 5.76, 0.14, 340, 880, 0.32, pan=0.25, waveform="sine", decay=2.0)
    add_tone(left, right, 5.95, 0.16, 420, 680, 0.22, pan=0.15, waveform="sine", decay=2.2)
    st = 6.45
    while st < 11.9:
        add_tone(left, right, st, 0.04, 620, 420, 0.09, pan=-0.25)
        st += 0.13

    # 4) 6.9-12.1s: Pixel chase steps, Folder Jump (8.95s/9.75s), Browser Slide swoosh (10.4s)
    st = 6.95
    while st < 8.9:
        add_tone(left, right, st, 0.06, 170, 74, 0.22, pan=0.15)
        st += 0.22
    add_tone(left, right, 8.96, 0.28, 220, 560, 0.24, pan=0.0, decay=1.8)
    add_tone(left, right, 9.75, 0.14, 155, 58, 0.38, pan=0.0, waveform="tri")
    add_noise(left, right, rng, 10.38, 0.65, 0.26, hp=True, pan=-0.1, decay=1.6)
    st = 11.25
    while st < 12.05:
        add_tone(left, right, st, 0.06, 175, 76, 0.22, pan=0.1)
        st += 0.20

    # 5) 12.45-15.0s: Dive whoosh -> SPRING BOING (13.68s) -> File Stack Smash (14.55s)
    add_tone(left, right, 12.45, 0.35, 240, 640, 0.22, pan=-0.2, decay=1.7)
    add_tone(left, right, 13.48, 0.12, 260, 120, 0.28, pan=-0.25)
    for k in range(6):
        add_tone(left, right, 13.68 + k * 0.075, 0.16, 290 + k * 45, 620 - k * 25, 0.32 * (0.85 ** k), pan=0.0)
    add_noise(left, right, rng, 13.72, 0.45, 0.18, hp=True, pan=0.0, decay=1.4)
    add_tone(left, right, 14.55, 0.36, 145, 42, 0.56, pan=0.25, waveform="tri", decay=2.6)
    add_noise(left, right, rng, 14.55, 0.48, 0.36, hp=True, pan=0.25, decay=1.8)

    # 6) 16.0-19.5s: Robo mechanical footsteps -> curious "?" chime -> gentle tap BOOP
    st = 16.1
    while st < 18.0:
        add_tone(left, right, st, 0.07, 440, 240, 0.14, pan=-0.2, waveform="square", decay=3.2)
        st += 0.28
    add_tone(left, right, 18.18, 0.22, 480, 690, 0.22, pan=0.0, waveform="sine", decay=2.0)
    add_tone(left, right, 19.25, 0.12, 740, 980, 0.34, pan=0.15, waveform="sine", decay=2.4)

    # 7) 20.0-23.5s: ACCESS GRANTED bright triad chime + hydraulic lift + Robo exit footsteps
    add_tone(left, right, 20.02, 0.28, 523.25, 523.25, 0.26, pan=0.0, decay=1.8)
    add_tone(left, right, 20.14, 0.32, 659.25, 659.25, 0.26, pan=0.1, decay=1.8)
    add_tone(left, right, 20.26, 0.48, 783.99, 783.99, 0.30, pan=-0.1, decay=1.6)
    add_tone(left, right, 20.10, 0.75, 180, 310, 0.12, pan=0.0, waveform="tri", decay=1.5)
    st = 20.7
    while st < 23.0:
        add_tone(left, right, st, 0.06, 420, 230, 0.12, pan=0.2, waveform="square", decay=3.2)
        st += 0.28

    # 8) 23.0-25.8s: Pixel confident strut -> THUNDEROUS GATE SLAM -> DENIED buzzer -> blink pop
    st = 23.05
    while st < 24.0:
        add_tone(left, right, st, 0.06, 165, 75, 0.20, pan=-0.15)
        st += 0.26
    add_tone(left, right, 24.08, 0.48, 125, 30, 0.72, pan=0.0, waveform="tri", decay=2.5)
    add_noise(left, right, rng, 24.08, 0.34, 0.45, hp=False, pan=0.0, decay=2.2)
    add_tone(left, right, 24.16, 0.14, 210, 195, 0.30, pan=0.15, waveform="square", decay=1.5)
    add_tone(left, right, 24.34, 0.22, 165, 150, 0.30, pan=0.15, waveform="square", decay=1.5)
    add_tone(left, right, 25.80, 0.08, 920, 1180, 0.14, pan=0.0, decay=3.0)

    # 9) 26.0-28.0s: Password window drop thud (26.25s) + subtle Notification Bell Ding (26.62s)
    add_tone(left, right, 26.25, 0.24, 150, 52, 0.42, pan=0.0, waveform="tri", decay=2.4)
    add_tone(left, right, 26.62, 0.45, 1318.5, 1318.5, 0.22, pan=0.0, waveform="sine", decay=2.4)
    add_tone(left, right, 26.64, 0.35, 2637.0, 2637.0, 0.10, pan=0.0, waveform="sine", decay=2.8)

    pcm = array.array("h")
    for l_val, r_val in zip(left, right):
        pcm.append(int(math.tanh(l_val * 1.15) * 29500.0))
        pcm.append(int(math.tanh(r_val * 1.15) * 29500.0))

    out_wav.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(out_wav), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())

    return out_wav


if __name__ == "__main__":
    dest = Path(__file__).resolve().parent / "temp_sfx.wav"
    synthesize_pva001_audio(dest)
    print(f"Synthesized 48kHz stereo SFX WAV: {dest}")
