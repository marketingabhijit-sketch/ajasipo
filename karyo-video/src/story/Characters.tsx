import React from "react";

/** Exact real KARYO logo mark copied verbatim from src/components/ui/index.tsx */
export const RealKaryoMark: React.FC<{ size?: number; inverted?: boolean }> = ({
  size = 56,
  inverted = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="KARYO Logo"
    style={{ flexShrink: 0 }}
  >
    <rect width="32" height="32" rx="8" fill={inverted ? "#FFFFFF" : "#0F172A"} />
    <path
      d="M10.5 8.5V23.5"
      stroke={inverted ? "#0F172A" : "#FFFFFF"}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M21.5 8.5L13.5 16L21.5 23.5"
      stroke={inverted ? "#2563EB" : "#60A5FA"}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export type MrsDasExpression = "smile" | "worried" | "calm" | "joy";
export type MrsDasPose = "standing" | "phone" | "desk" | "clapping";

/**
 * Reusable warm illustrated rig for Mrs. Das.
 * Same face proportions, hair bun, round glasses, red bindi, and Assamese mekhela-chador palette in every scene.
 */
export const CharacterMrsDas: React.FC<{
  size?: number;
  expression?: MrsDasExpression;
  pose?: MrsDasPose;
  clapPhase?: number;
}> = ({ size = 280, expression = "smile", pose = "standing", clapPhase = 0 }) => {
  const browOffset = expression === "worried" ? 3 : 0;
  const mouthPath =
    expression === "worried"
      ? "M90 98 Q100 92 110 98"
      : expression === "joy"
        ? "M88 94 Q100 107 112 94"
        : expression === "calm"
          ? "M91 96 Q100 101 109 96"
          : "M90 95 Q100 104 110 95";

  const clapShift = pose === "clapping" ? Math.sin(clapPhase) * 6 : 0;

  return (
    <svg
      width={size}
      height={size * 1.32}
      viewBox="0 0 200 264"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Back Hair Bun */}
      <circle cx="100" cy="40" r="22" fill="#27211F" />
      <ellipse cx="100" cy="64" rx="34" ry="30" fill="#2F2724" />
      {/* Tiny hair sheen */}
      <path d="M77 49 Q100 35 123 49" stroke="#4A3D38" strokeWidth="3" strokeLinecap="round" opacity="0.65" />

      {/* Torso: Warm Assamese ivory mekhela-chador with mustard-gold & rust border */}
      <path
        d="M46 250 C48 176 68 144 100 144 C132 144 152 176 154 250 Z"
        fill="#FFFDF7"
        stroke="#E7DCC7"
        strokeWidth="2.5"
      />
      {/* Traditional shoulder chador drape */}
      <path
        d="M66 150 L138 228 L122 248 L52 164 Z"
        fill="#FDE68A"
        opacity="0.88"
      />
      <path
        d="M71 148 L143 226"
        stroke="#B45309"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M57 166 L127 244"
        stroke="#9A3412"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />

      {/* Neck (tucked seamlessly behind chin and torso) */}
      <rect x="88" y="102" width="24" height="48" rx="6" fill="#D59F78" />
      <ellipse cx="100" cy="116" rx="14" ry="5" fill="#BF8964" opacity="0.45" />

      {/* Small gold stud earrings */}
      <circle cx="67" cy="84" r="3.5" fill="#D97706" />
      <circle cx="133" cy="84" r="3.5" fill="#D97706" />

      {/* Ears */}
      <ellipse cx="68" cy="81" rx="5.5" ry="9" fill="#D59F78" />
      <ellipse cx="132" cy="81" rx="5.5" ry="9" fill="#D59F78" />

      {/* Identical Face Shape across all scenes */}
      <ellipse cx="100" cy="78" rx="31" ry="36" fill="#DDA982" />
      {/* Soft warm cheeks */}
      <ellipse cx="82" cy="88" rx="7" ry="4" fill="#E68A73" opacity="0.28" />
      <ellipse cx="118" cy="88" rx="7" ry="4" fill="#E68A73" opacity="0.28" />

      {/* Front parted hair */}
      <path
        d="M69 72 C70 46 86 42 100 44 C114 42 130 46 131 72 C125 56 112 52 100 56 C88 52 75 56 69 72 Z"
        fill="#27211F"
      />

      {/* Small red Assamese bindi */}
      <circle cx="100" cy="64" r="2.7" fill="#DC2626" />

      {/* Eyebrows */}
      <path
        d={`M80 ${69 + browOffset} Q87 ${65 - browOffset * 0.6} 93 ${68}`}
        stroke="#2F2724"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d={`M107 ${68} Q113 ${65 - browOffset * 0.6} 120 ${69 + browOffset}`}
        stroke="#2F2724"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Eyes */}
      <circle cx="87" cy="77" r="3.4" fill="#1F1917" />
      <circle cx="113" cy="77" r="3.4" fill="#1F1917" />
      <circle cx="88.2" cy="75.8" r="1.1" fill="#FFFFFF" />
      <circle cx="114.2" cy="75.8" r="1.1" fill="#FFFFFF" />

      {/* Signature thin round glasses */}
      <circle cx="87" cy="78" r="10.5" stroke="#574337" strokeWidth="2.1" />
      <circle cx="113" cy="78" r="10.5" stroke="#574337" strokeWidth="2.1" />
      <path d="M97.5 78 H102.5" stroke="#574337" strokeWidth="2.1" />

      {/* Gentle nose */}
      <path d="M100 81 L98 89 Q100 91 102 89" stroke="#BD865E" strokeWidth="1.9" strokeLinecap="round" />

      {/* Expression Mouth */}
      <path d={mouthPath} stroke="#7C3A2D" strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* Pose Arms */}
      {pose === "clapping" && (
        <g>
          <path d={`M58 176 Q74 162 ${95 - clapShift} 168`} stroke="#DDA982" strokeWidth="13" strokeLinecap="round" />
          <path d={`M142 176 Q126 162 ${105 + clapShift} 168`} stroke="#DDA982" strokeWidth="13" strokeLinecap="round" />
          <ellipse cx={94 - clapShift} cy="166" rx="9" ry="7" fill="#E3B38F" />
          <ellipse cx={106 + clapShift} cy="166" rx="9" ry="7" fill="#E3B38F" />
        </g>
      )}

      {pose === "phone" && (
        <g>
          <path d="M142 178 Q144 148 134 128" stroke="#DDA982" strokeWidth="13" strokeLinecap="round" />
          <rect x="122" y="106" width="22" height="36" rx="5" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <rect x="125" y="110" width="16" height="24" rx="2" fill="#3B82F6" opacity="0.7" />
        </g>
      )}

      {pose === "desk" && (
        <g>
          <path d="M58 176 Q66 196 86 202" stroke="#DDA982" strokeWidth="13" strokeLinecap="round" />
          <path d="M142 176 Q134 196 114 202" stroke="#DDA982" strokeWidth="13" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

export type RiyaExpression = "hopeful" | "searching" | "joy";
export type RiyaPose = "card" | "stage" | "wave";

/**
 * Reusable warm illustrated rig for Riya (daughter).
 * Same face proportions, pigtails, coral ribbons, and neat school kurta in every scene.
 */
export const CharacterRiya: React.FC<{
  size?: number;
  expression?: RiyaExpression;
  pose?: RiyaPose;
  waveAngle?: number;
}> = ({ size = 200, expression = "hopeful", pose = "card", waveAngle = 0 }) => {
  const mouthPath =
    expression === "searching"
      ? "M93 98 Q100 95 107 98"
      : expression === "joy"
        ? "M88 94 Q100 108 112 94"
        : "M91 96 Q100 103 109 96";

  return (
    <svg
      width={size}
      height={size * 1.28}
      viewBox="0 0 200 256"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Signature twin pigtails */}
      <ellipse cx="56" cy="78" rx="18" ry="26" fill="#231D1B" transform="rotate(-14 56 78)" />
      <ellipse cx="144" cy="78" rx="18" ry="26" fill="#231D1B" transform="rotate(14 144 78)" />
      {/* Coral hair ribbons */}
      <circle cx="67" cy="60" r="8" fill="#DC2626" />
      <circle cx="133" cy="60" r="8" fill="#DC2626" />

      {/* School Kurta / Frock */}
      <path
        d="M54 246 C58 174 72 146 100 146 C128 146 142 174 146 246 Z"
        fill="#1E3A8A"
      />
      {/* Crisp white school collar */}
      <path
        d="M84 146 L100 172 L116 146 Z"
        fill="#FFFFFF"
      />
      <rect x="64" y="196" width="72" height="5" rx="2.5" fill="#DC2626" opacity="0.85" />

      {/* Neck (tucked seamlessly behind chin and collar) */}
      <rect x="89" y="102" width="22" height="50" rx="6" fill="#DCA986" />
      <ellipse cx="100" cy="117" rx="13" ry="4.5" fill="#C48F6B" opacity="0.42" />

      {/* Ears */}
      <ellipse cx="69" cy="82" rx="5" ry="8" fill="#DCA986" />
      <ellipse cx="131" cy="82" rx="5" ry="8" fill="#DCA986" />

      {/* Face */}
      <ellipse cx="100" cy="80" rx="30" ry="34" fill="#E3B391" />
      <ellipse cx="81" cy="89" rx="6.5" ry="4" fill="#F08A78" opacity="0.34" />
      <ellipse cx="119" cy="89" rx="6.5" ry="4" fill="#F08A78" opacity="0.34" />

      {/* Bangs */}
      <path
        d="M70 72 C72 47 88 44 100 44 C112 44 128 47 130 72 C121 59 112 58 100 62 C88 58 79 59 70 72 Z"
        fill="#231D1B"
      />

      {/* Bright Eyes */}
      <circle cx="87" cy="79" r="4.2" fill="#1B1514" />
      <circle cx="113" cy="79" r="4.2" fill="#1B1514" />
      <circle cx="88.5" cy="77.2" r="1.5" fill="#FFFFFF" />
      <circle cx="114.5" cy="77.2" r="1.5" fill="#FFFFFF" />

      {/* Soft brows */}
      <path d="M81 70 Q87 67 92 70" stroke="#231D1B" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M108 70 Q113 67 119 70" stroke="#231D1B" strokeWidth="2.1" strokeLinecap="round" />

      {/* Small smile / searching mouth */}
      <path d={mouthPath} stroke="#7C3A2D" strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* Pose: Holding School Invitation Card */}
      {pose === "card" && (
        <g>
          <path d="M68 178 Q86 184 96 176" stroke="#E3B391" strokeWidth="11" strokeLinecap="round" />
          <path d="M132 178 Q114 184 104 176" stroke="#E3B391" strokeWidth="11" strokeLinecap="round" />
          <rect x="78" y="152" width="44" height="52" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.5" transform="rotate(-6 100 178)" />
          <polygon points="100,164 103,172 112,172 105,177 107,185 100,180 93,185 95,177 88,172 97,172" fill="#F59E0B" />
        </g>
      )}

      {/* Pose: Waving happily from stage */}
      {pose === "wave" && (
        <g transform={`rotate(${waveAngle} 142 162)`}>
          <path d="M138 172 Q158 140 162 112" stroke="#E3B391" strokeWidth="12" strokeLinecap="round" />
          <circle cx="162" cy="108" r="8" fill="#E3B391" />
        </g>
      )}

      {/* Pose: Quietly standing on stage */}
      {pose === "stage" && (
        <g>
          <path d="M64 178 Q72 204 82 214" stroke="#E3B391" strokeWidth="11" strokeLinecap="round" />
          <path d="M136 178 Q128 204 118 214" stroke="#E3B391" strokeWidth="11" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
