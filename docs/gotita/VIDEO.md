# Videos: Gotita / Water Saver

Read together with `BRIEF.md` (names, tone, claims, colors, font). The footage comes from the real app (version 1.0,
2026-11-26) with sample data: no real user data appears. Timing and copy live in `src/gotita/config.ts` and
`src/gotita/ad/config.ts`; this file follows them.

## 1. Deliverables
| Composition | Use | Size | Length | Output |
|---|---|---|---|---|
| `Gotita-<lang>-<voice>` | Google Play listing (via YouTube) | 1920x1080 | 33.7 s | `out/gotita-<lang>-<voice>.mp4` |
| `Gotita-Ad-9x16-<lang>-<voice>` | Facebook / Instagram Reels and Stories | 1080x1920 | 15 s | `out/gotita-ad-9x16-<lang>-<voice>.mp4` |
| `Gotita-Ad-4x5-<lang>-<voice>` | Facebook / Instagram feed | 1080x1350 | 15 s | `out/gotita-ad-4x5-<lang>-<voice>.mp4` |

Languages: `es-419`, `en-US`. Narrator voices: `male`, `female`. Render: `npm run render:gotita` (4 store videos) and
`npm run render:gotita:ads` (8 ads).

## 2. Source material

### 2.1 Screen recordings (`public/gotita/clips/`)

These are real recordings of the app being used on a real Android phone (Tecno Spark), with sample data. The user is
"Sofía" in Spanish and "Sophie" in English.
- **Touches:** real touches drive the app. A white circle with a blue ring marks the finger: it appears where the
  finger presses and follows it when the list scrolls.
- **Format:** 720x1460, 30 fps, H.264, **no audio**. That phone does not record the app's sound; the sounds are in
  sections 2.2 and 2.3.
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

### 2.2 The drop's voice (`public/gotita/voice-es-419/`, `voice-en-US/`)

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

### 2.3 Chimes (`public/gotita/chimes/`)

These are WAV files (44.1 kHz, mono) made from the same notes as the app's code. Each one lasts under 1 second.

| File | When it plays |
|---|---|
| `close_tap.wav` | The water has run 2 minutes in a row (a hint to turn it off) |
| `one_minute_left.wav` | 1 minute of water left |
| `used_up.wav` | The water for today is used up |
| `made_it.wav` | The shower ended within the goal (if the phone cannot speak) |
| `well_done.wav` | The water was turned off (if the phone cannot speak) |


## 3. Scenes

"tour a" means second a of `*-tour.mp4`. Seconds are video time at 30 fps. Both languages share the same timing.

### 3.1 Store video (1012 frames, 33.7 s)
| # | Seconds | Picture | On screen (ES / EN) | Narrator (ES / EN) | Other sound |
|---|---|---|---|---|---|
| 1 | 0-2.7 | The drop bouncing in, the name | Gotita · Cada gota cuenta 💧 / Water Saver · Every drop counts 💧 | ¡Gotita, cada gota cuenta! / Water Saver, every drop counts! | music |
| 2 | 2.7-5.0 | Phone: tour 0, Home | ¿Cuánta agua usas en la ducha? / How much water does your shower use? | same as the text | music |
| 3 | 5.0-7.5 | Phone: up to "Empezar" / "Start" | Paso 1 · Calibra una vez y toca Empezar / Step 1 · Calibrate once, then tap Start | ¡Calibra una vez y toca Empezar! / Calibrate once, then tap Start! | music |
| 4 | 7.5-16.9 | Phone: measuring, tour 4.8 sped up 1.4x to the pause (tour 9.93), then 1x | Escucha la ducha y cuenta solo el tiempo con agua / It listens to the water and counts only the time it runs · "⏩ Video acelerado" · drop card "Te quedan 3 minutos de agua." | 7.6 s: Gotita escucha la ducha y cuenta solo el tiempo con agua. / It listens to the water and counts only the time it runs. · 13.8 s: Y cada vez que cierras, la gota te dice cuánta te queda. / And every time you turn it off, the drop tells you how much is left. | 11.2 s: drop voice `2-left-3-minutes.wav` |
| 5 | 16.9-22.5 | Phone: result, tour 20.5 | ¡Lo lograste! Puntos, rachas y niveles / You did it! Points, streaks and levels · drop card | none | 17.1 s: `made_it.wav`; 17.9 s: drop voice `5-end-made-it.wav` |
| 6 | 22.5-26.9 | Phone: My showers, tour 29.5, scrolling | Mira cuánta agua ahorras / See how much water you save | ¡Gana puntos, rachas y niveles, y mira cuánta agua ahorras! / Earn points, streaks and levels, and see how much water you save! | music |
| 7 | 26.9-29.5 | Phone: welcome 7.1, the padlock page | Sin cuentas. No graba audio. / No accounts. No audio recorded. | Sin cuentas y sin grabar audio. / No accounts, and no audio recorded. | music |
| 8 | 29.5-33.7 | Icon, title, tagline, official Google Play badge, trademark line | Gotita: ahorra agua / Water Saver: save water · Gratis · Solo Android por ahora | ¡Descarga Gotita en Google Play! / Get Water Saver on Google Play! | music |

Footnote during scenes 4-5: "Los tiempos y litros son aproximados." / "Times and liters are approximate."

### 3.2 Social ad (450 frames, 15 s), 9:16 and 4:5
| # | Seconds | Picture | On screen (ES / EN) | Narrator (ES / EN) | Other sound |
|---|---|---|---|---|---|
| 1 | 0-2.2 | Phone: Home; the thinking drop with "?" | ¿Cuánta agua usas en la ducha? / How much water does your shower use? | same as the text | music |
| 2 | 2.2-8.7 | Phone: measuring sped up 1.25x to the pause, then 1x | Escucha la ducha y cuenta solo el tiempo con agua / It listens to the water and counts only the time it runs · 9:16: speech bubble on the phone "Te quedan 3 minutos de agua." · 4:5: "⏩ Video acelerado" pill and drop card | 2.4 s: Gotita la escucha y cuenta solo el tiempo con agua. / Water Saver listens to the water and counts only the time it runs. | 6.3 s: drop voice `2-left-3-minutes.wav` |
| 3 | 8.7-11.0 | Phone: result | ¡Puntos, rachas y niveles! / Points, streaks and levels! · chips 🏆 +40 puntos · 🔥 Racha de 8 · ⭐ Gota Guardiana | none | 8.8 s: `made_it.wav` |
| 4 | 11.0-15.0 | End card: icon, title, tagline, Google Play badge | as in the store video | 10.0 s: Gotita, cada gota cuenta. ¡Descárgala gratis en Google Play! / Water Saver, every drop counts. Get it free on Google Play! | music |

Layout: 9:16 keeps text out of the Reels safe zones (top ~250 px, bottom ~650 px); 4:5 puts the text column on the
left and the phone on the right. 9:16 has no "Video acelerado" pill (the bubble covers that moment).

## 4. Audio
- **Narrator:** `scripts/gotita/narration.py [promo|ad]` (edge-tts: es-MX-JorgeNeural / es-MX-DaliaNeural +10% rate
  +4 Hz, en-US-AndrewNeural / en-US-EmmaNeural +6% +2 Hz). Output `public/gotita/narration[-ad]-<lang>-<voice>/`,
  lengths in `src/gotita/narration-timings.json`. The configs throw in the Studio if a line no longer fits.
  Source and license note: `public/gotita/NARRATION-SOURCE.txt`.
- **Drop voice and chimes:** sections 2.2 and 2.3. Only the drop's own lines use its voice.
- **Music:** original, `scripts/gotita/music.py` → `public/gotita/music/gotita-theme.wav` (store) and
  `gotita-ad.wav` (ad). Volume 0.32, ducked to 0.1 under every voice. License: `public/gotita/music/LICENSE.txt`.

## 5. Publishing

### 5.1 Google Play rules for the listing video

- It is a **YouTube link**, not an uploaded file: one video, not a playlist or a channel.
- **Public or unlisted.** Not private, not age-restricted, and **embedding allowed**.
- **Ads and monetization off** on that video.
- **Landscape (16:9) is the safe choice:** Play shows it in a landscape player. Put the vertical clips inside a phone frame on a 16:9 background (`#D6EEFA`, the brand light blue).
- It plays muted at first in the store, so the message must work **without sound**: big text on screen (the tagline "Cada gota cuenta 💧 / Every drop counts 💧", the 3 steps).
- Keep it short: 30-60 s. Show the real app (these clips), and follow the claims table in `BRIEF.md` section 5. For example:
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

### 5.2 YouTube upload (one video per language)

For both videos:
- **Unlisted** (or Public).
- **Not made for kids**.
- **Embedding allowed**.
- **No ads**.
- No age restriction.

Then paste each link in the Google Play listing of the same language.

#### Spanish

**Title:** `Gotita: ahorra agua en la ducha | Cada gota cuenta 💧`

**Description:**

```
Gotita mide tu ducha con el micrófono del teléfono, y una gota amiga te dice cuánta agua te queda cada vez que cierras.
Calibra una vez, toca Empezar y báñate como siempre: solo cuenta el tiempo con agua.
Puntos, rachas y 5 niveles para la gota. Sin cuentas, sin publicidad y sin grabar audio.
Para Android. Gratis. Los tiempos y litros son aproximados.
```

#### English

**Title:** `Water Saver: shower tracker | Every drop counts 💧`

**Description:**

```
Water Saver measures your shower with your phone's microphone, and a friendly drop tells you how much water is left every time you turn it off.
Calibrate once, tap Start and shower as usual: it counts only the time the water runs.
Points, streaks and 5 levels for the drop. No accounts, no ads, no audio recorded.
For Android. Free. Times and liters are approximate.
```

### 5.3 Facebook / Instagram ads
- Upload the 9:16 and the 4:5 of the same language and voice to one ad; assign 9:16 to Reels and Stories and 4:5 to
  Feed. Button "Install now" with the Google Play link.
- The ad starts muted: every idea is also on screen.
- Male and female voices can run as an A/B test.

## 6. Decisions taken
Newest first.
- 2026-11-26: ad narrator says "Gotita **la** escucha…" (not "escucha la ducha") so it does not repeat "ducha"
  right after the hook question. The store video keeps "Gotita escucha la ducha…".
- 2026-11-26: 9:16 ad: no "Video acelerado" pill; smaller "3 minutes" bubble that does not cover the drop; 4:5:
  thinking drop centered near the phone. Empty space filled with the bubble, the thinking drop and reward chips.
- 2026-11-26: 15 s Facebook / Instagram ad in 9:16 and 4:5.
- 2026-11-26: video retimed to the voices (40 s → 33.7 s), short gaps between lines; cuts moved to settled screens
  and clip offset of 2 frames fixed (no flicker); `premountFor` on every sequence.
- 2026-11-26: on-screen text "Escucha la ducha y cuenta solo el tiempo con agua".
- 2026-11-26: narrator in male and female voices, both languages, cheerful and continuous.
- 2026-11-26: narrator and original music added; the drop's intro line (`1-intro.wav`) removed.
- 2026-11-26: the app is live: official Google Play badge instead of "Muy pronto en Google Play".

## 7. Pending
- Replace the edge-tts narrator with a licensed voice (Azure AI Speech) or a recorded one before paid ads.
- Confirm the English store title; if it becomes "Water Saver: Shower Tracker", change `copy["en-US"].title` and
  re-render.
