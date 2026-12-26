// KIT · cellbody — a cell drawn as a cell, not a ball: lit body, nucleus + nucleolus, inner membrane, two mitochondria, vesicles
// (organelles only when r >= 40). From the Amgen × Soufflé long-form, 2026-12-22, after Nel called flat shapes "lacking".
// SVG: place inside an <svg>. `id` must be unique per cell (gradient id).
import React from "react";

export const CELL_TONES = { liver: ["#f7b3b0", "#d4646b", "#a83942"], target: ["#c9d6e3", "#7d93ab", "#4d6680"], other: ["#e3e3e3", "#b4b4b4", "#8a8a8a"] } as const;
export const CellBody: React.FC<{ x: number; y: number; r: number; tone?: keyof typeof CELL_TONES; id: string; nucleus?: boolean }> = ({ x, y, r, tone = "other", id, nucleus = true }) => {
  const c = CELL_TONES[tone];
  return (
    <g>
      <defs><radialGradient id={id} cx="0.38" cy="0.32" r="0.85"><stop offset="0" stopColor="#ffffff" stopOpacity={0.9} /><stop offset="0.25" stopColor={c[0]} /><stop offset="1" stopColor={c[1]} /></radialGradient></defs>
      <circle cx={x} cy={y + r * 0.06} r={r} fill="rgba(0,0,0,0.18)" />
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke={c[2]} strokeWidth={Math.max(3, r * 0.05)} />
      {nucleus ? <circle cx={x + r * 0.14} cy={y + r * 0.1} r={r * 0.34} fill={c[2]} opacity={0.85} /> : null}
      {/* restyle 12-22: inner membrane, nucleolus, two mitochondria, vesicles, so a cell reads as a cell, not a ball (only big enough cells) */}
      {nucleus && r >= 40 ? <>
        <circle cx={x} cy={y} r={r * 0.9} fill="none" stroke="#ffffff" strokeWidth={Math.max(1.5, r * 0.02)} opacity={0.55} />
        <circle cx={x + r * 0.06} cy={y + r * 0.16} r={r * 0.1} fill="#1f2a36" opacity={0.6} />
        {[[-0.42, -0.3, 35], [-0.3, 0.48, -20]].map(([a, b, rot], i) => (
          <ellipse key={i} cx={x + r * a} cy={y + r * b} rx={r * 0.17} ry={r * 0.075} fill="#e2a679" stroke="#b5764a" strokeWidth={Math.max(1.5, r * 0.02)} transform={`rotate(${rot} ${x + r * a} ${y + r * b})`} />
        ))}
        {[[0.45, -0.45], [0.55, 0.5], [-0.6, 0.12]].map(([a, b], i) => <circle key={i} cx={x + r * a} cy={y + r * b} r={r * 0.05} fill={c[2]} opacity={0.6} />)}
      </> : null}
    </g>
  );
};
