import { loadFont } from "@remotion/google-fonts/Nunito";
import narrationTimings from "./narration-timings.json";

export const { fontFamily } = loadFont("normal", {
  weights: ["400", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION = 1020; // 34 s: the picture follows the voices, with short gaps between lines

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
 * Background music (path inside public/). null = no music.
 * Its source and license: public/gotita/music/LICENSE.txt.
 */
export const musicFile: string | null = "gotita/music/gotita-theme.wav";
export const musicVolume = 0.32;
/** Music volume while someone speaks (narrator or drop). */
export const musicDuckedVolume = 0.1;

/** Google's official Play badge per language (path inside public/). null = text pill. */
export const officialBadge: Record<Lang, string | null> = {
  "es-419": "shared/google-play/badge-es-419.png",
  "en-US": "shared/google-play/badge-en-US.png",
};

export const LANGS = ["es-419", "en-US"] as const;
export type Lang = (typeof LANGS)[number];

/**
 * Shot boundaries in frames (storyboard: docs/gotita/video/README.md section 5).
 * Timed to the voices: each narrator line starts about 0.3 s after the previous voice ends.
 */
export const shots = {
  intro: { from: 0, to: 80 }, // 1: drop + name + tagline
  question: { from: 80, to: 150 }, // 2: tour 0-2.3
  calibrate: { from: 150, to: 225 }, // 3: tour 2.3-4.7 (presses Empezar)
  measure: { from: 225, to: 507 }, // 4: tour 4.7-15.6 (sped up to the pause, then 1x)
  result: { from: 507, to: 684 }, // 5: tour 20-25.9
  history: { from: 684, to: 814 }, // 6: tour 28.8-33.1
  privacy: { from: 814, to: 892 }, // 7: welcome 7.1-9.7, the padlock page
  outro: { from: 892, to: 1020 }, // 8: icon + title + store
};

/** What the phone shows, in absolute frames. trimBefore is in source frames (30 fps). */
export const phoneClips: { from: number; to: number; clip: "tour" | "welcome"; trimBefore: number; playbackRate: number }[] = [
  { from: 80, to: 225, clip: "tour", trimBefore: 0, playbackRate: 141 / 145 }, // home → Empezar
  { from: 225, to: 336, clip: "tour", trimBefore: 141, playbackRate: 157 / 111 }, // measuring, up to the pause
  { from: 336, to: 507, clip: "tour", trimBefore: 298, playbackRate: 1 }, // pause (tour 9.93) and water again
  { from: 507, to: 684, clip: "tour", trimBefore: 600, playbackRate: 1 }, // result
  { from: 684, to: 814, clip: "tour", trimBefore: 864, playbackRate: 1 }, // My showers, scrolling
  { from: 814, to: 892, clip: "welcome", trimBefore: 213, playbackRate: 1 }, // privacy promise with the padlock
];

/** Absolute frames for the drop's voice and the chime. */
export const sounds = {
  leftMinutes: 336, // drop voice 2, as the water stops (tour 9.93)
  leftMinutesLen: 70,
  madeItChime: 522, // celebration appears (tour 20.5)
  madeItVoice: 546, // drop voice 5
  madeItVoiceLen: 130,
};

export const VOICES = ["male", "female"] as const;
export type Voice = (typeof VOICES)[number];

/**
 * Narrator lines: public/gotita/narration-<lang>-<voice>/<n>.mp3, made by scripts/gotita/narration.py.
 * Start frame of each line. They sit in the gaps of the drop's voice (336-406 and 522-676).
 */
export const narrationStarts = [12, 84, 154, 228, 414, 688, 817, 895];

/** Frames from each line's start until its speech ends (generated), used to duck the music. */
export const narrationLengths = (lang: Lang, voice: Voice): number[] =>
  (narrationTimings as Record<string, number[]>)[`${lang}-${voice}`];

// Fail loudly in the Studio if a regenerated line no longer fits before the next voice.
{
  const next = [...narrationStarts.slice(1), DURATION];
  next[3] = sounds.leftMinutes;
  next[4] = sounds.madeItVoice;
  for (const key of Object.keys(narrationTimings)) {
    (narrationTimings as Record<string, number[]>)[key].forEach((len, i) => {
      if (narrationStarts[i] + len > next[i]) {
        throw new Error(`Narrator line ${i + 1} (${key}) ends at frame ${narrationStarts[i] + len}, after ${next[i]}`);
      }
    });
  }
}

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
    measure: "Escucha la ducha y cuenta solo el tiempo con agua",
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
