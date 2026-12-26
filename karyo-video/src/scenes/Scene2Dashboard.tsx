import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ShieldCheck, Sparkles } from "lucide-react";
import { KaryoLogo } from "../components/KaryoLogo";
import { FONT_STACK } from "../fonts";

const formatINR = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export const Scene2Dashboard: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const boardEnter = spring({ frame, fps, config: { damping: 18, stiffness: 90 } });
  const pillEnter = spring({ frame: frame - 100, fps, config: { damping: 14, stiffness: 125 } });

  const sceneOpacity = interpolate(frame, [245, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const countProgress = interpolate(frame, [18, 122], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const tiltX = interpolate(boardEnter, [0, 1], [11, isPortrait ? 1.5 : 2]);
  const tiltY = interpolate(frame, [0, 270], [isPortrait ? -1.5 : -3.5, isPortrait ? 1.5 : 1.5]);

  const heroMetric = {
    label: "Approved Budget",
    value: `₹${(19.35 * countProgress).toFixed(2)} Cr`,
    sub: "6 Active Projects • FY 2026–27",
    chip: "MASTER CEILING",
  };

  const secondaryMetrics = [
    {
      label: "PO Commitments",
      value: formatINR(10815986 * countProgress),
      sub: "5.6% of budget",
      accent: "#60a5fa",
      bar: "#2563eb",
      chip: "COMMITTED",
      pct: 56,
    },
    {
      label: "Verified Expenses",
      value: formatINR(5596400 * countProgress),
      sub: "3-way matched",
      accent: "#e2e8f0",
      bar: "#38bdf8",
      chip: "VERIFIED",
      pct: 42,
    },
    {
      label: "Actual Payments",
      value: formatINR(2910000 * countProgress),
      sub: "Settled outflow",
      accent: "#34d399",
      bar: "#10b981",
      chip: "PAID OUT",
      pct: 28,
    },
    {
      label: "Open Payables",
      value: formatINR(5584730 * countProgress),
      sub: "Liability balance",
      accent: "#fbbf24",
      bar: "#f59e0b",
      chip: "DUE / HELD",
      pct: 46,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_STACK,
        opacity: sceneOpacity,
        padding: isPortrait ? "240px 48px 185px" : "80px 96px 64px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isPortrait ? 38 : 34,
      }}
    >
      {/* Editorial Title */}
      <div
        className="w-full flex items-center justify-between"
        style={{
          maxWidth: isPortrait ? 984 : 1680,
          flexDirection: isPortrait ? "column" : "row",
          gap: isPortrait ? 18 : 0,
          textAlign: isPortrait ? "center" : "left",
          opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        {!isPortrait && (
          <div className="flex items-center gap-4">
            <KaryoLogo size="sm" />
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 600,
                backgroundColor: "rgba(37,99,235,0.18)",
                border: "1px solid rgba(59,130,246,0.45)",
                color: "#93c5fd",
              }}
            >
              Owner Dashboard
            </span>
          </div>
        )}

        <h2
          style={{
            margin: 0,
            fontSize: isPortrait ? 58 : 48,
            fontWeight: 800,
            letterSpacing: "-0.035em",
            lineHeight: 1.06,
            color: "#f8fafc",
          }}
        >
          Every rupee separated.{" "}
          <span style={{ color: "#60a5fa" }}>Live.</span>
        </h2>
      </div>

      {/* Frosted Glass Dashboard Card */}
      <div style={{ width: "100%", maxWidth: isPortrait ? 984 : 1680, perspective: 1600 }}>
        <div
          style={{
            borderRadius: 32,
            background: "linear-gradient(165deg, rgba(15,23,42,0.92) 0%, rgba(9,13,22,0.94) 100%)",
            border: "1.5px solid rgba(148,163,184,0.22)",
            borderTopColor: "rgba(255,255,255,0.22)",
            backdropFilter: "blur(18px)",
            boxShadow: "0 45px 120px rgba(0,0,0,0.68), 0 0 90px rgba(37,99,235,0.18)",
            padding: isPortrait ? 32 : 40,
            scale: interpolate(boardEnter, [0, 1], [0.9, 1]),
            opacity: boardEnter,
            transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
            display: "flex",
            flexDirection: "column",
            gap: isPortrait ? 24 : 24,
          }}
        >
          {/* Window Bar */}
          <div
            className="flex items-center justify-between pb-4"
            style={{ borderBottom: "1px solid rgba(148,163,184,0.14)" }}
          >
            <div className="flex items-center gap-3">
              <span style={{ width: 12, height: 12, borderRadius: 99, background: "#ef4444" }} />
              <span style={{ width: 12, height: 12, borderRadius: 99, background: "#f59e0b" }} />
              <span style={{ width: 12, height: 12, borderRadius: 99, background: "#10b981" }} />
              <span style={{ marginLeft: 12, fontSize: isPortrait ? 20 : 18, fontWeight: 600, color: "#cbd5e1" }}>
                Brahmaputra InfraBuild Pvt Ltd
              </span>
            </div>
            <div className="flex items-center gap-2" style={{ fontSize: 17, fontWeight: 700, color: "#34d399" }}>
              <ShieldCheck size={20} color="#10b981" />
              Reconciled
            </div>
          </div>

          {isPortrait ? (
            /* 9:16 Story Hero + 2x2 Bento Layout */
            <>
              <div
                style={{
                  borderRadius: 26,
                  padding: "34px 36px",
                  background:
                    "linear-gradient(135deg, rgba(37,99,235,0.28) 0%, rgba(15,23,42,0.92) 72%)",
                  border: "1.5px solid rgba(96,165,250,0.45)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                }}
              >
                <div>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: "#93c5fd",
                    }}
                  >
                    {heroMetric.chip}
                  </span>
                  <div style={{ fontSize: 28, fontWeight: 600, color: "#cbd5e1", marginTop: 6 }}>
                    {heroMetric.label}
                  </div>
                  <div
                    className="tnum"
                    style={{
                      fontSize: 78,
                      fontWeight: 800,
                      letterSpacing: "-0.035em",
                      color: "#ffffff",
                      lineHeight: 1.05,
                      marginTop: 8,
                    }}
                  >
                    {heroMetric.value}
                  </div>
                  <div style={{ fontSize: 21, color: "#93c5fd", marginTop: 8 }}>
                    {heroMetric.sub}
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                {secondaryMetrics.map((m, idx) => {
                  const ce = spring({
                    frame: frame - (16 + idx * 10),
                    fps,
                    config: { damping: 16, stiffness: 120 },
                  });
                  return (
                    <div
                      key={m.label}
                      style={{
                        borderRadius: 24,
                        padding: "28px 26px",
                        backgroundColor: "rgba(9,13,22,0.82)",
                        border: "1px solid rgba(148,163,184,0.18)",
                        borderTopColor: "rgba(255,255,255,0.16)",
                        opacity: ce,
                        translate: `0px ${interpolate(ce, [0, 1], [24, 0])}px`,
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{
                            fontSize: 14,
                            fontWeight: 800,
                            letterSpacing: "0.08em",
                            color: m.bar,
                          }}
                        >
                          {m.chip}
                        </span>
                        <span
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: 99,
                            backgroundColor: m.bar,
                          }}
                        />
                      </div>
                      <div style={{ fontSize: 23, fontWeight: 600, color: "#94a3b8" }}>
                        {m.label}
                      </div>
                      <div
                        className="tnum"
                        style={{
                          fontSize: 44,
                          fontWeight: 800,
                          letterSpacing: "-0.025em",
                          color: m.accent,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {m.value}
                      </div>
                      <div style={{ fontSize: 19, color: "#64748b" }}>{m.sub}</div>
                      <div
                        style={{
                          marginTop: 6,
                          height: 8,
                          borderRadius: 99,
                          backgroundColor: "rgba(148,163,184,0.12)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${m.pct * countProgress}%`,
                            borderRadius: 99,
                            backgroundColor: m.bar,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            /* 16:9 Widescreen Executive 5-Card Strip */
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20 }}>
              {[
                { ...heroMetric, accent: "#ffffff", bar: "#64748b", pct: 100 },
                ...secondaryMetrics,
              ].map((m, idx) => {
                const ce = spring({
                  frame: frame - (10 + idx * 9),
                  fps,
                  config: { damping: 16, stiffness: 120 },
                });
                return (
                  <div
                    key={m.label}
                    style={{
                      borderRadius: 22,
                      backgroundColor: "rgba(9,13,22,0.82)",
                      border: "1px solid rgba(148,163,184,0.18)",
                      borderTopColor: "rgba(255,255,255,0.18)",
                      padding: "26px 22px",
                      opacity: ce,
                      translate: `0px ${interpolate(ce, [0, 1], [26, 0])}px`,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: 16,
                    }}
                  >
                    <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.08em", color: m.bar }}>
                      {m.chip}
                    </div>
                    <div>
                      <div style={{ fontSize: 18, fontWeight: 600, color: "#94a3b8" }}>{m.label}</div>
                      <div
                        className="tnum"
                        style={{
                          marginTop: 10,
                          fontSize: 32,
                          fontWeight: 800,
                          letterSpacing: "-0.025em",
                          color: m.accent,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {m.value}
                      </div>
                      <div style={{ marginTop: 6, fontSize: 14, color: "#64748b" }}>{m.sub}</div>
                    </div>
                    <div
                      style={{
                        height: 8,
                        borderRadius: 99,
                        backgroundColor: "rgba(148,163,184,0.12)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${m.pct * countProgress}%`,
                          borderRadius: 99,
                          backgroundColor: m.bar,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Stacked Proportion Allocation Strip */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                height: isPortrait ? 18 : 14,
                borderRadius: 999,
                backgroundColor: "rgba(30,41,59,0.9)",
                overflow: "hidden",
                display: "flex",
              }}
            >
              <div style={{ width: `${18 * countProgress}%`, backgroundColor: "#10b981" }} />
              <div style={{ width: `${22 * countProgress}%`, backgroundColor: "#38bdf8" }} />
              <div style={{ width: `${26 * countProgress}%`, backgroundColor: "#2563eb" }} />
              <div style={{ width: `${16 * countProgress}%`, backgroundColor: "#f59e0b" }} />
            </div>
            <div
              className="flex items-center justify-between flex-wrap gap-3"
              style={{ fontSize: isPortrait ? 18 : 15, color: "#94a3b8", fontWeight: 600 }}
            >
              <span>● Paid</span>
              <span>● Verified Unpaid</span>
              <span>● Committed</span>
              <span>● Open Payables</span>
              <span style={{ color: "#64748b" }}>● Uncommitted</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Callout Pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: isPortrait ? "22px 42px" : "18px 38px",
          borderRadius: 999,
          background: "linear-gradient(90deg, #2563eb 0%, #1d4ed8 100%)",
          border: "1px solid rgba(147,197,253,0.45)",
          boxShadow: "0 20px 55px rgba(37,99,235,0.48)",
          fontSize: isPortrait ? 30 : 24,
          fontWeight: 800,
          letterSpacing: "-0.01em",
          color: "#ffffff",
          opacity: pillEnter,
          scale: interpolate(pillEnter, [0, 1], [0.85, 1]),
          textAlign: "center",
        }}
      >
        <Sparkles size={isPortrait ? 28 : 22} color="#dbeafe" />
        5 Separated Money Metrics • Zero Guesswork
      </div>
    </AbsoluteFill>
  );
};
