import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

type Props = { background: string; bubble: string };

const BUBBLES = [
  { x: 6, y: 78, r: 220, speed: 0.12 },
  { x: 30, y: 12, r: 120, speed: 0.2 },
  { x: 52, y: 88, r: 160, speed: 0.16 },
  { x: 88, y: 18, r: 260, speed: 0.1 },
  { x: 72, y: 70, r: 90, speed: 0.24 },
];

/** Flat brand background with a few soft circles drifting up slowly. */
export const BubbleBackground: React.FC<Props> = ({ background, bubble }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background, overflow: "hidden" }}>
      {BUBBLES.map((b, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: b.r * 2,
            height: b.r * 2,
            marginLeft: -b.r,
            marginTop: -b.r,
            borderRadius: "50%",
            background: bubble,
            transform: `translateY(${-frame * b.speed}px)`,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
