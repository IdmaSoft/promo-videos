"""Original background music for the Gotita promo, synthesized from scratch (no samples).

Light, warm pop loop: F - C - Dm - Bb at 104 BPM, marimba-like arpeggio, soft pad,
bass, soft kick and shaker. Intro without drums, ending on a held F chord.
    pip install numpy
    python scripts/gotita/music.py
    python scripts/gotita/music.py                                   # store video: gotita-theme.wav, 34.25 s
    python scripts/gotita/music.py --length 15.5 --intro-bars 0 --out gotita-ad.wav   # 15 s ad
Length = video length + 0.5 s. Writes public/gotita/music/<out> (44.1 kHz stereo).
"""
import argparse
import pathlib
import wave

import numpy as np

SR = 44100
BPM = 104
BEAT = 60 / BPM
BAR = 4 * BEAT
ap = argparse.ArgumentParser()
ap.add_argument("--length", type=float, default=34.25, help="seconds")
ap.add_argument("--intro-bars", type=int, default=2, help="bars before the drums come in")
ap.add_argument("--out", default="gotita-theme.wav")
args = ap.parse_args()
LENGTH = args.length
INTRO = args.intro_bars
N = int(SR * LENGTH)
rng = np.random.default_rng(7)

L = np.zeros(N)
R = np.zeros(N)


def hz(midi: float) -> float:
    return 440.0 * 2 ** ((midi - 69) / 12)


def add(sig: np.ndarray, start: float, pan: float = 0.0, gain: float = 1.0) -> None:
    i = int(start * SR)
    if i >= N:
        return
    sig = sig[: N - i] * gain
    L[i : i + len(sig)] += sig * np.sqrt((1 - pan) / 2)
    R[i : i + len(sig)] += sig * np.sqrt((1 + pan) / 2)


def t_axis(dur: float) -> np.ndarray:
    return np.arange(int(dur * SR)) / SR


def pluck(midi: float, dur: float = 0.9) -> np.ndarray:
    t = t_axis(dur)
    f = hz(midi)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + 0.35 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 22)
    return s * np.minimum(t / 0.004, 1)


def pad(notes: list[int], dur: float) -> np.ndarray:
    t = t_axis(dur)
    s = np.zeros_like(t)
    for m in notes:
        for det in (-0.08, 0.08):
            f = hz(m + det)
            s += np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)
    env = np.minimum(t / 0.35, 1) * np.minimum((dur - t) / 0.4, 1)
    return s * env / (len(notes) * 2)


def bass(midi: int, dur: float) -> np.ndarray:
    t = t_axis(dur)
    f = hz(midi)
    s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t)
    return s * np.minimum(t / 0.01, 1) * np.exp(-t * 1.6) * np.minimum((dur - t) / 0.05, 1)


def kick() -> np.ndarray:
    t = t_axis(0.35)
    f = 50 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11)


def shaker() -> np.ndarray:
    t = t_axis(0.09)
    n = np.diff(rng.standard_normal(len(t) + 1))  # crude high-pass
    return n * np.exp(-t * 55) * np.minimum(t / 0.006, 1)


# (pad notes, bass root, arpeggio notes)
CHORDS = [
    ([65, 69, 72], 41, [77, 81, 84, 81]),  # F
    ([64, 67, 72], 36, [76, 79, 84, 79]),  # C
    ([65, 69, 74], 38, [77, 81, 86, 81]),  # Dm
    ([65, 70, 74], 34, [77, 82, 86, 82]),  # Bb
]
ARP = [0, 1, 2, 3, 2, 1, 2, 3]  # 8th notes per bar index into the chord's arpeggio
bars = int(LENGTH // BAR)  # 15 full bars; the last one holds the final chord

for b in range(bars):
    start = b * BAR
    padn, root, arp = CHORDS[b % 4]
    final = b == bars - 1
    if final:
        padn, root, arp = CHORDS[0]
    add(pad(padn, BAR + (LENGTH - (b + 1) * BAR if final else 0.15)), start, gain=0.22)
    add(bass(root, BAR * 0.5), start, gain=0.5)
    if not final:
        add(bass(root, BAR * 0.45), start + 2 * BEAT, gain=0.42)
    for k, idx in enumerate(ARP if not final else [0]):
        add(pluck(arp[idx] + (0 if b % 8 < 4 else (12 if k == 7 else 0))), start + k * BEAT / 2,
            pan=-0.35 if k % 2 == 0 else 0.35, gain=0.32 if b >= min(INTRO, 1) else 0.22)
    if INTRO <= b < bars - 1:  # drums after the intro
        for beat in (0, 2):
            add(kick(), start + beat * BEAT, gain=0.55)
        for k in range(8):
            add(shaker(), start + k * BEAT / 2 + BEAT / 4 * 0, pan=0.2, gain=0.10 if k % 2 else 0.05)

mix = np.stack([L, R], axis=1)
# fade in / out
fade_in = np.minimum(np.arange(N) / (0.3 * SR), 1)
fade_out = np.minimum((N - np.arange(N)) / (2.0 * SR), 1)
mix *= (fade_in * fade_out)[:, None]
mix = np.tanh(mix * 1.2)  # gentle glue
mix *= 0.89 / np.max(np.abs(mix))

out = pathlib.Path(__file__).resolve().parents[2] / "public" / "gotita" / "music" / args.out
out.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(out), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print(out, f"{LENGTH}s")
