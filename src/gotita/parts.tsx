import React from "react";
import { AbsoluteFill, Img, interpolate, OffthreadVideo, staticFile } from "remotion";
import { useEnter } from "../shared/animation";
import { PlayBadge } from "../shared/PlayBadge";
import { BigText } from "../shared/text";
import { colors, copy, fontFamily, Lang, musicDuckedVolume, musicVolume, officialBadge } from "./config";

/** Pieces shared by the Gotita store video and the social ads. */

export const asset = (p: string) => staticFile(`gotita/${p}`);

/** A screen recording inside the phone. */
export const Clip: React.FC<{ src: string; trimBefore: number; playbackRate?: number }> = ({ src, trimBefore, playbackRate = 1 }) => (
  <OffthreadVideo
    src={src}
    trimBefore={trimBefore}
    playbackRate={playbackRate}
    muted
    style={{ width: "100%", height: "100%", objectFit: "cover" }}
  />
);

/** What the drop is saying, as a speech card (subtitles for muted playback). */
export const DropSays: React.FC<{ text: string; delay: number; scale?: number }> = ({ text, delay, scale = 1 }) => {
  const enter = useEnter(delay, 13);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20 * scale,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
      }}
    >
      <Img src={asset("assets/drop.svg")} style={{ width: 72 * scale }} />
      <div
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 40 * scale,
          color: colors.teal,
          background: colors.card,
          padding: `${18 * scale}px ${30 * scale}px`,
          borderRadius: 28 * scale,
          borderTopLeftRadius: 6 * scale,
          boxShadow: "0 10px 24px rgba(0,76,104,0.12)",
        }}
      >
        “{text}”
      </div>
    </div>
  );
};

/** Closing card: icon, title, tagline, Google Play badge and the trademark line. */
export const EndCard: React.FC<{ lang: Lang; scale?: number; maxWidth?: number; bottom?: number }> = ({
  lang,
  scale = 1,
  maxWidth = 1700,
  bottom = 34,
}) => {
  const icon = useEnter(0, 11);
  const badge = useEnter(18);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 26 * scale }}>
      <Img
        src={asset("assets/icon-512.png")}
        style={{
          width: 220 * scale,
          borderRadius: 52 * scale,
          boxShadow: "0 24px 48px rgba(0,76,104,0.25)",
          transform: `scale(${icon})`,
        }}
      />
      <BigText text={copy[lang].title} fontFamily={fontFamily} color={colors.primary} size={104 * scale} weight={900} delay={6} align="center" maxWidth={maxWidth} />
      <BigText text={copy[lang].tagline} fontFamily={fontFamily} color={colors.teal} size={56 * scale} delay={12} align="center" maxWidth={maxWidth} />
      <div style={{ opacity: badge, marginTop: 10 * scale, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 * scale }}>
        <PlayBadge
          label={copy[lang].store}
          officialBadgeFile={officialBadge[lang]}
          fontFamily={fontFamily}
          height={(officialBadge[lang] ? 140 : 96) * scale}
        />
        <div style={{ fontFamily, fontWeight: 700, fontSize: 32 * scale, color: colors.primary, opacity: 0.75, marginTop: -10 * scale }}>
          {copy[lang].platform}
        </div>
      </div>
      {officialBadge[lang] ? (
        <div
          style={{
            position: "absolute",
            bottom,
            fontFamily,
            fontWeight: 400,
            fontSize: 22 * Math.max(scale, 0.9),
            color: colors.text,
            opacity: 0.6,
            textAlign: "center",
            padding: "0 40px",
          }}
        >
          {copy[lang].trademark}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Music volume per frame: lower while anyone speaks ([start, end] frame ranges). */
export const duckedMusicVolume = (speech: [number, number][]) => (f: number) => {
  const duck = Math.max(
    0,
    ...speech.map(([a, b]) =>
      interpolate(f, [a - 8, a, b, b + 12], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    ),
  );
  return musicVolume - (musicVolume - musicDuckedVolume) * duck;
};
