import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  ShieldAlert,
  Truck,
} from "lucide-react";
import { FONT_STACK } from "../fonts";

export const Scene3ThreeWayMatch: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerEnter = spring({ frame, fps, config: { damping: 18, stiffness: 110 } });
  const col1 = spring({ frame: frame - 22, fps, config: { damping: 15, stiffness: 115 } });
  const col2 = spring({ frame: frame - 80, fps, config: { damping: 15, stiffness: 115 } });
  const col3 = spring({ frame: frame - 146, fps, config: { damping: 15, stiffness: 115 } });
  const barEnter = spring({ frame: frame - 208, fps, config: { damping: 14, stiffness: 110 } });

  const strikePct = interpolate(frame, [152, 186], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const redFlash =
    frame > 102 && frame < 185
      ? 0.55 + Math.sin((frame - 102) * 0.36) * 0.45
      : frame >= 185
        ? 1
        : 0;

  const sceneOpacity = interpolate(frame, [335, 360], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const steps = [
    {
      num: "01",
      title: "PO Ordered",
      value: "400 Bags",
      amount: "₹1,84,080",
      note: "₹390 / bag + 18% GST",
      icon: FileText,
      color: "#60a5fa",
      border: "rgba(59,130,246,0.5)",
      progress: col1,
      badge: "PO AUTHORIZED",
      bg: "linear-gradient(155deg, rgba(30,58,138,0.28) 0%, rgba(15,23,42,0.92) 100%)",
    },
    {
      num: "02",
      title: "Site GRN (CH-884)",
      value: "358 Bags",
      amount: "Physical Gate Count",
      note: "Shortfall detected live",
      icon: Truck,
      color: "#f87171",
      border: `rgba(239,68,68,${0.4 + redFlash * 0.58})`,
      progress: col2,
      badge: "−42 Bags Short",
      bg: "linear-gradient(155deg, rgba(127,29,29,0.34) 0%, rgba(15,23,42,0.94) 100%)",
    },
    {
      num: "03",
      title: "Auto-Flagged Debit Note",
      value: "−₹19,328",
      amount: "42 × ₹390 + 18% GST",
      note: "Rounded to nearest rupee",
      icon: ShieldAlert,
      color: "#fbbf24",
      border: "rgba(245,158,11,0.55)",
      progress: col3,
      badge: "AUTO-FLAGGED",
      bg: "linear-gradient(155deg, rgba(120,53,15,0.30) 0%, rgba(15,23,42,0.94) 100%)",
    },
  ];

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_STACK,
        opacity: sceneOpacity,
        padding: isPortrait ? "240px 52px 185px" : "80px 104px 64px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: isPortrait ? 32 : 42,
      }}
    >
      {/* Invoice Header */}
      <div
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: headerEnter,
          translate: `0px ${interpolate(headerEnter, [0, 1], [24, 0])}px`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(37,99,235,0.18)",
            border: "1px solid rgba(59,130,246,0.45)",
            fontSize: isPortrait ? 22 : 19,
            fontWeight: 800,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#93c5fd",
          }}
        >
          <ClipboardCheck size={22} color="#60a5fa" />
          3-Way Match Proof
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: isPortrait ? 64 : 58,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            color: "#f8fafc",
            lineHeight: 1.05,
          }}
        >
          INV-2026-884
        </h2>
        <p style={{ margin: 0, fontSize: isPortrait ? 28 : 24, color: "#94a3b8", fontWeight: 500 }}>
          Dalmia Cement • 18% GST (HSN 2523)
        </p>
      </div>

      {/* Audit Steps */}
      <div
        style={{
          width: "100%",
          maxWidth: isPortrait ? 976 : 1680,
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "stretch",
          justifyContent: "center",
          gap: isPortrait ? 20 : 28,
        }}
      >
        {steps.map((c, idx) => {
          const Icon = c.icon;
          return (
            <React.Fragment key={c.num}>
              <div
                style={{
                  flex: 1,
                  borderRadius: 28,
                  background: c.bg,
                  border: `2px solid ${c.border}`,
                  borderTopColor: "rgba(255,255,255,0.22)",
                  backdropFilter: "blur(16px)",
                  padding: isPortrait ? "30px 34px" : "36px 32px",
                  boxShadow:
                    idx === 1 && redFlash > 0.7
                      ? "0 28px 90px rgba(239,68,68,0.32)"
                      : "0 28px 75px rgba(0,0,0,0.58)",
                  opacity: c.progress,
                  scale: interpolate(c.progress, [0, 1], [0.88, 1]),
                  translate: `0px ${interpolate(c.progress, [0, 1], [34, 0])}px`,
                  display: "flex",
                  flexDirection: isPortrait ? "row" : "column",
                  alignItems: isPortrait ? "center" : "stretch",
                  justifyContent: "space-between",
                  gap: isPortrait ? 24 : 26,
                }}
              >
                <div className="flex items-center gap-4">
                  <div
                    style={{
                      width: isPortrait ? 62 : 54,
                      height: isPortrait ? 62 : 54,
                      borderRadius: 18,
                      backgroundColor: "rgba(9,13,22,0.85)",
                      border: `1.5px solid ${c.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={isPortrait ? 30 : 26} color={c.color} />
                  </div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: c.color, letterSpacing: "0.08em" }}>
                      STEP {c.num}
                    </div>
                    <div style={{ fontSize: isPortrait ? 30 : 25, fontWeight: 700, color: "#f8fafc" }}>
                      {c.title}
                    </div>
                    {isPortrait && (
                      <div style={{ fontSize: 20, color: "#94a3b8", marginTop: 4 }}>{c.note}</div>
                    )}
                    <div
                      style={{
                        marginTop: 12,
                        display: "inline-block",
                        padding: "7px 16px",
                        borderRadius: 999,
                        backgroundColor:
                          idx === 1
                            ? "#ef4444"
                            : idx === 2
                              ? "rgba(245,158,11,0.18)"
                              : "rgba(37,99,235,0.22)",
                        border:
                          idx === 1
                            ? "none"
                            : idx === 2
                              ? "1.5px solid #f59e0b"
                              : "1.5px solid rgba(59,130,246,0.6)",
                        color: idx === 1 ? "#fff" : idx === 2 ? "#fbbf24" : "#93c5fd",
                        fontSize: isPortrait ? 18 : 16,
                        fontWeight: 800,
                        opacity: idx === 1 ? redFlash : 1,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {c.badge}
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: isPortrait ? "right" : "left" }}>
                  <div
                    className="tnum"
                    style={{
                      fontSize: isPortrait ? 52 : 52,
                      fontWeight: 800,
                      letterSpacing: "-0.03em",
                      color: idx === 1 ? "#fca5a5" : idx === 2 ? "#fbbf24" : "#ffffff",
                      lineHeight: 1.05,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {c.value}
                  </div>
                  <div
                    className="tnum"
                    style={{
                      position: "relative",
                      display: "inline-block",
                      marginTop: 10,
                      fontSize: isPortrait ? 24 : 22,
                      fontWeight: 700,
                      color: idx === 0 && strikePct > 40 ? "#64748b" : "#cbd5e1",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {c.amount}
                    {idx === 0 && strikePct > 0 && (
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          top: "52%",
                          height: 3.5,
                          width: `${strikePct}%`,
                          backgroundColor: "#ef4444",
                          borderRadius: 99,
                        }}
                      />
                    )}
                  </div>
                  {!isPortrait && (
                    <div style={{ marginTop: 8, fontSize: 16, color: "#64748b" }}>{c.note}</div>
                  )}
                </div>
              </div>

              {idx < 2 && !isPortrait && (
                <div style={{ display: "flex", alignItems: "center", opacity: idx === 0 ? col2 : col3 }}>
                  <ArrowRight size={38} color="#475569" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Emerald Receipt Lock-in Bar */}
      <div
        style={{
          width: "100%",
          maxWidth: isPortrait ? 976 : 1680,
          borderRadius: 28,
          background: "linear-gradient(100deg, #047857 0%, #10b981 52%, #059669 100%)",
          border: "1.5px solid rgba(167,243,208,0.5)",
          boxShadow: "0 28px 80px rgba(16,185,129,0.42)",
          padding: isPortrait ? "34px 36px" : "28px 46px",
          display: "flex",
          flexDirection: isPortrait ? "column" : "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: isPortrait ? 14 : 24,
          opacity: barEnter,
          scale: interpolate(barEnter, [0, 1], [0.9, 1]),
          translate: `0px ${interpolate(barEnter, [0, 1], [32, 0])}px`,
          textAlign: isPortrait ? "center" : "left",
        }}
      >
        <div className="flex items-center gap-4">
          <CheckCircle2 size={isPortrait ? 44 : 40} color="#ecfdf5" />
          <div>
            <div style={{ fontSize: isPortrait ? 21 : 17, fontWeight: 700, color: "#d1fae5", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Overpayment Blocked
            </div>
            <div className="tnum" style={{ fontSize: isPortrait ? 44 : 38, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.025em" }}>
              Verified Net Payable: ₹1,64,752
            </div>
          </div>
        </div>
        <div
          style={{
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: "rgba(6,78,59,0.48)",
            border: "1px solid rgba(255,255,255,0.28)",
            fontSize: isPortrait ? 22 : 19,
            fontWeight: 700,
            color: "#ecfdf5",
          }}
        >
          Saved ₹19,328
        </div>
      </div>
    </AbsoluteFill>
  );
};
