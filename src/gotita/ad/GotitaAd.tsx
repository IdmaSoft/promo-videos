import React from "react";
import { z } from "zod";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { useEnter, useExit } from "../../shared/animation";
import { BubbleBackground } from "../../shared/BubbleBackground";
import { PhoneFrame } from "../../shared/PhoneFrame";
import { BigText, Pill } from "../../shared/text";
import { clipFirstFrameOffset, colors, copy, fontFamily, Lang, LANGS, VOICES } from "../config";
import { asset, Clip, DropSays, duckedMusicVolume, EndCard } from "../parts";
import { adNarrationLengths, adNarrationStarts, adPhoneClips, adShots, adSounds, AdFormat } from "./config";

export const gotitaAdSchema = z.object({
  lang: z.enum(LANGS),
  voice: z.enum(VOICES),
  format: z.enum(["9x16", "4x5"]),
});
type Props = z.infer<typeof gotitaAdSchema>;

const len = (s: { from: number; to: number }) => s.to - s.from;
const AD_MUSIC = "gotita/music/gotita-ad.wav";
const CLIP_ASPECT = 720 / 1460;
const BEZEL = 14;

type Rect = { left: number; top: number; width: number; height: number };

/** The phone's outer box for a screen width and position. */
const phoneRect = (screenWidth: number, left: number, top: number): Rect => ({
  left,
  top,
  width: screenWidth + BEZEL * 2,
  height: screenWidth / CLIP_ASPECT + BEZEL * 2,
});

/**
 * Layouts.
 * 9:16 (Reels/Stories): text on top, a big phone right under it; the drop's words, the "sped up" seal,
 *   the thinking drop and the reward chips sit on and around the phone. Text and logos stay out of the
 *   zones that Reels/Stories cover (top ~250 px, bottom ~650 px).
 * 4:5 (Feed): text column on the left, phone on the right; extras go under the text.
 */
type Layout = {
  text: React.CSSProperties; // the text block's box
  align: "left" | "center";
  textSize: number;
  textWidth: number;
  screenWidth: number;
  phone: Rect;
  aroundPhone: boolean; // extras placed on/around the phone (9:16) or under the text (4:5)
  ui: number; // scale for pills, bubbles, chips and footnote
  end: { box: React.CSSProperties; scale: number; maxWidth: number; bottom: number };
};

const LAYOUTS: Record<AdFormat, Layout> = {
  "9x16": {
    text: { top: 230, left: 70, right: 70, height: 340, alignItems: "center", justifyContent: "center" },
    align: "center",
    textSize: 80,
    textWidth: 940,
    screenWidth: 470,
    phone: phoneRect(470, (1080 - (470 + BEZEL * 2)) / 2, 600),
    aroundPhone: true,
    ui: 1,
    end: { box: { top: 200, left: 0, right: 0, height: 1060 }, scale: 1, maxWidth: 960, bottom: 20 },
  },
  "4x5": {
    text: { top: 0, bottom: 0, left: 64, width: 490, alignItems: "flex-start", justifyContent: "center" },
    align: "left",
    textSize: 64,
    textWidth: 490,
    screenWidth: 400,
    phone: phoneRect(400, 1080 - 70 - (400 + BEZEL * 2), Math.round((1350 - (400 / CLIP_ASPECT + BEZEL * 2)) / 2)),
    aroundPhone: false,
    ui: 0.72,
    end: { box: { top: 0, left: 0, right: 0, bottom: 0 }, scale: 0.8, maxWidth: 960, bottom: 30 },
  },
};

/* ---------- Text ---------- */

/** Shot text: big line plus optional extras under it. The hook is already visible on the first frame. */
const AdCaption: React.FC<{ layout: Layout; text: string; duration: number; instant?: boolean; extra?: React.ReactNode }> = ({
  layout,
  text,
  duration,
  instant,
  extra,
}) => {
  const exit = useExit(duration);
  return (
    <div style={{ position: "absolute", display: "flex", flexDirection: "column", gap: 22, ...layout.text }}>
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
      {extra ? (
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
      ) : null}
    </div>
  );
};

const Footnote: React.FC<{ text: string; ui: number }> = ({ text, ui }) => (
  <div style={{ fontFamily, fontWeight: 700, fontSize: 26 * ui + 4, color: colors.primary, opacity: 0.7 }}>{text}</div>
);

/** Fades out with its Sequence; positions a piece absolutely (or leaves it in the flow). */
const Placed: React.FC<{ at?: React.CSSProperties; duration: number; children: React.ReactNode }> = ({ at, duration, children }) => {
  const exit = useExit(duration);
  return <div style={{ ...(at ? { position: "absolute", ...at } : {}), opacity: exit }}>{children}</div>;
};

/* ---------- Pieces on and around the phone ---------- */

/** Comic speech bubble whose tail points left, at the drop on the phone's screen. */
const SpeechBubble: React.FC<{ text: string; delay: number; maxWidth: number; size: number }> = ({ text, delay, maxWidth, size }) => {
  const enter = useEnter(delay, 12);
  return (
    <div
      style={{
        position: "relative",
        maxWidth,
        fontFamily,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.2,
        color: colors.teal,
        background: colors.card,
        padding: `${size * 0.5}px ${size * 0.7}px`,
        borderRadius: size * 0.8,
        boxShadow: "0 14px 30px rgba(0,76,104,0.22)",
        opacity: enter,
        transform: `scale(${interpolate(enter, [0, 1], [0.6, 1])})`,
        transformOrigin: "left center",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: -size * 0.45,
          top: "50%",
          width: size,
          height: size,
          marginTop: -size / 2,
          background: colors.card,
          transform: "rotate(45deg) skew(12deg, 12deg)",
          borderRadius: 6,
        }}
      />
      <span style={{ position: "relative" }}>“{text}”</span>
    </div>
  );
};

/** The brand's drop, thinking, with question marks popping up. Visible on the first frame. */
const ThinkingDrop: React.FC<{ width: number }> = ({ width }) => {
  const frame = useCurrentFrame();
  const enter = useEnter(-12, 10);
  const marks = [
    { delay: -12, x: 0.78, y: -0.12, size: 0.42, rot: 12 },
    { delay: 8, x: 1.08, y: -0.36, size: 0.32, rot: -8 },
    { delay: 20, x: 0.5, y: -0.42, size: 0.26, rot: 18 },
  ];
  return (
    <div style={{ position: "relative", width, height: width * 1.25, marginTop: width * 0.45, transform: `scale(${enter})`, transformOrigin: "bottom center" }}>
      <Img
        src={asset("assets/drop.svg")}
        style={{
          width,
          transform: `rotate(${Math.sin(frame / 8) * 6}deg)`,
          transformOrigin: "bottom center",
          filter: "drop-shadow(0 14px 18px rgba(0,76,104,0.25))",
        }}
      />
      {marks.map((m, i) => (
        <Mark key={i} {...m} width={width} />
      ))}
    </div>
  );
};

const Mark: React.FC<{ delay: number; x: number; y: number; size: number; rot: number; width: number }> = ({ delay, x, y, size, rot, width }) => {
  const frame = useCurrentFrame();
  const pop = useEnter(delay, 9);
  return (
    <div
      style={{
        position: "absolute",
        left: width * x,
        top: width * y + Math.sin((frame + delay * 3) / 7) * 5,
        fontFamily,
        fontWeight: 900,
        fontSize: width * size,
        color: colors.primary,
        opacity: pop,
        transform: `scale(${pop}) rotate(${rot}deg)`,
      }}
    >
      ?
    </div>
  );
};

/** A reward chip that pops in. */
const Chip: React.FC<{ text: string; delay: number; size: number }> = ({ text, delay, size }) => {
  const pop = useEnter(delay, 10);
  return (
    <div
      style={{
        display: "inline-block",
        fontFamily,
        fontWeight: 800,
        fontSize: size,
        color: colors.primary,
        background: colors.card,
        padding: `${size * 0.35}px ${size * 0.7}px`,
        borderRadius: size,
        whiteSpace: "nowrap",
        boxShadow: "0 12px 26px rgba(0,76,104,0.2)",
        opacity: pop,
        transform: `scale(${interpolate(pop, [0, 1], [0.4, 1])})`,
      }}
    >
      {text}
    </div>
  );
};

/* ---------- The phone ---------- */

const AdPhone: React.FC<{ lang: Lang; layout: Layout }> = ({ lang, layout }) => {
  const frame = useCurrentFrame();
  const enter = useEnter(-10, 16); // already in place on the first frame (it is the ad's thumbnail)
  const total = adShots.result.to;
  const exit = interpolate(frame, [total - 10, total], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const { left, top } = layout.phone;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        transform: `translateY(${interpolate(enter, [0, 1], [300, 0])}px) scale(${interpolate(exit, [0, 1], [0.9, 1])})`,
        opacity: exit,
      }}
    >
      <PhoneFrame screenWidth={layout.screenWidth} bezel={BEZEL} screenColor={colors.background}>
        {adPhoneClips.map((c, i) => (
          <Sequence key={i} from={c.from} durationInFrames={c.to - c.from} premountFor={30}>
            <Clip src={asset(`clips/${lang}-tour.mp4`)} trimBefore={c.trimBefore + clipFirstFrameOffset} playbackRate={c.playbackRate} />
          </Sequence>
        ))}
      </PhoneFrame>
    </div>
  );
};

/* ---------- The ad ---------- */

export const GotitaAd: React.FC<Props> = ({ lang, voice, format }) => {
  const c = copy[lang];
  const L = LAYOUTS[format];
  const P = L.phone;
  const at = (s: { from: number; to: number }) => ({ from: s.from, durationInFrames: len(s) });
  const speech: [number, number][] = [
    ...adNarrationLengths(lang, voice).map((l, i): [number, number] => [adNarrationStarts[i], adNarrationStarts[i] + l]),
    [adSounds.leftMinutes, adSounds.leftMinutes + adSounds.leftMinutesLen],
  ];
  const dropSpeaks = adSounds.leftMinutes - adShots.measure.from;
  const bubbleLeft = P.left + P.width * 0.68;

  return (
    <AbsoluteFill>
      <BubbleBackground background={colors.background} bubble="rgba(255,255,255,0.35)" />

      <Sequence from={0} durationInFrames={adShots.result.to} name="Phone">
        <AdPhone lang={lang} layout={L} />
      </Sequence>

      {/* 1: hook, with the drop thinking */}
      <Sequence {...at(adShots.hook)} name="1 Hook">
        <AdCaption
          layout={L}
          text={c.question}
          duration={len(adShots.hook)}
          instant
          extra={
            L.aroundPhone ? undefined : (
              <div style={{ alignSelf: "stretch", display: "flex", justifyContent: "center", paddingLeft: 140 }}>
                <ThinkingDrop width={150} />
              </div>
            )
          }
        />
        {L.aroundPhone ? (
          <Placed at={{ left: 46, top: P.top + 250 }} duration={len(adShots.hook)}>
            <ThinkingDrop width={190} />
          </Placed>
        ) : null}
      </Sequence>

      {/* 2: measuring; the drop speaks when the water stops */}
      <Sequence {...at(adShots.measure)} name="2 Measure">
        <AdCaption
          layout={L}
          text={c.measure}
          duration={len(adShots.measure)}
          extra={
            L.aroundPhone ? (
              <Footnote text={c.approx} ui={L.ui} />
            ) : (
              <>
                <Pill text={c.spedUp} fontFamily={fontFamily} color={colors.teal} background={colors.tealContainer} size={34 * L.ui} delay={10} />
                <DropSays text={c.saysLeft} delay={dropSpeaks} scale={L.ui} />
                <Footnote text={c.approx} ui={L.ui} />
              </>
            )
          }
        />
        {L.aroundPhone ? (
          <>
            <Placed at={{ left: bubbleLeft, top: P.top + 70 }} duration={len(adShots.measure)}>
              <SpeechBubble text={c.saysLeft} delay={dropSpeaks} maxWidth={1080 - bubbleLeft - 24} size={31} />
            </Placed>
          </>
        ) : null}
      </Sequence>

      {/* 3: result, with the reward chips */}
      <Sequence {...at(adShots.result)} name="3 Result">
        <AdCaption
          layout={L}
          text={c.adResult}
          duration={len(adShots.result)}
          extra={
            <>
              <Footnote text={c.approx} ui={L.ui} />
              {L.aroundPhone
                ? null
                : c.adRewards.map((r, i) => <Chip key={i} text={r} delay={4 + i * 8} size={46 * L.ui} />)}
            </>
          }
        />
        {L.aroundPhone
          ? [
              // beside the drop and the streak line, never over the liters
              { left: P.left - 150, top: P.top + 140 },
              { right: 24, top: P.top + 200 },
              { left: P.left - 150, top: P.top + 610 },
            ].map((pos, i) => (
              <Placed key={i} at={pos} duration={len(adShots.result)}>
                <Chip text={c.adRewards[i]} delay={4 + i * 8} size={40} />
              </Placed>
            ))
          : null}
      </Sequence>

      {/* 4: end card */}
      <Sequence {...at(adShots.end)} name="4 End card">
        <div style={{ position: "absolute", ...L.end.box }}>
          <EndCard lang={lang} scale={L.end.scale} maxWidth={L.end.maxWidth} bottom={L.end.bottom} />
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
