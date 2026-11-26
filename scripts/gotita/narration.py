"""Promo narrator for the Gotita video (a different voice from the drop's).

Uses edge-tts (Microsoft neural voices). Run:
    pip install edge-tts
    python scripts/gotita/narration.py
Writes public/gotita/narration-<lang>/<n>.mp3 and prints each file's duration.
"""
import asyncio
import pathlib
import subprocess

import edge_tts

VOICES = {"es-419": "es-CO-GonzaloNeural", "en-US": "en-US-AndrewNeural"}
RATE = "+0%"

LINES = {
    "es-419": [
        "Gotita. Cada gota cuenta.",
        "¿Cuánta agua usas en la ducha?",
        "Calibra una vez y toca Empezar.",
        "Gotita escucha el agua, y cuenta solo el tiempo con agua.",
        "Cada vez que cierras, la gota te dice cuánta te queda.",
        "Gana puntos, rachas y niveles, y mira cuánta agua ahorras.",
        "Sin cuentas. No graba audio.",
        "Gotita. Ya en Google Play.",
    ],
    "en-US": [
        "Water Saver. Every drop counts.",
        "How much water does your shower use?",
        "Calibrate once, then tap Start.",
        "It listens to the water, and counts only the time it runs.",
        "Every time you turn it off, the drop tells you how much is left.",
        "Earn points, streaks and levels, and see how much water you save.",
        "No accounts. No audio recorded.",
        "Water Saver. Get it on Google Play.",
    ],
}

ROOT = pathlib.Path(__file__).resolve().parents[2] / "public" / "gotita"


def duration(path: pathlib.Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(out.stdout.strip())


async def main() -> None:
    for lang, lines in LINES.items():
        folder = ROOT / f"narration-{lang}"
        folder.mkdir(parents=True, exist_ok=True)
        for i, text in enumerate(lines, start=1):
            path = folder / f"{i}.mp3"
            await edge_tts.Communicate(text, VOICES[lang], rate=RATE).save(str(path))
            print(f"{lang} {i} {duration(path):.2f}s  {text}")
        (folder / "phrases.txt").write_text(
            "\n".join(f"{i}: {t}" for i, t in enumerate(lines, start=1)) + "\n", encoding="utf-8"
        )


asyncio.run(main())
