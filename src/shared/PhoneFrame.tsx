import React from "react";

type Props = {
  /** Width of the screen area in px (the bezel is added around it). */
  screenWidth: number;
  /** Screen aspect ratio, width / height. Default: 720x1460 clips. */
  aspect?: number;
  bezel?: number;
  radius?: number;
  bodyColor?: string;
  /** Screen color behind the content (shows if a clip is not ready yet). Use the app's background. */
  screenColor?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
};

/** A plain, brand-neutral phone body. The children fill the screen. */
export const PhoneFrame: React.FC<Props> = ({
  screenWidth,
  aspect = 720 / 1460,
  bezel = 14,
  radius = 58,
  bodyColor = "#1B2328",
  screenColor = "#000",
  style,
  children,
}) => {
  const screenHeight = screenWidth / aspect;
  return (
    <div
      style={{
        position: "relative",
        width: screenWidth + bezel * 2,
        height: screenHeight + bezel * 2,
        borderRadius: radius,
        background: bodyColor,
        padding: bezel,
        boxSizing: "border-box",
        boxShadow:
          "0 40px 80px rgba(0, 60, 90, 0.28), 0 12px 24px rgba(0, 60, 90, 0.18), inset 0 0 0 2px rgba(255,255,255,0.08)",
        ...style,
      }}
    >
      {/* side buttons */}
      <div style={{ position: "absolute", right: -4, top: 170, width: 5, height: 70, borderRadius: 3, background: bodyColor }} />
      <div style={{ position: "absolute", right: -4, top: 260, width: 5, height: 110, borderRadius: 3, background: bodyColor }} />
      <div
        style={{
          position: "relative",
          width: screenWidth,
          height: screenHeight,
          borderRadius: radius - bezel,
          overflow: "hidden",
          background: screenColor,
        }}
      >
        {children}
      </div>
    </div>
  );
};
