import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/** 0 → 1 spring that starts at `delay` frames (relative to the current Sequence). */
export const useEnter = (delay = 0, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

/** 1 → 0 fade over the last `frames` frames of a Sequence of length `duration`. */
export const useExit = (duration: number, frames = 8) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [duration - frames, duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};
