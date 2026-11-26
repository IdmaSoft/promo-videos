import React from "react";
import { z } from "zod";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { useEnter, useExit } from "../shared/animation";
import { BubbleBackground } from "../shared/BubbleBackground";
import { PhoneFrame } from "../shared/PhoneFrame";
import { PlayBadge } from "../shared/PlayBadge";
import { BigText, Pill } from "../shared/text";
import {
  colors,
  copy,
  fontFamily,
  Lang,
  LANGS,
  musicDuckedVolume,
  musicFile,
  musicVolume,
  narrationLengths,
  narrationStarts,
  officialBadge,
  shots,
  sounds,
  Voice,
  VOICES,
} from "./config";

export const gotitaSchema = z.object({ lang: z.enum(LANGS), voice: z.enum(VOICES) });
type Props = z.infer<typeof gotitaSchema>;

const asset = (p: string) => staticFile(`gotita/${p}`);
const len = (s: { from: number; to: number }) => s.to - s.from;

// Layout
const SCREEN_W = 420;
const PHONE_W = SCREEN_W + 28;
const PHONE_RIGHT = 190;
const TEXT_LEFT = 150;
const TEXT_W = 1920 - PHONE_RIGHT - PHONE_W - TEXT_LEFT - 110;

/* ---------- Shot 1: the drop, the name, the tagline ---------- */
const Intro: React.FC<{ lang: Lang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const drop = useEnter(0, 9);
  const exit = useExit(len(shots.intro), 10);
  const squash = interpolate(drop, [0.85, 1, 1.1], [1.08, 1, 0.95], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const float = Math.sin(frame / 9) * 6 * drop;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: exit }}>
      <Img
        src={asset("assets/drop.svg")}
        style={{
          width: 230,
          transform: `translateY(${interpolate(drop, [0, 1], [-520, 0]) + float}px) scale(${1 / squash}, ${squash})`,
          transformOrigin: "bottom center",
          filter: "drop-shadow(0 18px 24px rgba(0,76,104,0.25))",
        }}
      />
      <BigText text={copy[lang].name} fontFamily={fontFamily} color={colors.primary} size={150} weight={900} delay={10} align="center" maxWidth={1600} style={{ marginTop: 10 }} />
      <BigText text={copy[lang].tagline} fontFamily={fontFamily} color={colors.teal} size={76} delay={20} align="center" maxWidth={1600} style={{ marginTop: 4 }} />
    </AbsoluteFill>
  );
};

/* ---------- Clips inside the phone (frames relative to the phone Sequence) ---------- */
const Clip: React.FC<{ src: string; trimBefore: number; playbackRate?: number }> = ({ src, trimBefore, playbackRate = 1 }) => (
  <OffthreadVideo
    src={src}
    trimBefore={trimBefore}
    playbackRate={playbackRate}
    muted
    style={{ width: "100%", height: "100%", objectFit: "cover" }}
  />
);

const PhoneStage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const enter = useEnter(0, 16);
  const total = shots.privacy.to - shots.question.from;
  const exit = interpolate(frame, [total - 12, total], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tour = asset(`clips/${lang}-tour.mp4`);
  const welcome = asset(`clips/${lang}-welcome.mp4`);
  const rel = (s: { from: number }) => s.from - shots.question.from;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          right: PHONE_RIGHT,
          top: "50%",
          transform: `translateY(-50%) translateY(${interpolate(enter, [0, 1], [900, 0])}px) rotate(${interpolate(enter, [0, 1], [8, 0])}deg) scale(${interpolate(exit, [0, 1], [0.9, 1])})`,
          opacity: exit,
        }}
      >
        <PhoneFrame screenWidth={SCREEN_W}>
          {/* Shots 2-4: tour 0 → 16.7 in one take (the first 4.7 s slowed a little to fill shots 2-3) */}
          <Sequence from={0} durationInFrames={rel(shots.measure)}>
            <Clip src={tour} trimBefore={0} playbackRate={141 / 150} />
          </Sequence>
          <Sequence from={rel(shots.measure)} durationInFrames={len(shots.measure)}>
            <Clip src={tour} trimBefore={141} />
          </Sequence>
          {/* Shot 5: tour 20 → 26 (result) */}
          <Sequence from={rel(shots.result)} durationInFrames={len(shots.result)}>
            <Clip src={tour} trimBefore={600} />
          </Sequence>
          {/* Shot 6: tour 28.8 → 35.8 (My showers, scrolling) */}
          <Sequence from={rel(shots.history)} durationInFrames={len(shots.history)}>
            <Clip src={tour} trimBefore={864} />
          </Sequence>
          {/* Shot 7: welcome ~6.9 → 9.9, the padlock page, slowed to fill 4 s */}
          <Sequence from={rel(shots.privacy)} durationInFrames={len(shots.privacy)}>
            <Clip src={welcome} trimBefore={207} playbackRate={0.75} />
          </Sequence>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Left column: big text for muted playback ---------- */
const TextColumn: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ justifyContent: "center", paddingLeft: TEXT_LEFT }}>
    <div style={{ width: TEXT_W, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 28 }}>{children}</div>
  </AbsoluteFill>
);

const Caption: React.FC<{ text: string; duration: number; step?: number; lang: Lang; extra?: React.ReactNode }> = ({
  text,
  duration,
  step,
  lang,
  extra,
}) => {
  const exit = useExit(duration);
  return (
    <TextColumn>
      {step ? (
        <div style={{ opacity: exit }}>
          <Pill text={copy[lang].step(step)} fontFamily={fontFamily} color={colors.card} background={colors.primary} />
        </div>
      ) : null}
      <BigText text={text} fontFamily={fontFamily} color={colors.primary} duration={duration} delay={step ? 4 : 0} maxWidth={TEXT_W} />
      <div style={{ opacity: exit }}>{extra}</div>
    </TextColumn>
  );
};

/** What the drop is saying, as a speech card (subtitles for muted playback). */
const DropSays: React.FC<{ text: string; delay: number }> = ({ text, delay }) => {
  const enter = useEnter(delay, 13);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 20,
        opacity: enter,
        transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
      }}
    >
      <Img src={asset("assets/drop.svg")} style={{ width: 72 }} />
      <div
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 40,
          color: colors.teal,
          background: colors.card,
          padding: "18px 30px",
          borderRadius: 28,
          borderTopLeftRadius: 6,
          boxShadow: "0 10px 24px rgba(0,76,104,0.12)",
        }}
      >
        “{text}”
      </div>
    </div>
  );
};

/* ---------- Shot 8: icon, title, store ---------- */
const Outro: React.FC<{ lang: Lang }> = ({ lang }) => {
  const icon = useEnter(0, 11);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 26 }}>
      <Img
        src={asset("assets/icon-512.png")}
        style={{
          width: 220,
          borderRadius: 52,
          boxShadow: "0 24px 48px rgba(0,76,104,0.25)",
          transform: `scale(${icon})`,
        }}
      />
      <BigText text={copy[lang].title} fontFamily={fontFamily} color={colors.primary} size={104} weight={900} delay={6} align="center" maxWidth={1700} />
      <BigText text={copy[lang].tagline} fontFamily={fontFamily} color={colors.teal} size={56} delay={12} align="center" maxWidth={1700} />
      <div style={{ opacity: useEnter(18), marginTop: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <PlayBadge
          label={copy[lang].store}
          officialBadgeFile={officialBadge[lang]}
          fontFamily={fontFamily}
          height={officialBadge[lang] ? 140 : 96}
        />
        <div style={{ fontFamily, fontWeight: 700, fontSize: 32, color: colors.primary, opacity: 0.75, marginTop: -10 }}>
          {copy[lang].platform}
        </div>
      </div>
      {officialBadge[lang] ? (
        <div style={{ position: "absolute", bottom: 34, fontFamily, fontWeight: 400, fontSize: 22, color: colors.text, opacity: 0.6 }}>
          {copy[lang].trademark}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Footnote: React.FC<{ text: string; duration: number }> = ({ text, duration }) => {
  const enter = useEnter(0);
  const exit = useExit(duration);
  return (
    <div
      style={{
        position: "absolute",
        left: TEXT_LEFT,
        bottom: 60,
        fontFamily,
        fontWeight: 700,
        fontSize: 28,
        color: colors.primary,
        opacity: 0.7 * Math.min(enter, exit),
      }}
    >
      {text}
    </div>
  );
};

/* ---------- Music ducking: lower the music while the narrator or the drop speaks ---------- */
const speechRanges = (lang: Lang, voice: Voice): [number, number][] => [
  ...narrationLengths(lang, voice).map((len, i): [number, number] => [narrationStarts[i], narrationStarts[i] + len]),
  [sounds.leftMinutes, sounds.leftMinutes + sounds.leftMinutesLen],
  [sounds.madeItChime, sounds.madeItVoice + sounds.madeItVoiceLen],
];
const musicVolumeAt = (speech: [number, number][]) => (f: number) => {
  const duck = Math.max(
    0,
    ...speech.map(([a, b]) =>
      interpolate(f, [a - 8, a, b, b + 12], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    ),
  );
  return musicVolume - (musicVolume - musicDuckedVolume) * duck;
};

/* ---------- The whole video ---------- */
export const GotitaPromo: React.FC<Props> = ({ lang, voice }) => {
  const c = copy[lang];
  const at = (s: { from: number; to: number }) => ({ from: s.from, durationInFrames: len(s) });
  const shotFrom = (s: { from: number }, abs: number) => abs - s.from;

  return (
    <AbsoluteFill>
      <BubbleBackground background={colors.background} bubble="rgba(255,255,255,0.35)" />

      <Sequence {...at(shots.intro)} name="1 Intro">
        <Intro lang={lang} />
      </Sequence>

      <Sequence from={shots.question.from} durationInFrames={shots.privacy.to - shots.question.from} name="Phone">
        <PhoneStage lang={lang} />
      </Sequence>

      <Sequence {...at(shots.question)} name="2 Question">
        <Caption lang={lang} text={c.question} duration={len(shots.question)} />
      </Sequence>
      <Sequence {...at(shots.calibrate)} name="3 Calibrate">
        <Caption lang={lang} step={1} text={c.calibrate} duration={len(shots.calibrate)} />
      </Sequence>
      <Sequence {...at(shots.measure)} name="4 Measure">
        <Caption
          lang={lang}
          step={2}
          text={c.measure}
          duration={len(shots.measure)}
          extra={
            <div style={{ display: "flex", flexDirection: "column", gap: 28, alignItems: "flex-start" }}>
              <Pill text={c.spedUp} fontFamily={fontFamily} color={colors.teal} background={colors.tealContainer} size={30} delay={14} />
              <DropSays text={c.saysLeft} delay={shotFrom(shots.measure, sounds.leftMinutes)} />
            </div>
          }
        />
      </Sequence>
      <Sequence {...at(shots.result)} name="5 Result">
        <Caption
          lang={lang}
          step={3}
          text={c.result}
          duration={len(shots.result)}
          extra={<DropSays text={c.saysMadeIt} delay={shotFrom(shots.result, sounds.madeItVoice)} />}
        />
      </Sequence>
      <Sequence from={shots.measure.from} durationInFrames={shots.result.to - shots.measure.from} name="Footnote">
        <Footnote text={c.approx} duration={shots.result.to - shots.measure.from} />
      </Sequence>
      <Sequence {...at(shots.history)} name="6 History">
        <Caption lang={lang} text={c.history} duration={len(shots.history)} />
      </Sequence>
      <Sequence {...at(shots.privacy)} name="7 Privacy">
        <Caption lang={lang} text={`🔒 ${c.privacy}`} duration={len(shots.privacy)} />
      </Sequence>

      <Sequence {...at(shots.outro)} name="8 Outro">
        <Outro lang={lang} />
      </Sequence>

      {/* Sound: narrator */}
      {narrationStarts.map((at, i) => (
        <Sequence key={i} from={at} name={`Narrator ${i + 1}`}>
          <Audio src={asset(`narration-${lang}-${voice}/${i + 1}.mp3`)} />
        </Sequence>
      ))}
      {/* Sound: the drop and the chime */}
      <Sequence from={sounds.leftMinutes} name="Voice: 3 minutes left">
        <Audio src={asset(`voice-${lang}/2-left-3-minutes.wav`)} />
      </Sequence>
      <Sequence from={sounds.madeItChime} name="Chime: made it">
        <Audio src={asset("chimes/made_it.wav")} volume={0.8} />
      </Sequence>
      <Sequence from={sounds.madeItVoice} name="Voice: made it">
        <Audio src={asset(`voice-${lang}/5-end-made-it.wav`)} />
      </Sequence>
      {musicFile ? <Audio src={staticFile(musicFile)} volume={musicVolumeAt(speechRanges(lang, voice))} name="Music" /> : null}
    </AbsoluteFill>
  );
};
