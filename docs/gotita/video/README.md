# Promo video kit: Gotita / Water Saver

Material for a promo video made in a separate project. Read it together with `../BRIEF.md` (names, tone, claims,
colors, font, drop SVG). Everything here comes from the real app (version 1.0, 2026-11-26), drawn with sample data:
no real user data appears.

## 1. Screen recordings (`clips/`)

These are real recordings of the app being used on a real Android phone (Tecno Spark), with sample data. The user is
"Sofía" in Spanish and "Sophie" in English.
- **Touches:** real touches drive the app. A white circle with a blue ring marks the finger: it appears where the
  finger presses and follows it when the list scrolls.
- **Format:** 720x1460, 30 fps, H.264, **no audio**. That phone does not record the app's sound; the sounds are in
  sections 2 and 3.
- **No phone bars:** the status and navigation bars are cut off, so the clips fit inside a phone frame.
- **Languages:** every clip exists in Spanish (`es-419-*`) and English (`en-US-*`). Both have the same timing, so
  one edit works for both.

| Clip | Seconds | What happens |
|---|---|---|
| `*-tour.mp4` | 43 | The whole app in one take (timeline below) |
| `*-measuring.mp4` | 14.5 | Only the measuring screen, already running: water, a 4 s pause ("En pausa" / "Paused") at about 5-9 s, water again |
| `*-welcome.mp4` | 12 | The first-time welcome. "Siguiente" / "Next" is pressed 3 times: hello, "What is your name?", the privacy promise with the padlock, "Calibrate my shower" |

**Timeline of `*-tour.mp4`** (the same in both languages, about ±0.3 s):

| From (s) | What you see |
|---|---|
| 0 | Home: "Buenos días, Sofía" / "Good morning, Sophie", the Guardian drop with its cape under the shower, 312 L saved ≈ 2 bathtubs |
| ~2.7 | The finger presses "Medir mi ducha" / "Measure my shower" |
| 3.1 | Before measuring: "Tu agua de hoy: 5:00" / "Your water today: 5:00" |
| ~4.4 | The finger presses "Empezar" / "Start" |
| 4.7 | Measuring, sped up about 18x: liters go up, the drop fills, "Te quedan" / "Water left" counts down |
| ~9.7-13.7 | **Paused** (water off): the counters stop. **The drop speaks here** (`2-left-3-minutes.wav`) |
| 13.7 | Water again, up to about 8.5 L of 14 L |
| ~20.2 | The finger presses "Terminé" / "Done" |
| 20.5 | Result: the drop appears celebrating, "¡Bien hecho, Sofía!" / "Well done, Sophie!", 11.3 L within the 14 L goal, +40 points |
| 26.7 | Back to Home |
| 28.8 | "Mis duchas" / "My showers": saved 76 L ≈ 8 buckets, month summaries |
| 30.5-37.6 | The finger scrolls the list down and back up (November, October, September) |
| 41.4 | Back to Home, until the end |

The measuring part is sped up, so it is not real time. Do not present its numbers as a real shower of a few seconds.

## 2. The drop's voice (`voice-es-419/`, `voice-en-US/`)

These are WAV files made with the phone's own voice (Google text-to-speech) using the app's settings:
- pitch 1.5 and speed 1.05, which make it sound like a character;
- the exact sentences from the app's code;
- the names Sofía and Sophie.

On each user's phone the voice depends on that phone's speech engine, so it can sound a bit different. `phrases.txt` in each folder has the text.

| File | When the app says it | Spanish | English |
|---|---|---|---|
| `1-intro.wav` | On "Empezar" | ¡Hola, Sofía! Hoy tienes 5 minutos de agua. Cada que cierres, te diré cuánta te queda. | Hi, Sophie! Today you have 5 minutes of water. Whenever you turn it off, I'll tell you how much is left. |
| `2-left-3-minutes.wav` | Each time the water is turned off | Te quedan 3 minutos de agua. | You have 3 minutes of water left. |
| `3-left-less-than-a-minute.wav` | Turned off with under 1 minute left | Te queda menos de un minuto de agua. | You have less than a minute of water left. |
| `4-used-up.wav` | Turned off with no water left | Se acabó tu agua. ¡Termina rapidito! | Your water is used up. Finish quickly! |
| `5-end-made-it.wav` | At the end, within the goal | ¡Lo lograste, Sofía! Usaste 11.3 litros. | You did it, Sophie! You used 11.3 liters. |
| `6-end-over.wav` | At the end, over the goal | Sofía, hoy te pasaste un poquito: usaste 16.2 litros. ¡Mañana lo logras! | Sophie, a little over today: you used 16.2 liters. You'll make it tomorrow! |

- The voice speaks only when the water is turned off, never while it runs, and once per closing.
- In the real app it speaks a few seconds after the water stops. In the video it can follow the pause in clip 3 right away.
- For a narrator, use a different voice. The drop's voice is only for the drop's lines above.

## 3. Chimes (`chimes/`)

These are WAV files (44.1 kHz, mono) made from the same notes as the app's code. Each one lasts under 1 second.

| File | When it plays |
|---|---|
| `close_tap.wav` | The water has run 2 minutes in a row (a hint to turn it off) |
| `one_minute_left.wav` | 1 minute of water left |
| `used_up.wav` | The water for today is used up |
| `made_it.wav` | The shower ended within the goal (if the phone cannot speak) |
| `well_done.wav` | The water was turned off (if the phone cannot speak) |

## 4. Google Play rules for the listing video

- It is a **YouTube link**, not an uploaded file: one video, not a playlist or a channel.
- **Public or unlisted.** Not private, not age-restricted, and **embedding allowed**.
- **Ads and monetization off** on that video.
- **Landscape (16:9) is the safe choice:** Play shows it in a landscape player. Put the vertical clips inside a phone frame on a 16:9 background (`#D6EEFA`, the brand light blue).
- It plays muted at first in the store, so the message must work **without sound**: big text on screen (the tagline "Cada gota cuenta 💧 / Every drop counts 💧", the 3 steps).
- Keep it short: 30-60 s. Show the real app (these clips), and follow the claims table in `../BRIEF.md` section 5. For example:
  - no exact liters or accuracy percentages;
  - no "works on every phone";
  - no money savings;
  - no iPhone.
- Make one video per language (es-419 and en-US). Each language's store listing has its own video field.
- The policy text on the store page wins over this summary; check it when uploading.

Sources (Google's help page, plus guides that repeat its rules):
- [Play Console help: preview assets](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en)
- [AppLaunchFlow: Play promo video requirements 2026](https://www.applaunchflow.com/blog/google-play-promo-video-requirements-2026)
- [Gummicube: Play preview video guidelines](https://www.gummicube.com/blog/google-play-store-preview-video-guidelines/)

## 5. Storyboards (about 40 s each)

Both languages use the same shots and timing; only the text on screen, the voice files and the store change.
"tour a-b" means seconds a to b of `*-tour.mp4`.

### Spanish video (`es-419`, for the Spanish listing)

| # | Seconds | Picture | Text on screen | Sound |
|---|---|---|---|---|
| 1 | 0-3 | The drop (`../assets/drop.svg`) bouncing in, the name **Gotita** | Cada gota cuenta 💧 | music |
| 2 | 3-6 | `es-419-tour` 0-3 in a phone frame | ¿Cuánta agua usas en la ducha? | music |
| 3 | 6-8 | tour 2.5-4.7 | Calibra una vez y toca Empezar | `voice-es-419/1-intro.wav` (may overlap the next shot) |
| 4 | 8-20 | tour 4.7-16.7 | Escucha el agua y cuenta solo el tiempo con agua | `voice-es-419/2-left-3-minutes.wav` at the pause (tour ~10) |
| 5 | 20-26 | tour 20-26 | ¡Lo lograste! Puntos, rachas y niveles | `made_it.wav`, then `voice-es-419/5-end-made-it.wav` |
| 6 | 26-33 | tour 28.8-36 | Mira cuánta agua ahorras | music |
| 7 | 33-37 | `es-419-welcome` 6-9 (the padlock page) | Sin cuentas. No graba audio. | music |
| 8 | 37-40 | The app icon + the Google Play badge ("Muy pronto en Google Play" until the public launch) | Gotita: ahorra agua | music |

### English video (`en-US`, for the English listing, also shown in other languages)

| # | Seconds | Picture | Text on screen | Sound |
|---|---|---|---|---|
| 1 | 0-3 | The drop bouncing in, the name **Water Saver** | Every drop counts 💧 | music |
| 2 | 3-6 | `en-US-tour` 0-3 in a phone frame | How much water does your shower use? | music |
| 3 | 6-8 | tour 2.5-4.7 | Calibrate once, then tap Start | `voice-en-US/1-intro.wav` (may overlap the next shot) |
| 4 | 8-20 | tour 4.7-16.7 | It listens to the water and counts only the time it runs | `voice-en-US/2-left-3-minutes.wav` at the pause (tour ~10) |
| 5 | 20-26 | tour 20-26 | You did it! Points, streaks and levels | `made_it.wav`, then `voice-en-US/5-end-made-it.wav` |
| 6 | 26-33 | tour 28.8-36 | See how much water you save | music |
| 7 | 33-37 | `en-US-welcome` 6-9 (the padlock page) | No accounts. No audio recorded. | music |
| 8 | 37-40 | The app icon + the Google Play badge ("Coming soon to Google Play" until the public launch) | Water Saver: Shower Tracker* | music |

\* The English store title is not confirmed yet (see `../BRIEF.md` section 2). If it is still "Water Saver: save
water", use that.

## 6. YouTube upload (one video per language)

For both videos:
- **Unlisted** (or Public).
- **Not made for kids**.
- **Embedding allowed**.
- **No ads**.
- No age restriction.

Then paste each link in the Google Play listing of the same language.

### Spanish

**Title:** `Gotita: ahorra agua en la ducha | Cada gota cuenta 💧`

**Description:**

```
Gotita mide tu ducha con el micrófono del teléfono, y una gota amiga te dice cuánta agua te queda cada vez que cierras.
Calibra una vez, toca Empezar y báñate como siempre: solo cuenta el tiempo con agua.
Puntos, rachas y 5 niveles para la gota. Sin cuentas, sin publicidad y sin grabar audio.
Para Android. Gratis. Los tiempos y litros son aproximados.
```

### English

**Title:** `Water Saver: shower tracker | Every drop counts 💧`

**Description:**

```
Water Saver measures your shower with your phone's microphone, and a friendly drop tells you how much water is left every time you turn it off.
Calibrate once, tap Start and shower as usual: it counts only the time the water runs.
Points, streaks and 5 levels for the drop. No accounts, no ads, no audio recorded.
For Android. Free. Times and liters are approximate.
```
