import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CalendarCheck, Phone } from "lucide-react";
import { KaryoLogo } from "../components/KaryoLogo";
import { FONT_STACK } from "../fonts";

export const Scene5CTA: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoEnter = spring({ frame, fps, config: { damping: 14, stiffness: 95 } });
  const tagEnter = spring({ frame: frame - 22, fps, config: { damping: 18, stiffness: 100 } });
  const rolesEnter = spring({ frame: frame - 44, fps, config: { damping: 16, stiffness: 105 } });
  const ctaEnter = spring({ frame: frame - 66, fps, config: { damping: 14, stiffness: 110 } });

  const ring1 = (frame % 90) / 90;
  const ring2 = ((frame + 45) % 90) / 90;

  const roles = ["Owner", "Admin", "Accountant", "Site Supervisor"];

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_STACK,
        padding: isPortrait ? "240px 56px 210px" : "80px 100px 64px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isPortrait ? 52 : 42,
        textAlign: "center",
      }}
    >
      {/* Logo Mark with Subtle Radar Pulse Rings */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: logoEnter,
          scale: interpolate(logoEnter, [0, 1], [0.84, 1]),
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 280,
            height: 280,
            borderRadius: 999,
            border: "1.5px solid rgba(59,130,246,0.4)",
            scale: 0.7 + ring1 * 1.4,
            opacity: (1 - ring1) * 0.6,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 280,
            height: 280,
            borderRadius: 999,
            border: "1.5px solid rgba(16,185,129,0.38)",
            scale: 0.7 + ring2 * 1.4,
            opacity: (1 - ring2) * 0.55,
            pointerEvents: "none",
          }}
        />
        <KaryoLogo size="lg" />
      </div>

      {/* Tagline */}
      <h2
        style={{
          margin: 0,
          fontSize: isPortrait ? 58 : 54,
          fontWeight: 800,
          letterSpacing: "-0.035em",
          lineHeight: 1.12,
          color: "#f8fafc",
          opacity: tagEnter,
          translate: `0px ${interpolate(tagEnter, [0, 1], [24, 0])}px`,
          maxWidth: isPortrait ? 860 : 1200,
        }}
      >
        Technology Built Around Business.
      </h2>

      {/* Role Pills */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "center",
          gap: isPortrait ? 16 : 16,
          opacity: rolesEnter,
          translate: `0px ${interpolate(rolesEnter, [0, 1], [20, 0])}px`,
          maxWidth: isPortrait ? 820 : 1200,
        }}
      >
        {roles.map((role, i) => (
          <React.Fragment key={role}>
            <span
              style={{
                padding: isPortrait ? "14px 30px" : "12px 28px",
                borderRadius: 999,
                backgroundColor: "rgba(15,23,42,0.88)",
                border: "1.5px solid rgba(148,163,184,0.28)",
                borderTopColor: "rgba(255,255,255,0.2)",
                backdropFilter: "blur(12px)",
                fontSize: isPortrait ? 26 : 22,
                fontWeight: 600,
                color: "#e2e8f0",
              }}
            >
              {role}
            </span>
            {i < roles.length - 1 && !isPortrait && (
              <span style={{ color: "#3b82f6", fontSize: 22, fontWeight: 700 }}>•</span>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Story-Ready High-Contrast CTA Card */}
      <div
        style={{
          marginTop: 8,
          width: isPortrait ? "100%" : undefined,
          maxWidth: isPortrait ? 900 : 1580,
          borderRadius: isPortrait ? 34 : 999,
          background: "linear-gradient(125deg, #2563eb 0%, #1d4ed8 60%, #0f172a 140%)",
          boxShadow: "0 28px 90px rgba(37,99,235,0.52)",
          border: "1.5px solid rgba(147,197,253,0.55)",
          padding: isPortrait ? "38px 36px" : "24px 44px",
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: isPortrait ? 20 : 24,
          opacity: ctaEnter,
          scale: interpolate(ctaEnter, [0, 1], [0.9, 1]),
          translate: `0px ${interpolate(ctaEnter, [0, 1], [28, 0])}px`,
        }}
      >
        <div className="flex items-center gap-3.5">
          <CalendarCheck size={isPortrait ? 36 : 30} color="#ffffff" />
          <span
            style={{
              fontSize: isPortrait ? 34 : 28,
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            Book a 15-Minute Live Walkthrough
          </span>
        </div>

        {!isPortrait && <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 28 }}>|</span>}
        {isPortrait && <div style={{ width: 120, height: 1.5, backgroundColor: "rgba(255,255,255,0.28)" }} />}

        <div className="flex items-center gap-3">
          <Phone size={isPortrait ? 30 : 24} color="#bfdbfe" />
          <span
            className="tnum"
            style={{
              fontSize: isPortrait ? 32 : 26,
              fontWeight: 800,
              color: "#eff6ff",
              letterSpacing: "0.015em",
            }}
          >
            +91 70023 45186 • +91 70868 72999
          </span>
        </div>
      </div>

      <p
        style={{
          margin: 0,
          fontSize: isPortrait ? 21 : 18,
          fontWeight: 700,
          color: "#64748b",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          opacity: ctaEnter,
        }}
      >
        An AJASIPO Product
      </p>
    </AbsoluteFill>
  );
};
