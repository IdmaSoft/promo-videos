import { loadFont } from "@remotion/google-fonts/Nunito";

export const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION = 40 * FPS;

/** Brand colors (docs/gotita/BRIEF.md section 6). */
export const colors = {
  primary: "#004C68",
  primaryContainer: "#C2E8FF",
  teal: "#006A6A",
  tealContainer: "#9CF1F0",
  green: "#3B6939",
  greenContainer: "#BCF0B4",
  background: "#D6EEFA",
  card: "#F7FCFF",
  text: "#171C1F",
};

/**
 * Optional background music (path inside public/). null = no music.
 * Record its source and license in public/gotita/music/LICENSE.txt.
 */
export const musicFile: string | null = null;
export const musicVolume = 0.18;

/** Google's official Play badge per language (path inside public/). null = text pill. */
export const officialBadge: Record<Lang, string | null> = {
  "es-419": "shared/google-play/badge-es-419.png",
  "en-US": "shared/google-play/badge-en-US.png",
};

export const LANGS = ["es-419", "en-US"] as const;
export type Lang = (typeof LANGS)[number];

/** Shot boundaries in frames (docs/gotita/video/README.md section 5). */
export const shots = {
  intro: { from: 0, to: 90 }, // 1: drop + name + tagline
  question: { from: 90, to: 180 }, // 2: tour 0-3
  calibrate: { from: 180, to: 240 }, // 3: tour ~3-4.7
  measure: { from: 240, to: 600 }, // 4: tour 4.7-16.7
  result: { from: 600, to: 780 }, // 5: tour 20-26
  history: { from: 780, to: 990 }, // 6: tour 28.8-35.8
  privacy: { from: 990, to: 1110 }, // 7: welcome, the padlock page
  outro: { from: 1110, to: 1200 }, // 8: icon + title + store
};

/** Absolute frames for sounds. */
export const sounds = {
  intro: 180, // voice 1 at "Empezar"
  leftMinutes: 408, // voice 2 during the pause (tour ~10.3)
  madeItChime: 615, // celebration appears (tour 20.5)
  madeItVoice: 639,
};

type Copy = {
  name: string;
  tagline: string;
  question: string;
  step: (n: number) => string;
  calibrate: string;
  measure: string;
  result: string;
  history: string;
  privacy: string;
  title: string;
  store: string;
  trademark: string;
  platform: string;
  spedUp: string;
  approx: string;
  /** What the drop says (subtitles for muted playback). */
  saysLeft: string;
  saysMadeIt: string;
};

export const copy: Record<Lang, Copy> = {
  "es-419": {
    name: "Gotita",
    tagline: "Cada gota cuenta 💧",
    question: "¿Cuánta agua usas en la ducha?",
    step: (n) => `Paso ${n}`,
    calibrate: "Calibra una vez y toca Empezar",
    measure: "Escucha el agua y cuenta solo el tiempo con agua",
    result: "¡Lo lograste! Puntos, rachas y niveles",
    history: "Mira cuánta agua ahorras",
    privacy: "Sin cuentas. No graba audio.",
    title: "Gotita: ahorra agua",
    store: "Disponible en Google Play",
    trademark: "Google Play y el logotipo de Google Play son marcas de Google LLC.",
    platform: "Gratis · Solo Android por ahora",
    spedUp: "⏩ Video acelerado",
    approx: "Los tiempos y litros son aproximados.",
    saysLeft: "Te quedan 3 minutos de agua.",
    saysMadeIt: "¡Lo lograste, Sofía! Usaste 11.3 litros.",
  },
  "en-US": {
    name: "Water Saver",
    tagline: "Every drop counts 💧",
    question: "How much water does your shower use?",
    step: (n) => `Step ${n}`,
    calibrate: "Calibrate once, then tap Start",
    measure: "It listens to the water and counts only the time it runs",
    result: "You did it! Points, streaks and levels",
    history: "See how much water you save",
    privacy: "No accounts. No audio recorded.",
    // Store title not confirmed yet (BRIEF section 2). Switch to "Water Saver: Shower Tracker" once it is.
    title: "Water Saver: save water",
    store: "Get it on Google Play",
    trademark: "Google Play and the Google Play logo are trademarks of Google LLC.",
    platform: "Free · Android only for now",
    spedUp: "⏩ Sped up",
    approx: "Times and liters are approximate.",
    saysLeft: "You have 3 minutes of water left.",
    saysMadeIt: "You did it, Sophie! You used 11.3 liters.",
  },
};
