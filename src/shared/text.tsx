import React from "react";
import { interpolate } from "remotion";
import { useEnter, useExit } from "./animation";

type BigTextProps = {
  text: string;
  fontFamily: string;
  color: string;
  size?: number;
  weight?: number;
  delay?: number;
  /** Length of the Sequence, to fade out at its end. Omit to stay on screen. */
  duration?: number;
  align?: "left" | "center";
  maxWidth?: number;
  style?: React.CSSProperties;
};

/** Large on-screen text that slides up and fades in. Made to be read with the sound off. */
export const BigText: React.FC<BigTextProps> = ({
  text,
  fontFamily,
  color,
  size = 92,
  weight = 800,
  delay = 0,
  duration,
  align = "left",
  maxWidth = 860,
  style,
}) => {
  const enter = useEnter(delay);
  const exit = useExit(duration ?? Number.MAX_SAFE_INTEGER);
  return (
    <div
      style={{
        fontFamily,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.12,
        letterSpacing: -0.5,
        color,
        textAlign: align,
        maxWidth,
        opacity: Math.min(enter, exit),
        transform: `translateY(${interpolate(enter, [0, 1], [40, 0])}px)`,
        textWrap: "balance",
        ...style,
      } as React.CSSProperties}
    >
      {text}
    </div>
  );
};

type PillProps = {
  text: string;
  fontFamily: string;
  color: string;
  background: string;
  size?: number;
  delay?: number;
  style?: React.CSSProperties;
};

/** Small rounded label (step number, notes). */
export const Pill: React.FC<PillProps> = ({ text, fontFamily, color, background, size = 34, delay = 0, style }) => {
  const enter = useEnter(delay, 12);
  return (
    <div
      style={{
        display: "inline-block",
        fontFamily,
        fontWeight: 800,
        fontSize: size,
        color,
        background,
        padding: `${size * 0.3}px ${size * 0.75}px`,
        borderRadius: size,
        opacity: enter,
        transform: `scale(${interpolate(enter, [0, 1], [0.7, 1])})`,
        transformOrigin: "left center",
        ...style,
      }}
    >
      {text}
    </div>
  );
};
