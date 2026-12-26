import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AlertTriangle, CheckCheck, FileSpreadsheet, FileWarning, MessageCircle } from "lucide-react";
import { FONT_STACK } from "../fonts";

export const Scene1Problem: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterCard1 = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 120 } });
  const enterCard2 = spring({ frame: frame - 24, fps, config: { damping: 13, stiffness: 115 } });
  const enterCard3 = spring({ frame: frame - 40, fps, config: { damping: 14, stiffness: 110 } });
  const headEnter = spring({ frame: frame - 48, fps, config: { damping: 17, stiffness: 105 } });
  const subEnter = spring({ frame: frame - 74, fps, config: { damping: 17, stiffness: 95 } });

  const shake = interpolate(frame, [70, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const j1x = Math.sin(frame * 0.55) * 4 * shake;
  const j1y = Math.cos(frame * 0.43) * 2.5 * shake;
  const j2x = Math.sin(frame * 0.62 + 1.4) * 5 * shake;
  const j2y = Math.cos(frame * 0.48 + 0.9) * 3 * shake;
  const j3x = Math.sin(frame * 0.5 + 2.8) * 3.5 * shake;
  const j3y = Math.cos(frame * 0.57 + 2.0) * 3 * shake;

  const sceneOpacity = interpolate(frame, [215, 240], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pulse = 0.72 + Math.sin(frame * 0.28) * 0.28;

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_STACK,
        opacity: sceneOpacity,
        padding: isPortrait ? "240px 56px 190px" : "96px 110px 72px",
        display: "flex",
        flexDirection: isPortrait ? "column" : "row",
        alignItems: "center",
        justifyContent: isPortrait ? "space-between" : "space-between",
        gap: isPortrait ? 38 : 64,
      }}
    >
      {/* Headline Block */}
      <div
        style={{
          flex: isPortrait ? "none" : "0 0 47%",
          width: isPortrait ? "100%" : undefined,
          textAlign: isPortrait ? "center" : "left",
          display: "flex",
          flexDirection: "column",
          alignItems: isPortrait ? "center" : "flex-start",
          gap: isPortrait ? 28 : 26,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "11px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(239, 68, 68, 0.16)",
            border: "1px solid rgba(248, 113, 113, 0.45)",
            boxShadow: "0 10px 30px rgba(239,68,68,0.18)",
            opacity: interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <AlertTriangle size={22} color="#f87171" />
          <span
            style={{
              fontSize: isPortrait ? 22 : 17,
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#fecaca",
            }}
          >
            Where Money Leaks
          </span>
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: isPortrait ? 82 : 76,
            fontWeight: 800,
            lineHeight: 1.03,
            letterSpacing: "-0.04em",
            color: "#f8fafc",
            opacity: headEnter,
            translate: `0px ${interpolate(headEnter, [0, 1], [38, 0])}px`,
          }}
        >
          Growing projects outgrow{" "}
          <span
            style={{
              background: "linear-gradient(90deg, #f87171 0%, #fb923c 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            WhatsApp &amp; Excel.
          </span>
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: isPortrait ? 34 : 27,
            fontWeight: 500,
            lineHeight: 1.42,
            color: "#94a3b8",
            maxWidth: isPortrait ? 880 : 620,
            opacity: subEnter,
            translate: `0px ${interpolate(subEnter, [0, 1], [24, 0])}px`,
          }}
        >
          Money leaks in the gaps between site teams, suppliers, and office accounts.
        </p>
      </div>

      {/* Realistic Layered Chaos Cards */}
      <div
        style={{
          position: "relative",
          width: isPortrait ? 950 : 770,
          height: isPortrait ? 780 : 640,
          perspective: 1400,
          flexShrink: 0,
        }}
      >
        {/* 1. Authentic WhatsApp Chat Bubble Card */}
        <div
          style={{
            position: "absolute",
            left: isPortrait ? 10 : 6,
            top: isPortrait ? 0 : 20,
            width: isPortrait ? 650 : 490,
            padding: isPortrait ? 30 : 26,
            borderRadius: 28,
            background: "linear-gradient(155deg, rgba(16,42,35,0.94) 0%, rgba(15,23,42,0.95) 100%)",
            border: "1.5px solid rgba(52,211,153,0.38)",
            borderTopColor: "rgba(255,255,255,0.22)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 34px 80px rgba(0,0,0,0.62)",
            scale: interpolate(enterCard1, [0, 1], [0.76, 1]),
            opacity: enterCard1,
            transform: `translate(${j1x}px, ${j1y}px) rotate(-4.5deg) rotateY(8deg)`,
            zIndex: 10,
          }}
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3.5">
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 999,
                  backgroundColor: "#16a34a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <MessageCircle size={25} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: isPortrait ? 24 : 21, fontWeight: 700, color: "#f8fafc" }}>
                  WhatsApp Chat
                </div>
                <div style={{ fontSize: isPortrait ? 18 : 15, color: "#86efac" }}>
                  Site Dispatch Group • 143 unread
                </div>
              </div>
            </div>
            <span
              style={{
                padding: "7px 14px",
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 800,
                backgroundColor: "#ef4444",
                color: "#fff",
                whiteSpace: "nowrap",
                opacity: pulse,
                flexShrink: 0,
              }}
            >
              ! UNTRACKED
            </span>
          </div>
          {/* Actual WA bubble */}
          <div
            style={{
              padding: "16px 20px 12px",
              borderRadius: "4px 20px 20px 20px",
              backgroundColor: "#064e3b",
              border: "1px solid rgba(52,211,153,0.22)",
              fontSize: isPortrait ? 23 : 19,
              color: "#ecfdf5",
              lineHeight: 1.4,
            }}
          >
            &ldquo;Sir truck reached, 42 bags look short… challan photo blurred 📷&rdquo;
            <div className="flex items-center justify-end gap-1.5 mt-2" style={{ fontSize: 15, color: "#a7f3d0" }}>
              <span>10:41 AM</span>
              <CheckCheck size={17} color="#60a5fa" />
            </div>
          </div>
        </div>

        {/* 2. Stamped Missing Challan Card */}
        <div
          style={{
            position: "absolute",
            right: isPortrait ? 0 : 0,
            top: isPortrait ? 265 : 210,
            width: isPortrait ? 600 : 455,
            padding: isPortrait ? 30 : 26,
            borderRadius: 28,
            background: "linear-gradient(160deg, rgba(45,17,24,0.94) 0%, rgba(15,23,42,0.96) 100%)",
            border: "1.5px solid rgba(239,68,68,0.68)",
            borderTopColor: "rgba(252,165,165,0.45)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 38px 90px rgba(239,68,68,0.24)",
            scale: interpolate(enterCard2, [0, 1], [0.76, 1]),
            opacity: enterCard2,
            transform: `translate(${j2x}px, ${j2y}px) rotate(4deg) rotateY(-8deg)`,
            zIndex: 14,
          }}
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3.5">
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  backgroundColor: "rgba(239,68,68,0.22)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <FileWarning size={26} color="#f87171" />
              </div>
              <div>
                <div style={{ fontSize: isPortrait ? 24 : 21, fontWeight: 700, color: "#f8fafc" }}>
                  Missing Challan
                </div>
                <div style={{ fontSize: isPortrait ? 18 : 15, color: "#fca5a5" }}>
                  CH-884 • Proof Not Uploaded
                </div>
              </div>
            </div>
            <span
              style={{
                padding: "7px 14px",
                borderRadius: 10,
                fontSize: 15,
                fontWeight: 800,
                border: "2px solid #ef4444",
                color: "#fca5a5",
                letterSpacing: "0.08em",
                rotate: "-6deg",
                whiteSpace: "nowrap",
                opacity: pulse,
              }}
            >
              BLOCKED
            </span>
          </div>
          <div
            className="flex items-center justify-between"
            style={{
              padding: "14px 18px",
              borderRadius: 14,
              backgroundColor: "rgba(9,13,22,0.7)",
              fontSize: isPortrait ? 21 : 18,
              color: "#e2e8f0",
            }}
          >
            <span>Bill: ₹1,84,080</span>
            <span style={{ color: "#f87171", fontWeight: 800 }}>GRN Missing</span>
          </div>
        </div>

        {/* 3. Broken Excel Sheet Card */}
        <div
          style={{
            position: "absolute",
            left: isPortrait ? 120 : 64,
            bottom: isPortrait ? 10 : 28,
            width: isPortrait ? 680 : 495,
            padding: isPortrait ? 30 : 26,
            borderRadius: 28,
            backgroundColor: "rgba(15,23,42,0.92)",
            border: "1.5px solid rgba(148,163,184,0.3)",
            borderTopColor: "rgba(255,255,255,0.22)",
            backdropFilter: "blur(16px)",
            boxShadow: "0 34px 80px rgba(0,0,0,0.68)",
            scale: interpolate(enterCard3, [0, 1], [0.76, 1]),
            opacity: enterCard3,
            transform: `translate(${j3x}px, ${j3y}px) rotate(-1.5deg) rotateX(6deg)`,
            zIndex: 12,
          }}
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3.5">
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  backgroundColor: "rgba(37,99,235,0.22)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <FileSpreadsheet size={25} color="#60a5fa" />
              </div>
              <div>
                <div style={{ fontSize: isPortrait ? 24 : 21, fontWeight: 700, color: "#f8fafc" }}>
                  Excel Sheet
                </div>
                <div style={{ fontSize: isPortrait ? 18 : 15, color: "#94a3b8" }}>
                  Accounts_FINAL_v7_copy.xlsx
                </div>
              </div>
            </div>
            <span
              style={{
                padding: "7px 14px",
                borderRadius: 999,
                fontSize: 15,
                fontWeight: 800,
                backgroundColor: "#ef4444",
                color: "#fff",
                whiteSpace: "nowrap",
              }}
            >
              #REF!
            </span>
          </div>
          <div
            className="grid grid-cols-3 gap-2.5 tnum"
            style={{ fontSize: isPortrait ? 20 : 16, fontWeight: 600 }}
          >
            <div style={{ background: "rgba(30,41,59,0.85)", padding: 14, borderRadius: 12, color: "#cbd5e1" }}>
              PO: 400
            </div>
            <div style={{ background: "rgba(30,41,59,0.85)", padding: 14, borderRadius: 12, color: "#fde68a" }}>
              GRN: ???
            </div>
            <div
              style={{
                background: "rgba(239,68,68,0.22)",
                border: "1px solid rgba(239,68,68,0.45)",
                padding: 14,
                borderRadius: 12,
                color: "#fca5a5",
              }}
            >
              Leak!
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
