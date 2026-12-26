import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const Backdrop: React.FC<{ accent?: "blue" | "emerald" | "red" }> = ({
  accent = "blue",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const driftX = interpolate(frame, [0, durationInFrames], [-60, 60]);
  const driftY = Math.sin(frame / 68) * 38;

  const primaryGlow =
    accent === "red"
      ? "rgba(239, 68, 68, 0.28)"
      : accent === "emerald"
        ? "rgba(16, 185, 129, 0.26)"
        : "rgba(37, 99, 235, 0.30)";

  const secondaryGlow =
    accent === "red"
      ? "rgba(245, 158, 11, 0.16)"
      : accent === "emerald"
        ? "rgba(37, 99, 235, 0.20)"
        : "rgba(16, 185, 129, 0.18)";

  return (
    <AbsoluteFill style={{ backgroundColor: "#060912", overflow: "hidden" }}>
      {/* Soft top-down editorial spotlight */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 90% 55% at 50% -8%, rgba(30,64,175,0.28) 0%, rgba(9,13,22,0) 68%)",
        }}
      />

      {/* Fine precision dot-grid (feels sharper & more modern than heavy lines) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(148,163,184,0.16) 1.2px, transparent 1.2px)",
          backgroundSize: "40px 40px",
          opacity: 0.55,
        }}
      />

      {/* Primary drifting aura */}
      <div
        style={{
          position: "absolute",
          width: "1050px",
          height: "1050px",
          borderRadius: "9999px",
          left: "50%",
          top: "12%",
          marginLeft: "-525px",
          translate: `${driftX}px ${driftY}px`,
          background: `radial-gradient(circle, ${primaryGlow} 0%, rgba(6,9,18,0) 66%)`,
          filter: "blur(32px)",
        }}
      />

      {/* Secondary counterweight aura */}
      <div
        style={{
          position: "absolute",
          width: "860px",
          height: "860px",
          borderRadius: "9999px",
          right: "-18%",
          bottom: "-10%",
          translate: `${-driftX * 0.7}px ${-driftY * 0.6}px`,
          background: `radial-gradient(circle, ${secondaryGlow} 0%, rgba(6,9,18,0) 68%)`,
          filter: "blur(36px)",
        }}
      />

      {/* Subtle frame vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at center, transparent 48%, rgba(2,6,23,0.78) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
