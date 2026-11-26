import narrationTimings from "../narration-timings.json";
import { Lang, Voice } from "../config";

/**
 * 15 s social ad (Facebook / Instagram). Same clips, voices and brand as the store video.
 * Hook in the first second, then the measuring (with the drop's voice), the reward and the call to action.
 */
export const AD_DURATION = 450;

/** Meta placements: 9:16 for Reels and Stories, 4:5 for Feed. */
export const AD_FORMATS = {
  "9x16": { width: 1080, height: 1920 },
  "4x5": { width: 1080, height: 1350 },
} as const;
export type AdFormat = keyof typeof AD_FORMATS;
export const AD_FORMAT_IDS = Object.keys(AD_FORMATS) as AdFormat[];

export const adShots = {
  hook: { from: 0, to: 66 }, // "¿Cuánta agua usas en la ducha?" over the Home screen
  measure: { from: 66, to: 262 }, // measuring, sped up to the pause; the drop speaks
  result: { from: 262, to: 330 }, // result + chime, "Points, streaks and levels!"
  end: { from: 330, to: AD_DURATION }, // icon, tagline, Google Play
};

/** What the phone shows (absolute frames). trimBefore = source frame number (see clipFirstFrameOffset). */
export const adPhoneClips: { from: number; to: number; trimBefore: number; playbackRate: number }[] = [
  { from: 0, to: 66, trimBefore: 0, playbackRate: 1 }, // Home
  { from: 66, to: 190, trimBefore: 143, playbackRate: 155 / 124 }, // measuring, up to the pause
  { from: 190, to: 262, trimBefore: 298, playbackRate: 1 }, // paused: the drop speaks
  { from: 262, to: 330, trimBefore: 615, playbackRate: 1 }, // result
];

export const adSounds = {
  leftMinutes: 190, // drop voice 2, as the water stops
  leftMinutesLen: 70,
  chime: 265, // the celebrating drop pops in
};

/** Narrator lines: public/gotita/narration-ad-<lang>-<voice>/<n>.mp3 (scripts/gotita/narration.py ad). */
export const adNarrationStarts = [6, 72, 300];

export const adNarrationLengths = (lang: Lang, voice: Voice): number[] =>
  (narrationTimings as Record<string, number[]>)[`ad-${lang}-${voice}`];

// Fail loudly in the Studio if a regenerated line no longer fits.
{
  const next = [adNarrationStarts[1], adSounds.leftMinutes, AD_DURATION];
  for (const [key, lens] of Object.entries(narrationTimings as Record<string, number[]>)) {
    if (!key.startsWith("ad-")) continue;
    lens.forEach((len, i) => {
      if (adNarrationStarts[i] + len > next[i]) {
        throw new Error(`Ad narrator line ${i + 1} (${key}) ends at frame ${adNarrationStarts[i] + len}, after ${next[i]}`);
      }
    });
  }
}
