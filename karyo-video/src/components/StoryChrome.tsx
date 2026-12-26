import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BadgeCheck } from "lucide-react";
import { FONT_STACK } from "../fonts";

const SEGMENTS = [
  { label: "The Problem", start: 0, end: 240 },
  { label: "Financial Control", start: 240, end: 510 },
  { label: "3-Way Match", start: 510, end: 870 },
  { label: "Bilingual Field App", start: 870, end: 1140 },
  { label: "Book Walkthrough", start: 1140, end: 1350 },
];

export const StoryChrome: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();

  const activeIdx = Math.max(
    0,
    SEGMENTS.findIndex((s) => frame >= s.start && frame < s.end)
  );
  const currentSeg = SEGMENTS[activeIdx === -1 ? SEGMENTS.length - 1 : activeIdx];

  const elapsedSec = Math.floor(frame / 30);
  const mm = String(Math.floor(elapsedSec / 60)).padStart(1, "0");
  const ss = String(elapsedSec % 60).padStart(2, "0");

  if (!isPortrait) {
    // Minimal widescreen editorial corner bar for 16:9
    return (
      <AbsoluteFill style={{ pointerEvents: "none", fontFamily: FONT_STACK, zIndex: 50 }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            padding: "20px 44px 0",
            display: "flex",
            gap: 8,
          }}
        >
          {SEGMENTS.map((seg) => {
            const pct =
              frame >= seg.end
                ? 100
                : frame <= seg.start
                  ? 0
                  : ((frame - seg.start) / (seg.end - seg.start)) * 100;
            return (
              <div
                key={seg.label}
                style={{
                  flex: 1,
                  height: 3.5,
                  borderRadius: 99,
                  backgroundColor: "rgba(255,255,255,0.14)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: "linear-gradient(90deg, #60a5fa 0%, #34d399 100%)",
                    borderRadius: 99,
                  }}
                />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  }

  // Authentic WhatsApp Status / IG Story Chrome for 9:16
  return (
    <AbsoluteFill style={{ pointerEvents: "none", fontFamily: FONT_STACK, zIndex: 50 }}>
      {/* Top gradient scrim for readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 220,
          background:
            "linear-gradient(180deg, rgba(2,6,23,0.88) 0%, rgba(2,6,23,0.35) 60%, rgba(2,6,23,0) 100%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 56,
          left: 34,
          right: 34,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {/* 5-Segment Story Progress Bars */}
        <div style={{ display: "flex", gap: 8 }}>
          {SEGMENTS.map((seg) => {
            const pct =
              frame >= seg.end
                ? 100
                : frame <= seg.start
                  ? 0
                  : ((frame - seg.start) / (seg.end - seg.start)) * 100;
            return (
              <div
                key={seg.label}
                style={{
                  flex: 1,
                  height: 5,
                  borderRadius: 99,
                  backgroundColor: "rgba(255,255,255,0.24)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${pct}%`,
                    backgroundColor: "#ffffff",
                    borderRadius: 99,
                    boxShadow: "0 0 10px rgba(255,255,255,0.5)",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Verified KARYO Story Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* Avatar Ring */}
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 999,
                padding: 3,
                background: "linear-gradient(135deg, #2563eb 0%, #10b981 100%)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: "#090d16",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                  fontWeight: 800,
                  color: "#ffffff",
                }}
              >
                K
              </div>
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 26, fontWeight: 800, color: "#ffffff", letterSpacing: "0.02em" }}>
                  KARYO
                </span>
                <BadgeCheck size={24} color="#3b82f6" fill="#0f172a" />
                <span style={{ fontSize: 21, color: "rgba(226,232,240,0.68)", fontWeight: 500 }}>
                  • {mm}:{ss}
                </span>
              </div>
              <div style={{ fontSize: 20, color: "#93c5fd", fontWeight: 600, marginTop: 2 }}>
                {currentSeg.label}
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.22)",
              fontSize: 18,
              fontWeight: 700,
              color: "#f8fafc",
              letterSpacing: "0.06em",
            }}
          >
            {activeIdx === -1 ? 5 : activeIdx + 1} / 5
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
