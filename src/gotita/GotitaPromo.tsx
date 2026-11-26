import React from "react";
import { z } from "zod";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { useEnter, useExit } from "../shared/animation";
import { BubbleBackground } from "../shared/BubbleBackground";
import { PhoneFrame } from "../shared/PhoneFrame";
import { BigText, Pill } from "../shared/text";
import {
  clipFirstFrameOffset,
  colors,
  copy,
  fontFamily,
  Lang,
  LANGS,
  musicFile,
  narrationLengths,
  narrationStarts,
  phoneClips,
  shots,
  sounds,
  Voice,
  VOICES,
} from "./config";
import { asset, Clip, DropSays, duckedMusicVolume, EndCard } from "./parts";

export const gotitaSchema = z.object({ lang: z.enum(LANGS), voice: z.enum(VOICES) });
type Props = z.infer<typeof gotitaSchema>;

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

/* ---------- The phone, with the clips (frames relative to the phone Sequence) ---------- */
const PhoneStage: React.FC<{ lang: Lang }> = ({ lang }) => {
  const frame = useCurrentFrame();
  const enter = useEnter(0, 16);
  const total = shots.privacy.to - shots.question.from;
  const exit = interpolate(frame, [total - 12, total], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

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
        <PhoneFrame screenWidth={SCREEN_W} screenColor={colors.background}>
          {phoneClips.map((c, i) => (
            // premountFor: load and seek each clip 1 s early, so the preview does not flash at the cuts
            <Sequence key={i} from={c.from - shots.question.from} durationInFrames={c.to - c.from} premountFor={30}>
              <Clip src={asset(`clips/${lang}-${c.clip}.mp4`)} trimBefore={c.trimBefore + clipFirstFrameOffset} playbackRate={c.playbackRate} />
            </Sequence>
          ))}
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
        <EndCard lang={lang} />
      </Sequence>

      {/* Sound: narrator */}
      {narrationStarts.map((at, i) => (
        <Sequence key={i} from={at} name={`Narrator ${i + 1}`} premountFor={30}>
          <Audio src={asset(`narration-${lang}-${voice}/${i + 1}.mp3`)} />
        </Sequence>
      ))}
      {/* Sound: the drop and the chime */}
      <Sequence from={sounds.leftMinutes} name="Voice: 3 minutes left" premountFor={30}>
        <Audio src={asset(`voice-${lang}/2-left-3-minutes.wav`)} />
      </Sequence>
      <Sequence from={sounds.madeItChime} name="Chime: made it" premountFor={30}>
        <Audio src={asset("chimes/made_it.wav")} volume={0.8} />
      </Sequence>
      <Sequence from={sounds.madeItVoice} name="Voice: made it" premountFor={30}>
        <Audio src={asset(`voice-${lang}/5-end-made-it.wav`)} />
      </Sequence>
      {musicFile ? <Audio src={staticFile(musicFile)} volume={duckedMusicVolume(speechRanges(lang, voice))} name="Music" /> : null}
    </AbsoluteFill>
  );
};
