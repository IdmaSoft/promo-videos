import React from "react";
import { z } from "zod";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { useEnter, useExit } from "../../shared/animation";
import { BubbleBackground } from "../../shared/BubbleBackground";
import { PhoneFrame } from "../../shared/PhoneFrame";
import { BigText, Pill } from "../../shared/text";
import { clipFirstFrameOffset, colors, copy, fontFamily, Lang, LANGS, VOICES } from "../config";
import { asset, Clip, DropSays, duckedMusicVolume, EndCard } from "../parts";
import {
  adNarrationLengths,
  adNarrationStarts,
  adPhoneClips,
  adShots,
  adSounds,
  AdFormat,
} from "./config";

export const gotitaAdSchema = z.object({
  lang: z.enum(LANGS),
  voice: z.enum(VOICES),
  format: z.enum(["9x16", "4x5"]),
});
type Props = z.infer<typeof gotitaAdSchema>;

const len = (s: { from: number; to: number }) => s.to - s.from;
const AD_MUSIC = "gotita/music/gotita-ad.wav";

/**
 * Layouts. 9:16 stacks the text over the phone and keeps text and logos out of the zones that
 * Reels/Stories cover (top ~250 px, bottom ~650 px). 4:5 (Feed) puts the text beside the phone.
 */
type Layout = {
  text: React.CSSProperties; // the text block's box
  align: "left" | "center";
  textSize: number;
  textWidth: number;
  phone: React.CSSProperties; // where the phone sits
  screenWidth: number;
  ui: number; // scale for pills, bubble and footnote
  end: { box: React.CSSProperties; scale: number; maxWidth: number; bottom: number };
};

const LAYOUTS: Record<AdFormat, Layout> = {
  "9x16": {
    text: { top: 230, left: 70, right: 70, height: 520, alignItems: "center", justifyContent: "flex-start" },
    align: "center",
    textSize: 80,
    textWidth: 940,
    phone: { top: 775, left: 0, right: 0, display: "flex", justifyContent: "center" },
    screenWidth: 420,
    ui: 0.85,
    end: { box: { top: 200, left: 0, right: 0, height: 1060 }, scale: 1, maxWidth: 960, bottom: 20 },
  },
  "4x5": {
    text: { top: 0, bottom: 0, left: 64, width: 500, alignItems: "flex-start", justifyContent: "center" },
    align: "left",
    textSize: 64,
    textWidth: 500,
    phone: { top: 0, bottom: 0, right: 70, display: "flex", alignItems: "center" },
    screenWidth: 400,
    ui: 0.72,
    end: { box: { top: 0, left: 0, right: 0, bottom: 0 }, scale: 0.8, maxWidth: 960, bottom: 30 },
  },
};

const TextBlock: React.FC<{ layout: Layout; children: React.ReactNode }> = ({ layout, children }) => (
  <div style={{ position: "absolute", display: "flex", flexDirection: "column", gap: 22, ...layout.text }}>{children}</div>
);

/** Shot text: big line, optional extras (pill, the drop's words, footnote). The hook shows at once. */
const AdCaption: React.FC<{ layout: Layout; text: string; duration: number; instant?: boolean; extra?: React.ReactNode }> = ({
  layout,
  text,
  duration,
  instant,
  extra,
}) => {
  const exit = useExit(duration);
  return (
    <TextBlock layout={layout}>
      <BigText
        text={text}
        fontFamily={fontFamily}
        color={colors.primary}
        size={layout.textSize}
        align={layout.align}
        maxWidth={layout.textWidth}
        delay={instant ? -14 : 0}
        duration={duration}
      />
      <div
        style={{
          opacity: exit,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          alignItems: layout.align === "center" ? "center" : "flex-start",
        }}
      >
        {extra}
      </div>
    </TextBlock>
  );
};

const AdPhone: React.FC<{ lang: Lang; layout: Layout }> = ({ lang, layout }) => {
  const frame = useCurrentFrame();
  const enter = useEnter(-10, 16); // already in place on the first frame (it is the ad's thumbnail)
  const total = adShots.result.to;
  const exit = interpolate(frame, [total - 10, total], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", ...layout.phone }}>
      <div
        style={{
          transform: `translateY(${interpolate(enter, [0, 1], [300, 0])}px) scale(${interpolate(exit, [0, 1], [0.9, 1])})`,
          opacity: exit,
        }}
      >
        <PhoneFrame screenWidth={layout.screenWidth} screenColor={colors.background}>
          {adPhoneClips.map((c, i) => (
            <Sequence key={i} from={c.from} durationInFrames={c.to - c.from} premountFor={30}>
              <Clip src={asset(`clips/${lang}-tour.mp4`)} trimBefore={c.trimBefore + clipFirstFrameOffset} playbackRate={c.playbackRate} />
            </Sequence>
          ))}
        </PhoneFrame>
      </div>
    </div>
  );
};

export const GotitaAd: React.FC<Props> = ({ lang, voice, format }) => {
  const c = copy[lang];
  const layout = LAYOUTS[format];
  const at = (s: { from: number; to: number }) => ({ from: s.from, durationInFrames: len(s) });
  const speech: [number, number][] = [
    ...adNarrationLengths(lang, voice).map((l, i): [number, number] => [adNarrationStarts[i], adNarrationStarts[i] + l]),
    [adSounds.leftMinutes, adSounds.leftMinutes + adSounds.leftMinutesLen],
  ];
  const footnote = (
    <div style={{ fontFamily, fontWeight: 700, fontSize: 26 * layout.ui + 4, color: colors.primary, opacity: 0.7 }}>{c.approx}</div>
  );

  return (
    <AbsoluteFill>
      <BubbleBackground background={colors.background} bubble="rgba(255,255,255,0.35)" />

      <Sequence from={0} durationInFrames={adShots.result.to} name="Phone">
        <AdPhone lang={lang} layout={layout} />
      </Sequence>

      <Sequence {...at(adShots.hook)} name="1 Hook">
        <AdCaption layout={layout} text={c.question} duration={len(adShots.hook)} instant />
      </Sequence>
      <Sequence {...at(adShots.measure)} name="2 Measure">
        <AdCaption
          layout={layout}
          text={c.measure}
          duration={len(adShots.measure)}
          extra={
            <>
              <Pill text={c.spedUp} fontFamily={fontFamily} color={colors.teal} background={colors.tealContainer} size={34 * layout.ui} delay={10} />
              <DropSays text={c.saysLeft} delay={adSounds.leftMinutes - adShots.measure.from} scale={layout.ui} />
              {footnote}
            </>
          }
        />
      </Sequence>
      <Sequence {...at(adShots.result)} name="3 Result">
        <AdCaption layout={layout} text={c.adResult} duration={len(adShots.result)} extra={footnote} />
      </Sequence>

      <Sequence {...at(adShots.end)} name="4 End card">
        <div style={{ position: "absolute", ...layout.end.box }}>
          <EndCard lang={lang} scale={layout.end.scale} maxWidth={layout.end.maxWidth} bottom={layout.end.bottom} />
        </div>
      </Sequence>

      {/* Sound */}
      {adNarrationStarts.map((from, i) => (
        <Sequence key={i} from={from} name={`Narrator ${i + 1}`} premountFor={30}>
          <Audio src={asset(`narration-ad-${lang}-${voice}/${i + 1}.mp3`)} />
        </Sequence>
      ))}
      <Sequence from={adSounds.leftMinutes} name="Voice: 3 minutes left" premountFor={30}>
        <Audio src={asset(`voice-${lang}/2-left-3-minutes.wav`)} />
      </Sequence>
      <Sequence from={adSounds.chime} name="Chime: made it" premountFor={30}>
        <Audio src={asset("chimes/made_it.wav")} volume={0.8} />
      </Sequence>
      <Audio src={staticFile(AD_MUSIC)} volume={duckedMusicVolume(speech)} name="Music" />
    </AbsoluteFill>
  );
};
