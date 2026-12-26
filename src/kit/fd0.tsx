// ─────────────────────────────────────────────────────────────────────────
// KIT · fd0 — shared drawings for the FDA trial-overhaul LONG (16:9), 2026-12-19. People, places and the form itself
// (OBJECT-THINKING E0): no timing lives here, every block passes progress in.
// Canvas 1920×1080; the white card shows x 40–1880, y 40–960; the chrome band is y 984–1080.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { COLORS, DISPLAY } from "./core";
import { line } from "./inovio";

export const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
export const full: React.CSSProperties = { position: "absolute", inset: 0 };
export const svgFull: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

/** a row centred on x, its top at y */
export const CentreAt: React.FC<{ x: number; y: number; children: React.ReactNode }> = ({ x, y, children }) => (
  <div style={{ ...abs(x - 900, y), width: 1800, display: "flex", justifyContent: "center" }}>{children}</div>
);
export const Shade: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => (
  <div style={{ ...abs(x - w / 2, y - 14), width: w, height: 28, borderRadius: "50%", background: "rgba(0,0,0,0.35)", filter: "blur(10px)", opacity: o }} />
);

/** gradients used by every drawing here; render once per <svg> that uses them, with the scene's own prefix */
export const Defs: React.FC<{ p: string }> = ({ p }) => (
  <defs>
    <linearGradient id={`${p}White`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#f1f1f1" /><stop offset="1" stopColor="#cdcdcd" /></linearGradient>
    <linearGradient id={`${p}Ink`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a5a5a" /><stop offset="0.5" stopColor="#383838" /><stop offset="1" stopColor="#202020" /></linearGradient>
    <linearGradient id={`${p}Grey`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c9c9c9" /><stop offset="0.55" stopColor="#a2a2a2" /><stop offset="1" stopColor="#777777" /></linearGradient>
    <linearGradient id={`${p}Red`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6a71" /><stop offset="0.5" stopColor="#F4212D" /><stop offset="1" stopColor="#b5121b" /></linearGradient>
    <linearGradient id={`${p}Skin`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eccab4" /><stop offset="0.6" stopColor="#d9ab90" /><stop offset="1" stopColor="#b88469" /></linearGradient>
    <linearGradient id={`${p}Hair`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a3a33" /><stop offset="1" stopColor="#1d1613" /></linearGradient>
  </defs>
);

// ── FORM FDA 1572 ─────────────────────────────────────────────────────────
// 440×600 units. `sig` 0..1 draws the signature; `h` crops the page (S13 shortens it).
export const FORM = { w: 440, h: 600 };
const SIG = "M 0 18 C 14 -26 30 -22 26 8 C 24 26 10 24 20 6 C 34 -16 44 -2 46 10 C 50 22 60 -6 68 2 C 74 10 78 16 90 0 C 100 -14 108 14 120 6 C 134 -4 140 12 168 -2";
export const Signature: React.FC<{ x: number; y: number; s?: number; p: number; color: string; w?: number }> = ({ x, y, s = 1, p, color, w = 6 }) =>
  p > 0 ? <path d={SIG} transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 2`} /> : null;

export const FormPage: React.FC<{ sig: number; sigColor: string; h?: number }> = ({ sig, sigColor, h = FORM.h }) => (
  <svg width={FORM.w} height={h} viewBox={`0 0 ${FORM.w} ${h}`} style={{ display: "block", overflow: "hidden", borderRadius: 10 }}>
    <rect width={FORM.w} height={h} fill="#fdfdfd" />
    <text x={28} y={66} style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 46, letterSpacing: "-0.04em" }} fill={COLORS.ink}>Form FDA 1572</text>
    <text x={28} y={102} style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 25, letterSpacing: "-0.03em" }} fill="#5b5b5b">Statement of Investigator</text>
    <rect x={28} y={122} width={384} height={4} fill={COLORS.ink} />
    {/* the numbered boxes: name and address, qualifications, sites, labs, review board */}
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={28} y={144 + i * 78} width={384} height={66} fill="none" stroke="#9c9c9c" strokeWidth={3} />
        <text x={40} y={172 + i * 78} style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 22 }} fill="#5b5b5b">{i + 1}.</text>
        <rect x={68} y={158 + i * 78} width={[190, 250, 160, 220][i]} height={11} rx={5} fill="#bdbdbd" />
        <rect x={68} y={182 + i * 78} width={[300, 210, 290, 260][i]} height={11} rx={5} fill="#dcdcdc" />
      </g>
    ))}
    <text x={28} y={566} style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 24, letterSpacing: "-0.03em" }} fill="#5b5b5b">Signature</text>
    <rect x={150} y={566} width={262} height={4} fill={COLORS.ink} />
    <Signature x={176} y={540} s={1.25} p={sig} color={sigColor} />
  </svg>
);

/** the form as a board with paper thickness, centred on (x, y), scaled by s */
export const FormBoard: React.FC<{ x: number; y: number; s?: number; sig?: number; sigColor?: string; h?: number; style?: React.CSSProperties }> = ({ x, y, s = 1, sig = 0, sigColor = COLORS.accent, h = FORM.h, style }) => (
  <div style={{ ...abs(x - (FORM.w * s) / 2, y - (FORM.h * s) / 2), width: FORM.w * s, height: h * s, ...style }}>
    <div style={{ width: FORM.w, height: h, transform: `scale(${s})`, transformOrigin: "0 0", borderRadius: 10, boxShadow: "3px 3px 0 #bdbdbd, 6px 6px 0 #a8a8a8, 9px 9px 0 #8f8f8f, 16px 24px 34px rgba(0,0,0,0.4)" }}>
      <FormPage sig={sig} sigColor={sigColor} h={h} />
    </div>
  </div>
);

// ── PEOPLE ────────────────────────────────────────────────────────────────
/** the investigator, waist up, 360×520 units, feet of the drawing at (x, foot). `look` turns the face: -1 left, 1 right */
export const Doctor: React.FC<{ p: string; x: number; foot: number; s?: number; look?: number; arm?: boolean }> = ({ p, x, foot, s = 1, look = 0, arm = false }) => (
  <g transform={`translate(${x} ${foot}) scale(${s}) translate(-180 -520)`}>
    {/* coat */}
    <path d="M 20 520 V 330 Q 22 252 112 232 L 150 218 H 210 L 248 232 Q 338 252 340 330 V 520 Z" fill={`url(#${p}White)`} stroke="#b9b9b9" strokeWidth={2} />
    <path d="M 92 520 V 372 M 268 520 V 372" stroke="#c4c4c4" strokeWidth={4} fill="none" />
    {/* shirt + lapels */}
    <path d="M 150 218 L 180 360 L 210 218 Z" fill="#4a4a4a" />
    <path d="M 150 216 L 118 246 L 150 330 L 180 520 L 182 362 Z" fill="#ffffff" stroke="#c0c0c0" strokeWidth={3} strokeLinejoin="round" />
    <path d="M 210 216 L 242 246 L 210 330 L 180 520 L 178 362 Z" fill="#f2f2f2" stroke="#b4b4b4" strokeWidth={3} strokeLinejoin="round" />
    <rect x={222} y={372} width={66} height={60} rx={6} fill="none" stroke="#bdbdbd" strokeWidth={4} />
    {/* neck + head */}
    <path d="M 152 168 H 208 V 224 Q 180 254 152 224 Z" fill="#b98a70" />
    <ellipse cx={180} cy={112} rx={62} ry={76} fill={`url(#${p}Skin)`} />
    <path d="M 114 112 Q 106 20 180 18 Q 254 20 246 112 Q 240 74 208 62 Q 160 78 130 64 Q 118 82 114 112 Z" fill={`url(#${p}Hair)`} />
    <g transform={`translate(${look * 16} 0)`}>
      {[-24, 24].map((d) => <circle key={d} cx={180 + d} cy={116} r={6} fill="#2a201c" />)}
      {[-24, 24].map((d) => <circle key={d} cx={180 + d} cy={116} r={19} fill="none" stroke="#2f2f2f" strokeWidth={4} />)}
      <path d="M 199 114 H 161" stroke="#2f2f2f" strokeWidth={4} />
      <path d="M 162 156 Q 180 166 198 156" fill="none" stroke="#7b4a3a" strokeWidth={5} strokeLinecap="round" />
    </g>
    {/* stethoscope */}
    <path d="M 138 232 Q 130 330 172 352 M 222 232 Q 232 330 188 352 M 180 352 V 392" fill="none" stroke="#262626" strokeWidth={9} strokeLinecap="round" />
    <circle cx={180} cy={406} r={17} fill="#262626" /><circle cx={180} cy={406} r={8} fill="#9d9d9d" />
    {arm ? <path d="M 300 330 Q 392 360 430 300" fill="none" stroke="#e9e9e9" strokeWidth={54} strokeLinecap="round" /> : null}
  </g>
);

const SHIRTS = ["#6f6f6f", "#8d8d8d", "#565656", "#7d7d7d"];
/** a patient in an infusion chair, side-on, facing right, 330×430 units, floor at `foot`; the drip bag hangs on its pole */
export const ChairPatient: React.FC<{ p: string; x: number; foot: number; s?: number; v?: number; pole?: boolean }> = ({ p, x, foot, s = 1, v = 0, pole = true }) => (
  <g transform={`translate(${x} ${foot}) scale(${s}) translate(-165 -430)`}>
    {pole ? <>
    {/* pole + bag behind the chair */}
    <path d="M 38 428 V 22 H 78" fill="none" stroke="#8b8b8b" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 12 428 H 66" stroke="#8b8b8b" strokeWidth={10} strokeLinecap="round" />
    <rect x={54} y={30} width={50} height={78} rx={12} fill="#ffffff" stroke="#9a9a9a" strokeWidth={4} />
    <rect x={59} y={62} width={40} height={41} rx={8} fill="#c9c9c9" />
    <path d="M 79 108 C 80 190 150 190 196 262" fill="none" stroke="#a9a9a9" strokeWidth={4} /></> : null}
    {/* chair */}
    <path d="M 92 168 Q 86 150 108 150 Q 128 150 132 172 L 152 300 H 268 Q 286 300 286 318 V 340 H 132 Q 116 340 112 322 Z" fill={`url(#${p}Ink)`} />
    <path d="M 148 340 V 396 M 262 340 V 396 M 128 420 H 284" stroke="#4d4d4d" strokeWidth={12} strokeLinecap="round" />
    <rect x={136} y={392} width={140} height={18} rx={8} fill="#4d4d4d" />
    {/* legs, torso, arm */}
    <path d="M 168 286 H 262 Q 282 286 284 306 L 292 404" fill="none" stroke="#3d4450" strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 284 416 H 326" stroke="#262626" strokeWidth={24} strokeLinecap="round" />
    <path d="M 134 186 Q 142 152 176 154 Q 206 158 206 196 L 210 300 H 152 Z" fill={SHIRTS[v % 4]} />
    <path d="M 176 190 Q 184 246 236 262" fill="none" stroke={SHIRTS[(v + 1) % 4]} strokeWidth={28} strokeLinecap="round" />
    <circle cx={246} cy={264} r={14} fill={`url(#${p}Skin)`} />
    {/* head */}
    <path d="M 164 128 H 192 V 162 H 164 Z" fill="#b98a70" />
    <ellipse cx={182} cy={94} rx={36} ry={42} fill={`url(#${p}Skin)`} />
    {v % 3 === 1 ? <path d="M 146 150 Q 132 46 184 46 Q 214 48 214 78 Q 190 72 174 88 Q 172 130 160 152 Z" fill={`url(#${p}Hair)`} /> : (
      <path d="M 146 108 Q 138 46 184 48 Q 216 50 216 78 Q 192 70 172 82 Q 170 100 158 112 Z" fill={v % 3 === 2 ? "#8d8681" : `url(#${p}Hair)`} />
    )}
    <circle cx={202} cy={94} r={4} fill="#2a201c" />
  </g>
);

/** a plain person, head and shoulders, 150×190 units, standing on `foot` */
export const Head: React.FC<{ x: number; foot: number; s?: number; fill: string; v?: number; hair?: string }> = ({ x, foot, s = 1, fill, v = 0, hair }) => (
  <g transform={`translate(${x} ${foot}) scale(${s}) translate(-75 -190)`}>
    {hair && v % 2 === 1 ? <path d="M 34 60 Q 30 4 75 4 Q 120 4 116 60 L 118 104 H 32 Z" fill={hair} /> : null}
    <path d="M 4 190 V 158 Q 4 112 54 106 L 58 88 H 92 L 96 106 Q 146 112 146 158 V 190 Z" fill={fill} />
    <ellipse cx={75} cy={54} rx={36} ry={42} fill={fill} />
    {hair ? <path d="M 38 52 Q 36 8 75 8 Q 114 8 112 52 Q 100 30 75 32 Q 50 30 38 52 Z" fill={hair} /> : null}
  </g>
);

// ── PLACES ────────────────────────────────────────────────────────────────
/** the FDA: a civic front with a pediment and columns; its name on the frieze. 460×420 units, ground at `foot` */
export const FdaHall: React.FC<{ p: string; x: number; foot: number; s?: number }> = ({ p, x, foot, s = 1 }) => (
  <g transform={`translate(${x} ${foot}) scale(${s}) translate(-230 -420)`}>
    <path d="M 10 130 L 230 20 L 450 130 Z" fill={`url(#${p}White)`} stroke="#bdbdbd" strokeWidth={3} strokeLinejoin="round" />
    <rect x={22} y={130} width={416} height={84} fill={`url(#${p}Ink)`} />
    <text x={230} y={196} textAnchor="middle" style={{ ...line(74, COLORS.paper) }} fill={COLORS.paper}>FDA</text>
    <rect x={40} y={214} width={380} height={158} fill="#8d8d8d" />
    <rect x={196} y={254} width={68} height={118} rx={4} fill="#2d2d2d" />
    {[48, 124, 296, 372].map((c) => <rect key={c} x={c} y={214} width={40} height={158} fill={`url(#${p}White)`} stroke="#bdbdbd" strokeWidth={2} />)}
    <rect x={14} y={372} width={432} height={24} fill={`url(#${p}White)`} /><rect x={0} y={396} width={460} height={24} fill={`url(#${p}Grey)`} />
  </g>
);

/** a black strip under the chrome mark, so an ink scene that runs to the frame foot never sits behind the logo */
export const Foot: React.FC = () => <div style={{ ...abs(0, 950), width: 1920, height: 130, background: "linear-gradient(180deg, rgba(0,0,0,0), #000 26%)" }} />;

/** a standing person, side-on, 170×430 units, feet at (x, foot); `dir` 1 faces right. `coat` = a white-coat length top */
export const Stander: React.FC<{ p: string; x: number; foot: number; s?: number; dir?: 1 | -1; coat?: boolean; top?: string; legs?: string; v?: number; hold?: "clipboard" | "none"; step?: number }> = ({
  p, x, foot, s = 1, dir = 1, coat = false, top = "#7a7a7a", legs = "#3d4450", v = 0, hold = "none", step = 0 }) => (
  <g transform={`translate(${x} ${foot}) scale(${s * dir} ${s}) translate(-85 -430)`}>
    <path d={`M 78 250 L ${70 - 26 * step} 412`} stroke={legs} strokeWidth={36} strokeLinecap="round" /><path d={`M 92 250 L ${100 + 26 * step} 412`} stroke={legs} strokeWidth={36} strokeLinecap="round" />
    <path d={`M ${66 - 26 * step} 420 h 34 M ${96 + 26 * step} 420 h 34`} stroke="#1f1f1f" strokeWidth={20} strokeLinecap="round" />
    <path d={coat ? "M 44 150 Q 46 112 84 110 Q 124 112 126 150 L 134 318 H 38 Z" : "M 46 150 Q 48 112 84 110 Q 122 112 124 150 L 122 268 H 50 Z"} fill={coat ? `url(#${p}White)` : top} stroke={coat ? "#b5b5b5" : "none"} strokeWidth={3} />
    {coat ? <path d="M 100 114 L 112 160 L 112 318" fill="none" stroke="#bdbdbd" strokeWidth={4} /> : null}
    <path d="M 74 84 H 98 V 118 H 74 Z" fill="#b98a70" />
    <ellipse cx={90} cy={54} rx={33} ry={39} fill={`url(#${p}Skin)`} />
    {v % 3 === 1 ? <path d="M 56 112 Q 42 10 92 10 Q 120 12 120 40 Q 98 34 82 50 Q 80 92 70 114 Z" fill={`url(#${p}Hair)`} /> : (
      <path d="M 56 66 Q 50 10 92 12 Q 122 14 122 40 Q 98 32 80 44 Q 78 62 68 72 Z" fill={v % 3 === 2 ? "#8d8681" : `url(#${p}Hair)`} />
    )}
    <circle cx={108} cy={54} r={4} fill="#2a201c" />
    {hold === "clipboard" ? (
      <>
        <g transform="rotate(12 160 190)"><rect x={138} y={146} width={62} height={84} rx={5} fill="#6b4a36" /><rect x={144} y={156} width={50} height={68} fill="#fff" /><rect x={158} y={140} width={22} height={14} rx={4} fill="#9a9a9a" />
          <path d="M 150 172 h 36 M 150 186 h 30 M 150 200 h 36" stroke="#a5a5a5" strokeWidth={5} /></g>
        <path d="M 88 150 Q 96 218 146 206" fill="none" stroke={coat ? "#dcdcdc" : top} strokeWidth={26} strokeLinecap="round" />
        <circle cx={150} cy={206} r={12} fill={`url(#${p}Skin)`} />
      </>
    ) : (
      <>
        <path d="M 86 150 Q 92 210 88 256" fill="none" stroke={coat ? "#dcdcdc" : "rgba(0,0,0,0.28)"} strokeWidth={24} strokeLinecap="round" />
        <circle cx={88} cy={266} r={12} fill={`url(#${p}Skin)`} />
      </>
    )}
  </g>
);

/** a sheet-fed archive box: the paperwork that goes to the agency. 150×110 units, foot at y */
export const PaperBox: React.FC<{ p: string; x: number; foot: number; s?: number; dim?: boolean }> = ({ p, x, foot, s = 1, dim }) => (
  <g transform={`translate(${x} ${foot}) scale(${s}) translate(-75 -110)`}>
    <path d="M 14 6 H 128 V 26 H 14 Z" fill="#fff" stroke="#c2c2c2" strokeWidth={2} /><path d="M 22 0 H 136 V 20 H 22 Z" fill="#f4f4f4" stroke="#c2c2c2" strokeWidth={2} />
    <rect x={2} y={20} width={146} height={90} rx={5} fill={dim ? "#8d8d8d" : `url(#${p}White)`} stroke={dim ? "#777" : "#b0b0b0"} strokeWidth={3} />
    <rect x={54} y={42} width={42} height={14} rx={7} fill="#4a4a4a" /><rect x={30} y={72} width={90} height={8} rx={4} fill={dim ? "#777" : "#c4c4c4"} />
  </g>
);
