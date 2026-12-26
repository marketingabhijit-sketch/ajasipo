import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_ASSAMESE, FONT_STACK } from "../fonts";

/**
 * Clean bilingual subtitle block (max 8 words per line, readable with sound off).
 * Respects WhatsApp Status bottom safe zone.
 */
export const StoryCaption: React.FC<{
  assamese: string;
  english: string;
  dark?: boolean;
  delay?: number;
}> = ({ assamese, english, dark = false, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 120 } });

  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        right: 56,
        bottom: 168,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: 12,
        opacity: enter,
        translate: `0px ${interpolate(enter, [0, 1], [22, 0])}px`,
        zIndex: 40,
      }}
    >
      <div
        style={{
          padding: "18px 34px",
          borderRadius: 26,
          backgroundColor: dark ? "rgba(15, 23, 42, 0.92)" : "rgba(255, 255, 255, 0.94)",
          border: dark ? "1.5px solid rgba(255,255,255,0.22)" : "1.5px solid rgba(15,23,42,0.1)",
          boxShadow: "0 18px 50px rgba(15,23,42,0.16)",
          backdropFilter: "blur(12px)",
          maxWidth: 920,
        }}
      >
        <div
          style={{
            fontFamily: FONT_ASSAMESE,
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1.32,
            color: dark ? "#FFFFFF" : "#0F172A",
          }}
        >
          {assamese}
        </div>
        <div
          style={{
            fontFamily: FONT_STACK,
            marginTop: 8,
            fontSize: 28,
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: dark ? "#CBD5E1" : "#475569",
          }}
        >
          {english}
        </div>
      </div>
    </div>
  );
};
