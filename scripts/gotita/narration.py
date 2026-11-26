"""Narrator for the Gotita videos (a different voice from the drop's): male and female, es-419 and en-US.

Uses edge-tts (Microsoft neural voices) and ffmpeg. Run:
    pip install edge-tts
    python scripts/gotita/narration.py            # every set
    python scripts/gotita/narration.py ad         # only the 15 s ad
Sets:
    "promo" (store video, ~34 s) -> public/gotita/narration-<lang>-<voice>/<n>.mp3
    "ad"    (social ad, 15 s)    -> public/gotita/narration-ad-<lang>-<voice>/<n>.mp3
Pauses are shortened and leading silence trimmed. src/gotita/narration-timings.json gets the frames until each
line's speech ends (keys "<lang>-<voice>" and "ad-<lang>-<voice>"), used to duck the music.
"""
import asyncio
import json
import pathlib
import subprocess
import sys
import tempfile

import edge_tts

FPS = 30
# rate/pitch: a little faster and brighter so it sounds cheerful and continuous
VOICES = {
    ("es-419", "male"): ("es-MX-JorgeNeural", "+10%", "+4Hz"),
    ("es-419", "female"): ("es-MX-DaliaNeural", "+10%", "+4Hz"),
    ("en-US", "male"): ("en-US-AndrewNeural", "+6%", "+2Hz"),
    ("en-US", "female"): ("en-US-EmmaNeural", "+6%", "+2Hz"),
}

PROMO_LINES = {
    "es-419": [
        "¡Gotita, cada gota cuenta!",
        "¿Cuánta agua usas en la ducha?",
        "¡Calibra una vez y toca Empezar!",
        "Gotita escucha la ducha y cuenta solo el tiempo con agua.",
        "Y cada vez que cierras, la gota te dice cuánta te queda.",
        "¡Gana puntos, rachas y niveles, y mira cuánta agua ahorras!",
        "Sin cuentas y sin grabar audio.",
        "¡Descarga Gotita en Google Play!",
    ],
    "en-US": [
        "Water Saver, every drop counts!",
        "How much water does your shower use?",
        "Calibrate once, then tap Start!",
        "It listens to the water and counts only the time it runs.",
        "And every time you turn it off, the drop tells you how much is left.",
        "Earn points, streaks and levels, and see how much water you save!",
        "No accounts, and no audio recorded.",
        "Get Water Saver on Google Play!",
    ],
}

# 15 s ad: hook first, then the measuring and the call to action (the reward is shown as text, with the chime)
AD_LINES = {
    "es-419": [
        "¿Cuánta agua usas en la ducha?",
        "Gotita la escucha y cuenta solo el tiempo con agua.",  # "la" = the shower in the question (no repeat)
        "Gotita, cada gota cuenta. ¡Descárgala gratis en Google Play!",
    ],
    "en-US": [
        "How much water does your shower use?",
        "Water Saver listens to the water and counts only the time it runs.",
        "Water Saver, every drop counts. Get it free on Google Play!",
    ],
}

SETS = {"promo": ("", PROMO_LINES), "ad": ("ad-", AD_LINES)}

ROOT = pathlib.Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "public" / "gotita"
TIMINGS = ROOT / "src" / "gotita" / "narration-timings.json"

# trim the start, shorten every pause longer than 0.22 s, keep a short tail
TIGHTEN = (
    "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03:"
    "stop_periods=-1:stop_duration=0.22:stop_threshold=-45dB:stop_silence=0.18"
)


def duration(path: pathlib.Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(out.stdout.strip())


async def make_set(prefix: str, lines: dict[str, list[str]], timings: dict[str, list[int]], tmp: str) -> None:
    for (lang, voice), (name, rate, pitch) in VOICES.items():
        folder = PUBLIC / f"narration-{prefix}{lang}-{voice}"
        folder.mkdir(parents=True, exist_ok=True)
        key = f"{prefix}{lang}-{voice}"
        timings[key] = []
        for i, text in enumerate(lines[lang], start=1):
            raw = pathlib.Path(tmp) / f"{key}-{i}.mp3"
            await edge_tts.Communicate(text, name, rate=rate, pitch=pitch).save(str(raw))
            path = folder / f"{i}.mp3"
            subprocess.run(
                ["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af", TIGHTEN, "-c:a", "libmp3lame", "-q:a", "3", str(path)],
                check=True,
            )
            d = duration(path)
            timings[key].append(round(d * FPS))
            print(f"{key} {i} {d:.2f}s  {text}")
        (folder / "phrases.txt").write_text(
            f"Voice: {name} (rate {rate}, pitch {pitch})\n"
            + "\n".join(f"{i}: {t}" for i, t in enumerate(lines[lang], start=1)) + "\n",
            encoding="utf-8",
        )


async def main() -> None:
    timings: dict[str, list[int]] = json.loads(TIMINGS.read_text(encoding="utf-8")) if TIMINGS.exists() else {}
    with tempfile.TemporaryDirectory() as tmp:
        for set_name in sys.argv[1:] or list(SETS):
            prefix, lines = SETS[set_name]
            await make_set(prefix, lines, timings, tmp)
    TIMINGS.write_text(json.dumps(timings, indent=2) + "\n", encoding="utf-8")


asyncio.run(main())
