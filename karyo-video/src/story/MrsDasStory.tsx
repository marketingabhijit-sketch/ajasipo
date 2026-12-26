import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  PhoneIncoming,
  RotateCcw,
} from "lucide-react";
import { FONT_ASSAMESE, FONT_STACK } from "../fonts";
import { CharacterMrsDas, CharacterRiya, RealKaryoMark } from "./Characters";
import { StoryCaption } from "./StoryCaption";

// ── Scene 1: 0–5s (0–150) — The Promise (NO KARYO!) ─────────────────────────
const StoryScene1Promise: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterMom = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 90 } });
  const enterRiya = spring({ frame: frame - 14, fps, config: { damping: 15, stiffness: 100 } });
  const fadeOut = interpolate(frame, [132, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #FFFBEB 0%, #FAF9F6 58%, #FDE68A 100%)",
        opacity: fadeOut,
        overflow: "hidden",
      }}
    >
      {/* Warm morning sunbeam */}
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -120,
          width: 760,
          height: 760,
          borderRadius: 999,
          background: "radial-gradient(circle, rgba(251,191,36,0.42) 0%, rgba(255,251,235,0) 70%)",
        }}
      />

      {/* Simple sunlit home doorway arch */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: "50%",
          marginLeft: -390,
          width: 780,
          height: 1120,
          borderRadius: "390px 390px 0 0",
          backgroundColor: "#FFFDF7",
          border: "10px solid #E7D5B8",
          boxShadow: "inset 0 24px 80px rgba(217,119,6,0.08)",
        }}
      />

      {/* Floor line */}
      <div
        style={{
          position: "absolute",
          bottom: 480,
          left: 0,
          right: 0,
          height: 16,
          backgroundColor: "#E5CFAF",
        }}
      />

      {/* Mrs. Das standing warmly */}
      <div
        style={{
          position: "absolute",
          left: 190,
          bottom: 484,
          opacity: enterMom,
          translate: `0px ${interpolate(enterMom, [0, 1], [60, 0])}px`,
        }}
      >
        <CharacterMrsDas size={360} expression="smile" pose="standing" />
      </div>

      {/* Riya holding her star invitation card */}
      <div
        style={{
          position: "absolute",
          right: 170,
          bottom: 480,
          opacity: enterRiya,
          translate: `0px ${interpolate(enterRiya, [0, 1], [70, 0])}px`,
        }}
      >
        <CharacterRiya size={270} expression="hopeful" pose="card" />
      </div>

      <StoryCaption assamese="আহিবা নহয়, মা?" english="You'll come, no?" delay={18} />
    </AbsoluteFill>
  );
};

// ── Scene 2: 5–18s (150–540) — Calls & Messages Pile Up (NO KARYO!) ─────────
const StoryScene2Chaos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isSecondBeat = frame >= 180; // 11s mark
  const stressTilt = Math.sin(frame * 0.42) * 3.2;

  const bubbles = [
    { text: "Payment?", sub: "Steel supplier", x: 70, y: 310, start: 8, tone: "#FEE2E2", fg: "#991B1B" },
    { text: "Bill pending!", sub: "Cement truck", x: 540, y: 260, start: 34, tone: "#FEF3C7", fg: "#92400E" },
    { text: "Call urgently", sub: "Site accountant", x: 110, y: 500, start: 64, tone: "#FEE2E2", fg: "#991B1B" },
    { text: "Challan missing", sub: "Dispatch group", x: 510, y: 470, start: 96, tone: "#E2E8F0", fg: "#1E293B" },
  ];

  const sitePins = [
    { label: "Site 1", x: 110, y: 390, delay: 185 },
    { label: "Site 2", x: 430, y: 280, delay: 205 },
    { label: "Site 3", x: 720, y: 410, delay: 225 },
  ];

  const clockDeg = interpolate(frame, [0, 390], [0, 420]);
  const fadeOut = interpolate(frame, [370, 390], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Shift smoothly from warm cream to cool slate stress
  const bgProgress = interpolate(frame, [0, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgProgress > 0.5 ? "#1E293B" : "#CBD5E1",
        opacity: fadeOut,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(15,23,42,0.92) 0%, rgba(30,41,59,0.88) 65%, rgba(15,23,42,0.98) 100%)",
          opacity: bgProgress,
        }}
      />

      {/* Spinning Wall Clock top-right showing time running out */}
      <div
        style={{
          position: "absolute",
          top: 100,
          right: 76,
          width: 140,
          height: 140,
          borderRadius: 999,
          backgroundColor: "#FFFDF7",
          border: "7px solid #334155",
          boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 5,
            height: 44,
            backgroundColor: "#DC2626",
            borderRadius: 99,
            transformOrigin: "bottom center",
            bottom: "50%",
            rotate: `${clockDeg}deg`,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 6,
            height: 30,
            backgroundColor: "#0F172A",
            borderRadius: 99,
            transformOrigin: "bottom center",
            bottom: "50%",
            rotate: `${clockDeg * 0.25 + 60}deg`,
          }}
        />
        <div style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#0F172A" }} />
      </div>

      {/* Beat 2a: Incoming Calls & Messages */}
      {!isSecondBeat &&
        bubbles.map((b) => {
          const e = spring({ frame: frame - b.start, fps, config: { damping: 14, stiffness: 125 } });
          return (
            <div
              key={b.text}
              style={{
                position: "absolute",
                left: b.x,
                top: b.y,
                padding: "20px 28px",
                borderRadius: 24,
                backgroundColor: b.tone,
                boxShadow: "0 22px 50px rgba(0,0,0,0.35)",
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: e,
                scale: interpolate(e, [0, 1], [0.7, 1]),
                transform: `translate(${stressTilt}px, 0px)`,
                zIndex: 20,
              }}
            >
              {b.text === "Payment?" || b.text === "Call urgently" ? (
                <PhoneIncoming size={28} color={b.fg} />
              ) : (
                <MessageCircle size={28} color={b.fg} />
              )}
              <div>
                <div style={{ fontSize: 30, fontWeight: 800, color: b.fg, fontFamily: FONT_STACK }}>
                  {b.text}
                </div>
                <div style={{ fontSize: 19, color: b.fg, opacity: 0.78, fontFamily: FONT_STACK }}>
                  {b.sub}
                </div>
              </div>
            </div>
          );
        })}

      {/* Beat 2b: Three Unnamed Site Pins Bouncing */}
      {isSecondBeat &&
        sitePins.map((p) => {
          const e = spring({ frame: frame - p.delay, fps, config: { damping: 12, stiffness: 120 } });
          const bob = Math.sin((frame - p.delay) * 0.25) * 10;
          return (
            <div
              key={p.label}
              style={{
                position: "absolute",
                left: p.x,
                top: p.y + bob,
                padding: "20px 30px",
                borderRadius: 999,
                backgroundColor: "#FEF2F2",
                border: "3px solid #DC2626",
                boxShadow: "0 24px 60px rgba(220,38,38,0.35)",
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity: e,
                scale: interpolate(e, [0, 1], [0.75, 1]),
                zIndex: 25,
              }}
            >
              <MapPin size={30} color="#DC2626" />
              <span style={{ fontSize: 32, fontWeight: 800, color: "#991B1B", fontFamily: FONT_STACK }}>
                {p.label}
              </span>
            </div>
          );
        })}

      {/* Same Mrs. Das at desk looking overwhelmed */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          marginLeft: -220,
          bottom: 470,
          zIndex: 15,
        }}
      >
        <CharacterMrsDas size={440} expression="worried" pose="phone" />
      </div>

      {/* Desk surface */}
      <div
        style={{
          position: "absolute",
          bottom: 400,
          left: 0,
          right: 0,
          height: 110,
          backgroundColor: "#334155",
          borderTop: "8px solid #475569",
          zIndex: 18,
        }}
      />

      {!isSecondBeat ? (
        <StoryCaption
          assamese="পেমেণ্টৰ ফোন। বিলৰ বাৰ্তা।"
          english="Payment calls. Bill messages."
          dark
          delay={6}
        />
      ) : (
        <StoryCaption
          assamese="তিনিটা ছাইট। শেষ নোহোৱা কাম।"
          english="Three sites. Endless follow-ups."
          dark
          delay={182}
        />
      )}
    </AbsoluteFill>
  );
};

// ── Scene 3: 18–23s (540–690) — Empty Chair (NO KARYO!) ─────────────────────
const StoryScene3EmptyChair: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 80 } });
  const fadeOut = interpolate(frame, [130, 150], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #1E1B24 0%, #2D2633 52%, #18141C 100%)",
        opacity: fadeOut,
        overflow: "hidden",
      }}
    >
      {/* Distant stage curtains */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 0,
          width: 240,
          height: 760,
          background: "linear-gradient(90deg, #5C1D24 0%, #7F1D1D 100%)",
          borderRadius: "0 0 120px 0",
          opacity: 0.78,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 120,
          right: 0,
          width: 240,
          height: 760,
          background: "linear-gradient(270deg, #5C1D24 0%, #7F1D1D 100%)",
          borderRadius: "0 0 0 120px",
          opacity: 0.78,
        }}
      />

      {/* Soft stage floor */}
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 0,
          right: 0,
          height: 22,
          backgroundColor: "#4C3731",
        }}
      />

      {/* Same Riya small on stage, looking outward */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          marginLeft: -105,
          top: 440,
          opacity: 0.92 * enter,
        }}
      >
        <CharacterRiya size={210} expression="searching" pose="stage" />
      </div>

      {/* Quiet spotlight onto the empty chair */}
      <div
        style={{
          position: "absolute",
          top: 160,
          left: "50%",
          marginLeft: -310,
          width: 620,
          height: 1320,
          background:
            "linear-gradient(180deg, rgba(254,243,199,0.0) 0%, rgba(254,243,199,0.16) 55%, rgba(254,243,199,0.03) 100%)",
          clipPath: "polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Empty Wooden Chair in Front Row */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          marginLeft: -175,
          bottom: 430,
          opacity: enter,
          scale: interpolate(enter, [0, 1], [0.92, 1]),
        }}
      >
        <svg width="350" height="390" viewBox="0 0 350 390" fill="none">
          <rect x="64" y="40" width="222" height="145" rx="18" fill="#8C5A3C" stroke="#5C3A26" strokeWidth="6" />
          <line x1="88" y1="88" x2="262" y2="88" stroke="#6E462E" strokeWidth="4" />
          <line x1="88" y1="132" x2="262" y2="132" stroke="#6E462E" strokeWidth="4" />
          <rect x="46" y="196" width="258" height="34" rx="10" fill="#A06947" stroke="#5C3A26" strokeWidth="6" />
          <rect x="66" y="228" width="22" height="135" rx="6" fill="#6E462E" />
          <rect x="262" y="228" width="22" height="135" rx="6" fill="#6E462E" />
          {/* Soft floor shadow */}
          <ellipse cx="175" cy="370" rx="145" ry="18" fill="#000000" opacity="0.45" />
        </svg>
      </div>

      <StoryCaption assamese="খালী চকী।" english="An empty chair." dark delay={12} />
    </AbsoluteFill>
  );
};

// ── Scene 4: 23–37s (690–1110) — Rewind + Real KARYO Screens ────────────────
const StoryScene4Karyo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isRewind = frame < 60; // 23–25s
  const isSites = frame >= 60 && frame < 240; // 25–31s
  const isBills = frame >= 240; // 31–37s

  const cardEnter = spring({
    frame: isSites ? frame - 60 : frame - 240,
    fps,
    config: { damping: 16, stiffness: 105 },
  });

  const billVerified = frame >= 305; // flips cleanly to Verified emerald

  // Real project names from src/data/canonical.ts (status pills ONLY — no number dump!)
  const realSites = [
    { name: "NH-27 Flyover Widening", district: "Kamrup Metro", status: "On Track", ok: true },
    { name: "Jorhat Medical College Annexe", district: "Jorhat", status: "On Track", ok: true },
    { name: "Dibrugarh Riverfront Embankment", district: "Dibrugarh", status: "Budget Watch", ok: false },
  ];

  const fadeOut = interpolate(frame, [400, 420], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #F7F8FA 0%, #EFF4FF 55%, #FAF9F6 100%)",
        opacity: fadeOut,
        overflow: "hidden",
      }}
    >
      {/* Beat 4a: Crisp Rewind Beat (23–25s) — FIRST appearance of real KARYO logo */}
      {isRewind && (
        <AbsoluteFill
          style={{
            backgroundColor: "#0F172A",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <RotateCcw
            size={112}
            color="#60A5FA"
            style={{ rotate: `${interpolate(frame, [0, 60], [0, -360])}deg` }}
          />
          <div className="flex items-center gap-4">
            <RealKaryoMark size={64} inverted />
            <span style={{ fontSize: 58, fontWeight: 800, color: "#FFFFFF", letterSpacing: "0.08em", fontFamily: FONT_STACK }}>
              KARYO
            </span>
          </div>
          <StoryCaption assamese="আকৌ এবাৰ।" english="Rewind." dark />
        </AbsoluteFill>
      )}

      {/* Beat 4b: Real KARYO 3-Sites View (25–31s) — NO number clutter */}
      {isSites && (
        <>
          <div
            style={{
              position: "absolute",
              top: 150,
              left: 56,
              right: 56,
              borderRadius: 36,
              backgroundColor: "#FFFFFF",
              border: "2px solid #E5E7EB",
              boxShadow: "0 30px 90px rgba(15,23,42,0.12)",
              padding: 40,
              opacity: cardEnter,
              translate: `0px ${interpolate(cardEnter, [0, 1], [50, 0])}px`,
              zIndex: 25,
            }}
          >
            {/* Real KARYO top bar */}
            <div className="flex items-center justify-between pb-6 mb-6" style={{ borderBottom: "1.5px solid #E5E7EB" }}>
              <div className="flex items-center gap-3.5">
                <RealKaryoMark size={48} />
                <div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#0F172A", fontFamily: FONT_STACK }}>
                    KARYO Projects
                  </div>
                  <div style={{ fontSize: 20, color: "#64748B", fontFamily: FONT_STACK }}>
                    Active Sites
                  </div>
                </div>
              </div>
              <span
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: "#EFF4FF",
                  border: "1px solid #BFDBFE",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#1E40AF",
                  fontFamily: FONT_STACK,
                }}
              >
                3 Sites
              </span>
            </div>

            {/* Clean status rows — zero table clutter */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {realSites.map((s, i) => {
                const rowEnter = spring({
                  frame: frame - (76 + i * 16),
                  fps,
                  config: { damping: 16, stiffness: 120 },
                });
                return (
                  <div
                    key={s.name}
                    style={{
                      padding: "26px 28px",
                      borderRadius: 22,
                      backgroundColor: "#F7F8FA",
                      border: "1.5px solid #E5E7EB",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 16,
                      opacity: rowEnter,
                      translate: `0px ${interpolate(rowEnter, [0, 1], [18, 0])}px`,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 27, fontWeight: 700, color: "#111827", fontFamily: FONT_STACK }}>
                        {s.name}
                      </div>
                      <div style={{ fontSize: 20, color: "#64748B", marginTop: 4, fontFamily: FONT_STACK }}>
                        {s.district}, Assam
                      </div>
                    </div>
                    <span
                      style={{
                        padding: "8px 18px",
                        borderRadius: 999,
                        backgroundColor: s.ok ? "#ECFDF5" : "#FFFBEB",
                        border: s.ok ? "1px solid #A7F3D0" : "1px solid #FDE68A",
                        color: s.ok ? "#065F46" : "#92400E",
                        fontSize: 20,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                        fontFamily: FONT_STACK,
                      }}
                    >
                      ● {s.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Same Mrs. Das calm smile */}
          <div style={{ position: "absolute", left: "50%", marginLeft: -180, bottom: 430, zIndex: 15 }}>
            <CharacterMrsDas size={360} expression="calm" pose="standing" />
          </div>

          <StoryCaption assamese="তিনিটা ছাইট। এটা স্ক্ৰীণত।" english="Three sites. One view." delay={66} />
        </>
      )}

      {/* Beat 4c: Real KARYO Verified Bill Gate (31–37s) — One focused card */}
      {isBills && (
        <>
          <div
            style={{
              position: "absolute",
              top: 200,
              left: 64,
              right: 64,
              borderRadius: 36,
              backgroundColor: "#FFFFFF",
              border: billVerified ? "3px solid #059669" : "2px solid #E5E7EB",
              boxShadow: billVerified
                ? "0 30px 90px rgba(5,150,105,0.22)"
                : "0 30px 90px rgba(15,23,42,0.12)",
              padding: 44,
              opacity: cardEnter,
              translate: `0px ${interpolate(cardEnter, [0, 1], [50, 0])}px`,
              zIndex: 25,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <RealKaryoMark size={48} />
                <div>
                  <div style={{ fontSize: 28, fontWeight: 800, color: "#0F172A", fontFamily: FONT_STACK }}>
                    Payment Gate
                  </div>
                  <div style={{ fontSize: 20, color: "#64748B", fontFamily: FONT_STACK }}>
                    INV-2026-884
                  </div>
                </div>
              </div>
              <span
                style={{
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: "#EFF4FF",
                  border: "1px solid #BFDBFE",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#1E40AF",
                  fontFamily: FONT_ASSAMESE,
                }}
              >
                অসমীয়া / EN
              </span>
            </div>

            <div
              style={{
                padding: 34,
                borderRadius: 26,
                backgroundColor: billVerified ? "#ECFDF5" : "#FFFBEB",
                border: billVerified ? "1.5px solid #A7F3D0" : "1.5px solid #FDE68A",
                display: "flex",
                alignItems: "center",
                gap: 22,
              }}
            >
              {billVerified ? (
                <CheckCircle2 size={60} color="#059669" />
              ) : (
                <Clock size={60} color="#D97706" />
              )}
              <div>
                <div
                  style={{
                    fontSize: 38,
                    fontWeight: 800,
                    color: billVerified ? "#065F46" : "#92400E",
                    fontFamily: FONT_STACK,
                  }}
                >
                  {billVerified ? "Verified" : "Checking…"}
                </div>
                <div
                  style={{
                    fontSize: 23,
                    color: billVerified ? "#047857" : "#B45309",
                    marginTop: 6,
                    fontFamily: FONT_STACK,
                  }}
                >
                  {billVerified ? "Ready to pay safely" : "PO • Challan • Bill"}
                </div>
              </div>
            </div>
          </div>

          <div style={{ position: "absolute", left: "50%", marginLeft: -180, bottom: 430, zIndex: 15 }}>
            <CharacterMrsDas size={360} expression="smile" pose="standing" />
          </div>

          <StoryCaption assamese="বিল যাচাই। পেমেণ্ট স্পষ্ট।" english="Bills verified. Payments clear." delay={246} />
        </>
      )}
    </AbsoluteFill>
  );
};

// ── Scene 5: 37–45s (1110–1350) — Front Row + End Card ──────────────────────
const StoryScene5Resolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isEndCard = frame >= 120; // 41–45s
  const endEnter = spring({ frame: frame - 120, fps, config: { damping: 16, stiffness: 100 } });

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {!isEndCard ? (
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #FEF3C7 0%, #FFFBEB 45%, #FDE68A 100%)",
          }}
        >
          {/* Warm golden stage curtains */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 210,
              height: 820,
              background: "linear-gradient(90deg, #991B1B 0%, #B91C1C 100%)",
              borderRadius: "0 0 110px 0",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: 210,
              height: 820,
              background: "linear-gradient(270deg, #991B1B 0%, #B91C1C 100%)",
              borderRadius: "0 0 0 110px",
            }}
          />

          {/* Stage floor */}
          <div
            style={{
              position: "absolute",
              top: 720,
              left: 0,
              right: 0,
              height: 22,
              backgroundColor: "#B45309",
            }}
          />

          {/* Same Riya waving brightly on stage */}
          <div style={{ position: "absolute", left: "50%", marginLeft: -120, top: 380 }}>
            <CharacterRiya
              size={240}
              expression="joy"
              pose="wave"
              waveAngle={Math.sin(frame * 0.35) * 14}
            />
          </div>

          {/* Warm subtle celebration dots */}
          {[
            { x: 180, y: 260, c: "#F59E0B" },
            { x: 860, y: 290, c: "#DC2626" },
            { x: 310, y: 180, c: "#2563EB" },
            { x: 740, y: 190, c: "#059669" },
          ].map((dot, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: dot.x,
                top: dot.y + Math.sin(frame * 0.12 + i) * 18,
                width: 18,
                height: 18,
                borderRadius: 99,
                backgroundColor: dot.c,
                opacity: 0.72,
              }}
            />
          ))}

          {/* Same Wooden Chair — NOW FILLED by same Mrs. Das clapping! */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              marginLeft: -175,
              bottom: 430,
              zIndex: 15,
            }}
          >
            <svg width="350" height="390" viewBox="0 0 350 390" fill="none">
              <rect x="64" y="40" width="222" height="145" rx="18" fill="#8C5A3C" stroke="#5C3A26" strokeWidth="6" />
              <line x1="88" y1="88" x2="262" y2="88" stroke="#6E462E" strokeWidth="4" />
              <line x1="88" y1="132" x2="262" y2="132" stroke="#6E462E" strokeWidth="4" />
              <rect x="46" y="196" width="258" height="34" rx="10" fill="#A06947" stroke="#5C3A26" strokeWidth="6" />
              <rect x="66" y="228" width="22" height="135" rx="6" fill="#6E462E" />
              <rect x="262" y="228" width="22" height="135" rx="6" fill="#6E462E" />
              <ellipse cx="175" cy="370" rx="145" ry="18" fill="#B45309" opacity="0.22" />
            </svg>
          </div>
          <div
            style={{
              position: "absolute",
              left: "50%",
              marginLeft: -200,
              bottom: 495,
              zIndex: 20,
            }}
          >
            <CharacterMrsDas
              size={400}
              expression="joy"
              pose="clapping"
              clapPhase={frame * 0.48}
            />
          </div>

          <StoryCaption assamese="প্ৰথম শাৰীত। ৰিয়াৰ বাবে।" english="Front row. For Riya." delay={4} />
        </AbsoluteFill>
      ) : (
        /* Clean Warm Ivory End Card (41–45s) — Phone numbers ONLY, NO email ID */
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #FAF9F6 0%, #F3F1EC 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "80px 64px",
            textAlign: "center",
            gap: 36,
            opacity: endEnter,
            scale: interpolate(endEnter, [0, 1], [0.94, 1]),
          }}
        >
          <div className="flex items-center gap-5">
            <RealKaryoMark size={108} />
            <span
              style={{
                fontFamily: FONT_STACK,
                fontSize: 92,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: "#0F172A",
                lineHeight: 1,
              }}
            >
              KARYO
            </span>
          </div>

          <p
            style={{
              margin: 0,
              fontFamily: FONT_STACK,
              fontSize: 36,
              fontWeight: 600,
              color: "#4B5563",
            }}
          >
            A product by <span style={{ color: "#0F172A", fontWeight: 800 }}>AJASIPO</span>
          </p>

          <div
            style={{
              marginTop: 12,
              padding: "26px 46px",
              borderRadius: 999,
              backgroundColor: "#0F172A",
              boxShadow: "0 24px 70px rgba(15,23,42,0.22)",
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <Phone size={34} color="#60A5FA" />
            <span
              className="tnum"
              style={{
                fontFamily: FONT_STACK,
                fontSize: 34,
                fontWeight: 700,
                color: "#FFFFFF",
                letterSpacing: "0.015em",
              }}
            >
              +91 70023 45186 • +91 70868 72999
            </span>
          </div>

          <p
            style={{
              margin: 0,
              fontFamily: FONT_STACK,
              fontSize: 22,
              color: "#64748B",
            }}
          >
            Interactive demo • sample data
          </p>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const MrsDasStory: React.FC<{ enableAudio?: boolean }> = ({ enableAudio = true }) => {
  return (
    <AbsoluteFill style={{ fontFamily: FONT_STACK, backgroundColor: "#FAF9F6" }}>
      {/* Warm Hindi narration (hi-IN-SwaraNeural). For Assamese voice, replace with native recording — see VOICEOVER_README.txt */}
      {enableAudio && <Audio src={staticFile("voiceover-story-hi.mp3")} volume={1} />}

      <Sequence name="1 — Promise (0–5s)" from={0} durationInFrames={150}>
        <StoryScene1Promise />
      </Sequence>

      <Sequence name="2 — Calls & Messages (5–18s)" from={150} durationInFrames={390}>
        <StoryScene2Chaos />
      </Sequence>

      <Sequence name="3 — Empty Chair (18–23s)" from={540} durationInFrames={150}>
        <StoryScene3EmptyChair />
      </Sequence>

      <Sequence name="4 — Rewind & KARYO (23–37s)" from={690} durationInFrames={420}>
        <StoryScene4Karyo />
      </Sequence>

      <Sequence name="5 — Front Row & End Card (37–45s)" from={1110} durationInFrames={240}>
        <StoryScene5Resolution />
      </Sequence>
    </AbsoluteFill>
  );
};
