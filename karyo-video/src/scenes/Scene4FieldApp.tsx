import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Camera, Check, CheckCircle2, Globe, Truck, Wifi } from "lucide-react";
import { FONT_ASSAMESE, FONT_STACK } from "../fonts";

export const Scene4FieldApp: React.FC<{ isPortrait: boolean }> = ({ isPortrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneEnter = spring({ frame, fps, config: { damping: 16, stiffness: 95 } });
  const headEnter = spring({ frame: frame - 14, fps, config: { damping: 18, stiffness: 100 } });

  const isAssamese = frame >= 105;
  const toggleSlide = spring({
    frame: frame - 105,
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  const photo1 = spring({ frame: frame - 134, fps, config: { damping: 14, stiffness: 140 } });
  const photo2 = spring({ frame: frame - 154, fps, config: { damping: 14, stiffness: 140 } });
  const photo3 = spring({ frame: frame - 174, fps, config: { damping: 14, stiffness: 140 } });

  const tapConfirm = frame >= 200;
  const rippleProgress = interpolate(frame, [196, 224], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const btnScale =
    frame >= 195 && frame <= 207
      ? interpolate(frame, [195, 201, 207], [1, 0.94, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const sceneOpacity = interpolate(frame, [245, 270], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phoneTiltY = interpolate(frame, [0, 270], [isPortrait ? -5 : -10, isPortrait ? 4 : 6]);

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_STACK,
        opacity: sceneOpacity,
        padding: isPortrait ? "240px 56px 180px" : "76px 110px 64px",
        display: "flex",
        flexDirection: isPortrait ? "column" : "row",
        alignItems: "center",
        justifyContent: "center",
        gap: isPortrait ? 44 : 84,
      }}
    >
      {/* Headline & Toggle */}
      <div
        style={{
          flex: isPortrait ? "none" : "0 0 46%",
          width: isPortrait ? "100%" : undefined,
          textAlign: isPortrait ? "center" : "left",
          display: "flex",
          flexDirection: "column",
          alignItems: isPortrait ? "center" : "flex-start",
          gap: isPortrait ? 22 : 26,
          opacity: headEnter,
          translate: `0px ${interpolate(headEnter, [0, 1], [32, 0])}px`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: "rgba(37,99,235,0.18)",
            border: "1px solid rgba(59,130,246,0.45)",
            color: "#93c5fd",
            fontSize: 19,
            fontWeight: 700,
          }}
        >
          <Globe size={20} color="#60a5fa" />
          Supervisor Field App
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: isPortrait ? 62 : 66,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.2,
            color: "#f8fafc",
          }}
        >
          Built for site teams. In{" "}
          <span style={{ color: "#60a5fa", fontFamily: FONT_ASSAMESE }}>
            English &amp; অসমীয়া.
          </span>
        </h2>

        {/* Live Language Toggle Pill */}
        <div
          style={{
            position: "relative",
            width: 312,
            height: 66,
            borderRadius: 999,
            backgroundColor: "rgba(15,23,42,0.92)",
            border: "1.5px solid rgba(148,163,184,0.3)",
            padding: 6,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            alignItems: "center",
            boxShadow: "0 16px 40px rgba(0,0,0,0.45)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 6,
              left: 6,
              width: "calc(50% - 6px)",
              height: "calc(100% - 12px)",
              borderRadius: 999,
              background: "linear-gradient(90deg, #2563eb 0%, #3b82f6 100%)",
              translate: `${interpolate(toggleSlide, [0, 1], [0, 150])}px 0px`,
              boxShadow: "0 6px 20px rgba(37,99,235,0.5)",
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 2,
              textAlign: "center",
              fontSize: 22,
              fontWeight: 800,
              color: !isAssamese ? "#fff" : "#94a3b8",
            }}
          >
            EN
          </div>
          <div
            style={{
              position: "relative",
              zIndex: 2,
              textAlign: "center",
              fontSize: 23,
              fontWeight: 700,
              fontFamily: FONT_ASSAMESE,
              color: isAssamese ? "#fff" : "#94a3b8",
            }}
          >
            অসমীয়া
          </div>
        </div>
      </div>

      {/* Flagship Titanium-Bezel Mobile Frame */}
      <div style={{ perspective: 1600, flexShrink: 0 }}>
        <div
          style={{
            width: isPortrait ? 560 : 456,
            borderRadius: 62,
            padding: 12,
            background: "linear-gradient(155deg, #475569 0%, #1e293b 40%, #0f172a 100%)",
            boxShadow: "0 50px 120px rgba(0,0,0,0.78), 0 0 90px rgba(37,99,235,0.28)",
            opacity: phoneEnter,
            translate: `0px ${interpolate(phoneEnter, [0, 1], [110, 0])}px`,
            transform: `rotateY(${phoneTiltY}deg) rotateX(2.5deg)`,
          }}
        >
          <div
            style={{
              borderRadius: 50,
              backgroundColor: "#090d16",
              padding: isPortrait ? "18px 26px 24px" : "16px 22px 22px",
              display: "flex",
              flexDirection: "column",
              gap: isPortrait ? 20 : 18,
              overflow: "hidden",
            }}
          >
            {/* Status Bar + Dynamic Island */}
            <div className="flex items-center justify-between px-2" style={{ fontSize: 15, fontWeight: 700, color: "#cbd5e1" }}>
              <span>10:42</span>
              <div style={{ width: 108, height: 26, borderRadius: 99, backgroundColor: "#020617", border: "1px solid rgba(148,163,184,0.16)" }} />
              <div className="flex items-center gap-1.5">
                <Wifi size={16} color="#cbd5e1" />
                <span>5G</span>
              </div>
            </div>

            {/* App Header */}
            <div className="flex items-center justify-between">
              <div>
                <div style={{ fontSize: 15, color: "#60a5fa", fontWeight: 700, fontFamily: FONT_ASSAMESE }}>
                  {isAssamese ? "ছাইট চুপাৰভাইজাৰ এপ" : "KARYO Field App"}
                </div>
                <div style={{ fontSize: isPortrait ? 25 : 22, fontWeight: 800, color: "#f8fafc", marginTop: 2 }}>
                  NH-27 Flyover Widening
                </div>
              </div>
              <div
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  backgroundColor: "rgba(37,99,235,0.22)",
                  border: "1px solid rgba(59,130,246,0.45)",
                  color: "#93c5fd",
                  fontSize: 15,
                  fontWeight: 700,
                  fontFamily: FONT_ASSAMESE,
                }}
              >
                {isAssamese ? "অসমীয়া" : "EN"}
              </div>
            </div>

            {/* Delivery Card */}
            <div
              style={{
                borderRadius: 24,
                background: "linear-gradient(155deg, rgba(15,23,42,0.96) 0%, rgba(15,23,42,0.82) 100%)",
                border: "1px solid rgba(148,163,184,0.22)",
                padding: isPortrait ? 22 : 18,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 14,
                    backgroundColor: "rgba(16,185,129,0.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Truck size={23} color="#10b981" />
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: "#f8fafc" }}>AS-01-GC-4821</div>
                  <div style={{ fontSize: 15, color: "#94a3b8", fontFamily: FONT_ASSAMESE }}>
                    {isAssamese ? "ডালমিয়া চিমেণ্ট • CH-884" : "Dalmia Cement • CH-884"}
                  </div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div style={{ padding: 14, borderRadius: 16, backgroundColor: "#090d16", border: "1px solid rgba(148,163,184,0.14)" }}>
                  <div style={{ fontSize: 14, color: "#64748b", fontFamily: FONT_ASSAMESE }}>
                    {isAssamese ? "অৰ্ডাৰ পৰিমাণ" : "Ordered Qty"}
                  </div>
                  <div className="tnum" style={{ fontSize: 24, fontWeight: 800, color: "#f8fafc", marginTop: 4 }}>
                    400 Bags
                  </div>
                </div>
                <div style={{ padding: 14, borderRadius: 16, backgroundColor: "rgba(239,68,68,0.14)", border: "1px solid rgba(239,68,68,0.45)" }}>
                  <div style={{ fontSize: 14, color: "#fca5a5", fontFamily: FONT_ASSAMESE }}>
                    {isAssamese ? "প্ৰাপ্ত পৰিমাণ" : "Received Qty"}
                  </div>
                  <div className="tnum" style={{ fontSize: 24, fontWeight: 800, color: "#fca5a5", marginTop: 4 }}>
                    358 Bags
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Photo Proof Slots */}
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: "#94a3b8", marginBottom: 10, fontFamily: FONT_ASSAMESE }}>
                {isAssamese ? "চালান আৰু প্ৰমাণ ফটো" : "Challan & Proof Photos"}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
                {[
                  { label: isAssamese ? "চালান" : "Challan", p: photo1 },
                  { label: isAssamese ? "ওজন স্লিপ" : "Weigh Slip", p: photo2 },
                  { label: isAssamese ? "সামগ্ৰী" : "Material", p: photo3 },
                ].map((slot) => (
                  <div
                    key={slot.label}
                    style={{
                      borderRadius: 18,
                      padding: isPortrait ? "18px 8px" : "15px 6px",
                      backgroundColor: slot.p > 0.5 ? "rgba(16,185,129,0.16)" : "#0f172a",
                      border: slot.p > 0.5 ? "1.5px solid #10b981" : "1.5px dashed rgba(148,163,184,0.3)",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    {slot.p > 0.5 ? <Check size={24} color="#34d399" /> : <Camera size={22} color="#64748b" />}
                    <span style={{ fontSize: 15, fontWeight: 700, color: slot.p > 0.5 ? "#6ee7b7" : "#94a3b8", fontFamily: FONT_ASSAMESE }}>
                      {slot.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Primary Confirm Button with Tap Ripple */}
            <div style={{ position: "relative", marginTop: 4 }}>
              {rippleProgress > 0 && rippleProgress < 1 && (
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 80,
                    height: 80,
                    marginLeft: -40,
                    marginTop: -40,
                    borderRadius: 999,
                    border: "3px solid rgba(167,243,208,0.85)",
                    scale: interpolate(rippleProgress, [0, 1], [0.4, 3.2]),
                    opacity: 1 - rippleProgress,
                    pointerEvents: "none",
                  }}
                />
              )}
              <div
                style={{
                  borderRadius: 20,
                  padding: "20px 18px",
                  background: tapConfirm
                    ? "linear-gradient(90deg, #059669 0%, #10b981 100%)"
                    : "linear-gradient(90deg, #2563eb 0%, #1d4ed8 100%)",
                  boxShadow: tapConfirm
                    ? "0 18px 44px rgba(16,185,129,0.45)"
                    : "0 18px 44px rgba(37,99,235,0.45)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  scale: btnScale,
                }}
              >
                {tapConfirm && <CheckCircle2 size={24} color="#ffffff" />}
                <span
                  style={{
                    fontSize: isAssamese ? 22 : 20,
                    fontWeight: 700,
                    color: "#ffffff",
                    fontFamily: FONT_ASSAMESE,
                  }}
                >
                  {isAssamese
                    ? tapConfirm
                      ? "নিশ্চিত কৰি জমা দিয়া হ’ল"
                      : "নিশ্চিত কৰি জমা দিয়ক"
                    : tapConfirm
                      ? "Confirmed & Synced"
                      : "Confirm & Submit GRN"}
                </span>
              </div>
            </div>

            {/* Bottom Home Indicator */}
            <div
              style={{
                width: 140,
                height: 5,
                borderRadius: 99,
                backgroundColor: "rgba(148,163,184,0.35)",
                alignSelf: "center",
                marginTop: 4,
              }}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
