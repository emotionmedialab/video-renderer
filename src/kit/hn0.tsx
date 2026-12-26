// KIT · hn0 — Harmony × Neurelis REEL (9:16, 2026-12-21): drawings shared by hn1–hn4. Limits: FACTS.md "Drawing limits".
// timer = one seizure EPISODE (never a person) · red timer = treated with any available medicine · open case = the $585M, still Harmony's
import React from "react";
import { lerp } from "./elora";
import { line } from "./inovio";
import { K, P, R } from "./ml0";

/** gradients used by <Timer>: once per <Svg> */
export const TimerDefs: React.FC = () => (
  <defs>
    <radialGradient id="hnFace" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#ffffff" /><stop offset="0.65" stopColor="#ececec" /><stop offset="1" stopColor="#b5b5b5" /></radialGradient>
    <radialGradient id="hnHot" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#ff7a80" /><stop offset="0.5" stopColor={R} /><stop offset="1" stopColor="#a80f18" /></radialGradient>
    <linearGradient id="hnRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d9d9d9" /><stop offset="1" stopColor="#6a6a6a" /></linearGradient>
  </defs>
);
/** a stopwatch of radius 100·s. `flip` 0..1 turns it over once, to its red face */
export const Timer: React.FC<{ x: number; y: number; s: number; a: number; flip?: number; dim?: number }> = ({ x, y, s, a, flip = 0, dim = 0 }) => {
  const hot = flip > 0.5, w = Math.max(0.04, Math.abs(Math.cos(Math.PI * flip)));
  const ink = hot ? P : "#2a2a2a";
  return (
    <g transform={`translate(${x} ${y}) scale(${s * w} ${s})`} opacity={1 - dim}>
      <rect x={-15} y={-134} width={30} height={34} rx={8} fill="#a9a9a9" />
      <rect x={-27} y={-146} width={54} height={20} rx={9} fill="#cfcfcf" />
      <circle r={102} fill="url(#hnRim)" />
      <circle r={84} fill={hot ? "url(#hnHot)" : "url(#hnFace)"} />
      {[0, 90, 180, 270].map((d) => <rect key={d} x={-5} y={-76} width={10} height={18} rx={4} fill={ink} transform={`rotate(${d})`} opacity={0.7} />)}
      <path d="M 0 0 V -54" stroke={ink} strokeWidth={13} strokeLinecap="round" transform={`rotate(${a})`} />
      <circle r={11} fill={ink} />
    </g>
  );
};
/** the 100 episodes of S1 and S12: same seats both times; the first fifteen are the treated ones */
export const GRID = { x0: 126, y0: 700, step: 92, s: 0.36 };
export const seat = (i: number) => ({ x: GRID.x0 + (i % 10) * GRID.step, y: GRID.y0 + Math.floor(i / 10) * GRID.step, a: (i * 137) % 360 });

/** Valtoco's sprayer (label photos): all white, rounded nozzle up, two legs, plunger in the middle. 500 tall about (x, y) */
export const Sprayer: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="hnBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#cfcfcf" /><stop offset="0.28" stopColor="#ffffff" /><stop offset="0.7" stopColor="#f1f1f1" /><stop offset="1" stopColor="#a9a9a9" /></linearGradient>
      <linearGradient id="hnPlg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b2b2b2" /><stop offset="0.35" stopColor="#f4f4f4" /><stop offset="1" stopColor="#8f8f8f" /></linearGradient>
    </defs>
    <rect x={-30} y={-40} width={60} height={270} fill="url(#hnPlg)" stroke="#8a8a8a" strokeWidth={3} />
    <rect x={-64} y={216} width={128} height={34} rx={15} fill="url(#hnPlg)" stroke="#8a8a8a" strokeWidth={3} />
    <path d="M -34 -214 Q -34 -250 0 -250 Q 34 -250 34 -214 L 46 -84 Q 50 -62 78 -54 Q 138 -40 148 14 L 164 168 Q 166 192 142 192 H 116 Q 96 192 94 172 L 84 62 Q 82 40 60 40 H -60 Q -82 40 -84 62 L -94 172 Q -96 192 -116 192 H -142 Q -166 192 -164 168 L -148 14 Q -138 -40 -78 -54 Q -50 -62 -46 -84 Z" fill="url(#hnBody)" stroke="#9a9a9a" strokeWidth={4} strokeLinejoin="round" />
    <path d="M -16 -216 L -24 -84" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
    <path d="M -122 -8 L -138 160" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
    <path d="M -46 -84 Q 0 -70 46 -84" fill="none" stroke="#bdbdbd" strokeWidth={5} />
    <circle cy={-246} r={6} fill="#777" />
  </g>
);

/** one strapped bundle of notes, seen from its long side */
export const Bundle: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={5} fill="#a8c19a" />
    {[0.3, 0.55, 0.8].map((k) => <rect key={k} x={x + 4} y={y + h * k} width={w - 8} height={2} fill="#7d9a70" />)}
    <rect x={x} y={y} width={w} height={h * 0.16} rx={4} fill="#d3e2c9" />
    <rect x={x + w / 2 - 34} y={y} width={68} height={h} fill="#f2efe4" />
    <rect x={x} y={y + h - 3} width={w} height={3} fill="#57704c" />
  </g>
);

// ── the case of cash (S2, S11). Hinge line at (540, y); lid angle 0 = shut, 100 = open ──
const LID = 400;
export const CASE = { back: 350, front: 406, depth: LID * 0.42, face: 168 };
export const MoneyCase: React.FC<{ y: number; deg: number }> = ({ y, deg }) => {
  const a = (deg * Math.PI) / 180, h = LID * Math.sin(a), f = LID * Math.cos(a);
  const ty = y - h + f * 0.42, tw = CASE.back * (1 + f * 0.0004), yf = y + CASE.depth, inside = ty < y;
  const quad = (k: number, d: number) => `M ${540 - CASE.back + k} ${y - d} L ${540 - tw + k} ${ty + d} L ${540 + tw - k} ${ty + d} L ${540 + CASE.back - k} ${y - d} Z`;
  const lid = (
    <g>
      <path d={quad(0, 0)} fill={inside ? "#1a1a1a" : "url(#hnLth)"} stroke="#0c0c0c" strokeWidth={14} strokeLinejoin="round" />
      {inside && y - ty > 60 ? <path d={quad(30, 24)} fill="#565656" stroke="#707070" strokeWidth={4} strokeLinejoin="round" /> : null}
    </g>
  );
  return (
    <g>
      <defs><linearGradient id="hnLth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4d4d4d" /><stop offset="0.4" stopColor="#2c2c2c" /><stop offset="1" stopColor="#141414" /></linearGradient></defs>
      {inside ? lid : null}
      <path d={`M ${540 - CASE.back} ${y} H ${540 + CASE.back} L ${540 + CASE.front} ${yf} H ${540 - CASE.front} Z`} fill="#0f0f0f" stroke="#0c0c0c" strokeWidth={14} strokeLinejoin="round" />
      {inside ? [0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => {
        const k = (r + 0.1) / 3, hw = lerp(CASE.back, CASE.front, k) - 22, w = (hw * 2) / 4;
        return <Bundle key={`${r}${c}`} x={540 - hw + c * w + 4} y={y + 8 + r * 52} w={w - 8} h={52} />;
      })) : null}
      {inside ? null : lid}
      <path d={`M ${540 - CASE.front} ${yf} H ${540 + CASE.front} V ${yf + CASE.face - 30} Q ${540 + CASE.front} ${yf + CASE.face} ${540 + CASE.front - 30} ${yf + CASE.face} H ${540 - CASE.front + 30} Q ${540 - CASE.front} ${yf + CASE.face} ${540 - CASE.front} ${yf + CASE.face - 30} Z`} fill="url(#hnLth)" stroke="#0c0c0c" strokeWidth={8} />
      {[-290, 290].map((d) => <g key={d}><rect x={540 + d - 34} y={yf + 8} width={68} height={44} rx={8} fill="#c9c9c9" /><rect x={540 + d - 18} y={yf + 20} width={36} height={18} rx={6} fill="#777" /></g>)}
      <text x={540} y={yf + 112} textAnchor="middle" style={line(72, P)} fill={P}>Harmony</text>
    </g>
  );
};

/** Neurelis' building: a glass office block with a lower wing, its name on the roof band. 580 wide, 650 tall, foot at y. `lit` 0..1 turns the name band red */
export const Building: React.FC<{ x: number; y: number; s?: number; lit?: number }> = ({ x, y, s = 1, lit = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="hnGl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dcebf2" /><stop offset="0.45" stopColor="#8fb0c0" /><stop offset="0.55" stopColor="#a9c5d2" /><stop offset="1" stopColor="#5d7f90" /></linearGradient>
      <linearGradient id="hnWl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d2d2d2" /></linearGradient>
    </defs>
    {/* lower wing, behind */}
    <rect x={130} y={-330} width={160} height={330} fill="#bdbdbd" /><rect x={130} y={-344} width={168} height={20} rx={4} fill="#8f8f8f" />
    {[0, 1, 2].map((r) => <rect key={r} x={186} y={-296 + r * 96} width={88} height={64} rx={4} fill="url(#hnGl)" />)}
    {/* main block */}
    <rect x={-290} y={-560} width={460} height={560} rx={6} fill="url(#hnWl)" stroke="#9a9a9a" strokeWidth={3} />
    {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={-266 + c * 105} y={-528 + r * 108} width={97} height={90} rx={4} fill="url(#hnGl)" />))}
    {/* name band on the roof */}
    <rect x={-240} y={-574} width={12} height={20} fill="#777" /><rect x={108} y={-574} width={12} height={20} fill="#777" />
    <rect x={-302} y={-680} width={484} height={112} rx={12} fill={K} /><rect x={-302} y={-680} width={484} height={112} rx={12} fill={R} opacity={lit} />
    <text x={-60} y={-596} textAnchor="middle" style={line(82, P)} fill={P}>Neurelis</text>
    {/* ground floor: glass entrance under a canopy */}
    <rect x={-266} y={-186} width={110} height={160} rx={4} fill="url(#hnGl)" /><rect x={36} y={-186} width={110} height={160} rx={4} fill="url(#hnGl)" />
    <rect x={-150} y={-180} width={180} height={180} fill="#2c3a41" />
    <rect x={-142} y={-172} width={80} height={172} fill="#49616c" /><rect x={-58} y={-172} width={80} height={172} fill="#49616c" />
    <rect x={-74} y={-104} width={6} height={44} rx={3} fill="#e6e6e6" /><rect x={-52} y={-104} width={6} height={44} rx={3} fill="#e6e6e6" />
    <rect x={-176} y={-200} width={232} height={22} rx={5} fill="#5a5a5a" />
  </g>
);
