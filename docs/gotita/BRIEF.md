# Landing page brief: Gotita / Water Saver

Everything a separate landing-page project needs, taken from the Android app's code and store kit
(2026-11-25, version 1.0). Copy this folder (`BRIEF.md` + `assets/`) into the new project.

## 1. The product in one paragraph

An Android app that measures how much water you use in the shower **by listening to the water with the phone's
microphone**. You calibrate your shower once (fill a jug or a bucket), then tap "Measure my shower", leave the phone
in the bathroom and shower as usual. The app counts only the time the water runs (pauses to soap up do not count),
turns it into liters, and a friendly water drop tells you how much water you have left every time you turn it off.
No devices to install, no account, no audio recorded or sent.

## 2. Names (agreed, do not change)

| Where | Spanish | English and other languages |
|---|---|---|
| Brand / product name | **Gotita** | **Water Saver** |
| Full title (store, page title) | **Gotita: ahorra agua** | **Water Saver: Shower Tracker** (recommended, not confirmed yet; current store title "Water Saver: save water") |
| Tagline (the most important phrase) | **Cada gota cuenta 💧** | **Every drop counts 💧** |
| Developer | IdmaSoft (Colombia) | IdmaSoft (Colombia) |

- Spanish speakers see "Gotita"; everyone else sees "Water Saver". The page should follow the visitor's language.
- The project, package and privacy policy keep the name "Water Saver".

## 3. Audience and tone

- **Families and adults**, who use it with their children. Latin America first, but not limited to Colombia.
- Very visual, warm, few words, big emoji, the drop character everywhere. Positive, never preachy or guilt-based.
- Shows water in everyday terms: 1-liter bottles, 10-liter buckets, full bathtubs, water tanker trucks.
- Audience declared in Google Play: **13 and older** (children use it with an adult). Do not market it as a kids' app.

## 4. Copy ready to use

### Hero
- ES: **Gotita** · "Cada gota cuenta 💧" · "Mide tu ducha con el micrófono y ahorra agua con la ayuda de una gota amiga."
- EN: **Water Saver** · "Every drop counts 💧" · "Measure your shower with the mic and save water with a friendly water drop."
- Button: "Descárgala en Google Play" / "Get it on Google Play" (use the official badge, see section 8).

### How it works (3 steps)
| # | ES | EN |
|---|---|---|
| 1 | **Calibra una vez.** Llena una jarra o un balde y la app aprende cuánta agua sale y cómo suena tu ducha. | **Calibrate once.** Fill a jug or a bucket and the app learns how much water comes out and how your shower sounds. |
| 2 | **Mide tu ducha.** Toca "Medir mi ducha" y deja el teléfono en el baño. Cuenta solo el tiempo con agua; funciona con la pantalla apagada. | **Measure your shower.** Tap "Measure my shower" and leave the phone in the bathroom. It counts only the time the water runs, with the screen off. |
| 3 | **Ahorra con la gota.** Cada vez que cierras, la gota te dice cuánta agua te queda. Al final ves los litros y lo que ahorraste. | **Save with the drop.** Every time you turn the water off, the drop tells you how much is left. At the end you see the liters and what you saved. |

### Features
| ES | EN |
|---|---|
| 💬 Una gota que te habla por tu nombre y te guía | 💬 A drop that calls you by your name and guides you |
| ⏱️ Meta en minutos (sugerimos 5) y pitidos cortos al llegar | ⏱️ A goal in minutes (5 suggested) and short chimes |
| 🏆 Puntos, rachas y 5 niveles con accesorios | 🏆 Points, streaks and 5 levels with accessories |
| 🪣 Tu ahorro en botellas, baldes, tinas y carrotanques | 🪣 Your savings in bottles, buckets, bathtubs and tanker trucks |
| 📅 Historial por mes | 📅 History by month |
| 🔔 Recordatorio diario opcional | 🔔 Optional daily reminder |
| 🔒 Sin cuentas, sin publicidad, sin grabar audio | 🔒 No accounts, no ads, no audio recorded |

### The drop's 5 levels (each with an accessory)
| Level | ES | EN | Accessory |
|---|---|---|---|
| 1 | Gotita | Droplet | none |
| 2 | Gota Exploradora | Explorer Drop | cap |
| 3 | Gota Guardiana | Guardian Drop | cape |
| 4 | Gota Heroína | Hero Drop | mask |
| 5 | Gota Leyenda | Legend Drop | crown |

### Privacy block (must match the app and the policy)
- ES: "Uso el micrófono solo para escuchar el agua. No grabo nada y tus duchas quedan en tu teléfono. Si la app falla,
  envía un aviso del error, sin audio ni datos tuyos."
- EN: "I use the microphone only to hear the water. I record nothing and your showers stay on your phone. If the app
  fails, it sends an error report, with no audio or personal data."

### Closing line
- ES: "💡 Las duchas cortas ahorran agua y energía. ¡Cada gota cuenta!"
- EN: "💡 Short showers save water and energy. Every drop counts!"

## 5. Claims: what the page may and may not say

| OK | Not OK |
|---|---|
| "Mide aproximadamente / measures approximately" (the app itself says "Los tiempos y litros son aproximados") | Exact or guaranteed liters; percentages of accuracy |
| "Funciona con la pantalla apagada" | "Funciona en todos los teléfonos" (being validated in the closed test) |
| "No graba ni envía audio" | "Sin internet" (it sends crash reports) |
| "Ahorra agua" | Savings in money (not in 1.0; planned later) |
| Android 8.0 or newer | iPhone (Android only; say "solo Android por ahora") |
| Free | Ratings or download counts (none yet) |

No health or medical claims, and no claims about other brands.

## 6. Brand

**Colors** (from the app theme, light mode):
| Token | Hex | Use |
|---|---|---|
| Water blue (primary) | `#004C68` | Headings, main buttons |
| Water blue container | `#C2E8FF` | Soft cards |
| Teal | `#006A6A` / container `#9CF1F0` | The guide card ("Te quedan") |
| Leaf green | `#3B6939` / container `#BCF0B4` | Success ("Agua corriendo", "dentro de la meta") |
| Background | `#D6EEFA` | Page background |
| Card | `#F7FCFF` | Cards |
| Text | `#171C1F` | Body text |
| Drop gradient | `#8FDBFF` to `#2E9BD6`, outline `#1B6C99` | The mascot |
| Icon background gradient | `#00658A` to `#004C68` | App icon |

Dark mode (optional): primary `#7BD0FF`, background `#0F1417`, card `#1B252B`, text `#DEE3E7`.

**Font:** **Nunito** (Google Fonts, weights 400-800). In Next.js: `next/font/google`.
**Shapes:** big rounded corners (24-32 px), pill buttons, soft shadows, lots of air.

## 7. Assets (`assets/`)

| File | What it is |
|---|---|
| `drop.svg` | The drop character alone, transparent, vector (same shapes as the app icon) |
| `icon.svg` | The app icon as vector (drop on the blue rounded square) |
| `icon-512.png` | The app icon as uploaded to Google Play |
| `feature-1-es-419-b.png`, `feature-1-en-US.png` | Store feature graphics (1024x500): good for Open Graph / social preview |
| `screenshots/es-419-1..6.png`, `screenshots/en-US-1..6.png` | Real app screenshots (720x1440), demo data, name "Sofía" |

Screenshots, in order:
1. Home: "Buenos días, Sofía", the Guardian drop with cape under the shower, 312 L saved ≈ 2 bathtubs, "Medir mi ducha", streak and points.
2. Measuring: 4.9 L of 14 L, "Agua corriendo", "Te quedan 3:10", time with water and paused time.
3. Result: "¡Bien hecho, Sofía!", 11.3 L within the 14 L goal, +39 points, streak of 8.
4. My showers: saved 68.7 L ≈ 7 buckets, month summary, list of showers.
5. Before measuring: "Tu agua de hoy: 5:00", "Cada que cierres, te diré cuánta te queda", "Empezar".
6. Welcome: the privacy promise with the drop and a padlock.

Best hero picks: 1 (Home) and 3 (Result). Show them inside a phone frame.

For a promo video: `video/README.md` (screen recordings of the real app, the drop's voice, the chimes and the Google Play video rules).

## 8. Links and legal

| What | Value |
|---|---|
| Google Play (after the public launch) | `https://play.google.com/store/apps/details?id=com.idmasoft.watersaver` |
| Closed test (now, only invited testers) | `https://play.google.com/apps/testing/com.idmasoft.watersaver` |
| Privacy policy (es + en) | `https://idmasoft.github.io/privacy-policy/water-saver/` |
| Contact | `idmasoft.dev@gmail.com` |
| Developer site | `https://idmasoft.com` |

- **Google Play badge:** download the official one from Google's badge page, in Spanish and English; follow its rules
  (do not change colors, keep the clear space, add "Google Play y el logotipo de Google Play son marcas de Google LLC.").
- Until the public launch, the button should not link to the store page (it is not visible to the public); use
  "Muy pronto en Google Play" / "Coming soon to Google Play", or a sign-up for the test.
- Footer: "© 2026 IdmaSoft", the privacy link and the contact email.

## 9. SEO and sharing

- ES title: "Gotita: ahorra agua en la ducha | Cada gota cuenta"
- ES description: "App para Android que mide tu ducha con el micrófono, cuenta los litros y te ayuda a ahorrar agua con una gota amiga. Gratis, sin cuentas y sin grabar audio."
- EN title: "Water Saver: shower tracker | Every drop counts"
- EN description: "Android app that measures your shower with the microphone, counts the liters and helps you save water with a friendly drop. Free, no accounts, no audio recorded."
- Keywords: ahorrar agua, ducha, temporizador de ducha, cuidar el agua, hábitos en familia / save water, shower timer, shower tracker, water saving.
- Open Graph image: the feature graphic of each language. Favicon: `icon.svg`.
- `lang` per page (`es`, `en`) with `hreflang` links between them.

## 10. Technical suggestion

A static site is enough: one page per language, no server or database. With Next.js, use static export
(`output: "export"`) and deploy to Vercel. Keep it light (it will be opened from phones and from ads). Analytics on
the landing page are a separate decision from the app (the app has none); if added, the privacy policy of the page
must say so.
