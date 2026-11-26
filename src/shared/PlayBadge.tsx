import React from "react";
import { Img, staticFile } from "remotion";

type Props = {
  /** e.g. "Muy pronto en Google Play" / "Coming soon to Google Play". */
  label: string;
  /**
   * Path in public/ to Google's OFFICIAL badge (download it from Google's badge page,
   * do not redraw it). When set, the official badge is shown instead of the text pill.
   */
  officialBadgeFile?: string | null;
  fontFamily: string;
  color?: string;
  background?: string;
  height?: number;
};

/**
 * Store call-to-action. Before the public launch, use the text pill (no Google logo).
 * With the official badge, also show Google's trademark line where the rules require it.
 */
export const PlayBadge: React.FC<Props> = ({
  label,
  officialBadgeFile,
  fontFamily,
  color = "#FFFFFF",
  background = "#171C1F",
  height = 96,
}) => {
  if (officialBadgeFile) {
    return <Img src={staticFile(officialBadgeFile)} style={{ height }} />;
  }
  return (
    <div
      style={{
        height,
        display: "inline-flex",
        alignItems: "center",
        padding: `0 ${height * 0.45}px`,
        borderRadius: height / 2,
        background,
        color,
        fontFamily,
        fontWeight: 800,
        fontSize: height * 0.36,
        whiteSpace: "nowrap",
        boxShadow: "0 10px 24px rgba(0,0,0,0.18)",
      }}
    >
      {label}
    </div>
  );
};
