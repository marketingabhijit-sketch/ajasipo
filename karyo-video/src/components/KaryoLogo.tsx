import React from "react";

export const KaryoLogo: React.FC<{
  size?: "sm" | "md" | "lg";
  subtitle?: string;
}> = ({ size = "md", subtitle }) => {
  const box = size === "lg" ? 116 : size === "md" ? 56 : 40;
  const radius = size === "lg" ? 28 : size === "md" ? 14 : 10;
  const wordSize = size === "lg" ? 86 : size === "md" ? 36 : 26;
  const letterSize = size === "lg" ? 64 : size === "md" ? 30 : 21;

  return (
    <div className="flex items-center gap-4">
      <div
        style={{
          width: box,
          height: box,
          borderRadius: radius,
          background: "linear-gradient(145deg, #2563eb 0%, #1d4ed8 55%, #0f172a 100%)",
          border: "1.5px solid rgba(147,197,253,0.45)",
          boxShadow: "0 20px 60px rgba(37,99,235,0.42)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontSize: letterSize,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          K
        </span>
      </div>
      <div className="flex flex-col leading-none">
        <span
          style={{
            fontSize: wordSize,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: "#f8fafc",
            lineHeight: 1,
          }}
        >
          KARYO
        </span>
        {subtitle && (
          <span
            style={{
              marginTop: size === "lg" ? 12 : 6,
              fontSize: size === "lg" ? 22 : 14,
              fontWeight: 500,
              letterSpacing: "0.06em",
              color: "#94a3b8",
            }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};
