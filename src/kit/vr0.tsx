// KIT · vr0 — the cast of the volrustomig LONG (16:9, 2026-12-26): one look each (PLAN.md). No timing here.
import React from "react";
import { Img, staticFile } from "remotion";
import { useP3, useZ } from "./camera";
import { abs, full } from "./fd0";
import { Grad, K, P, R, T, TCell } from "./gz0";
import { Seated, Svg } from "./im0";
import { RingR } from "./lo0";
import { DISPLAY } from "./core";

export const PLUM = "#8d1458", BLUE = "#3f86c6", AMB = "#e79a2b", TEAL = "#1d9a8a";
export const DefsV: React.FC = () => (
  <defs>
    <Grad id="vrGl" c={["#c9d2d8", "#ffffff", "#e9eff2", "#a3aeb5"]} /><Grad id="vrSt" c={["#7f868c", "#f3f5f6", "#c3c9cd", "#6c7277"]} /><Grad id="vrDk" c={["#4b5157", "#2a2d31", "#141517"]} />
    <Grad id="vrPl" c={["#d0639b", "#8d1458", "#4f0830"]} /><Grad id="vrPlL" c={["#e59bbf", "#b8387c", "#7b1149"]} /><Grad id="vrTe" c={["#7fdccf", "#1d9a8a", "#0c5a50"]} /><Grad id="vrTeL" c={["#b2ebe3", "#4dbcae", "#1d8577"]} /><Grad id="vrAm" c={["#ffd594", "#e79a2b", "#94590c"]} /><Grad id="vrAmL" c={["#ffe7c0", "#f2b658", "#bf7c1c"]} />
    <Grad id="vrBl" c={["#a9d3f3", "#3f86c6", "#1c4d7c"]} /><Grad id="vrGr" c={["#d3d9dd", "#939ba1", "#565d63"]} /><Grad id="vrGrL" c={["#eef2f4", "#c5d0d7", "#97a4ac"]} />
    <Grad id="vrWall" c={["#e9e4d8", "#cfc8b8"]} v /><Grad id="vrWood" c={["#8d6544", "#b98a60", "#6e4b30"]} /><Grad id="vrPaper" c={["#ffffff", "#f5f2ea", "#ddd8cb"]} v />
    <radialGradient id="vrLt"><stop offset="0" stopColor="#fff3cf" stopOpacity={0.9} /><stop offset="1" stopColor="#fff3cf" stopOpacity={0} /></radialGradient>
    <radialGradient id="vrTum" cx="0.36" cy="0.3" r="0.9"><stop offset="0" stopColor="#c58a86" /><stop offset="0.5" stopColor="#8a4448" /><stop offset="1" stopColor="#451b22" /></radialGradient>
  </defs>
);
export type Drug = "vol" | "cado" | "rilve" | "a" | "b";
const DR: Record<Drug, { cap: string; liq: string; name: string }> = {
  vol: { cap: "url(#vrPl)", liq: "url(#vrPlL)", name: "volrustomig" }, cado: { cap: "url(#vrTe)", liq: "url(#vrTeL)", name: "cadonilimab" }, rilve: { cap: "url(#vrAm)", liq: "url(#vrAmL)", name: "rilvegostomig" },
  a: { cap: "url(#vrGr)", liq: "url(#vrGrL)", name: "PD-1 drug" }, b: { cap: "url(#vrGr)", liq: "url(#vrGrL)", name: "CTLA-4 drug" },
};
/** THE DRUG: a 240×400 glass vial, foot at (x, foot). `fill` 0..1 of a full vial */
export const V: React.FC<{ x: number; foot: number; s?: number; d?: Drug; fill?: number; rot?: number; shadow?: boolean; name?: boolean }> = ({ x, foot, s = 1, d = "vol", fill = 1, rot = 0, shadow = true, name = true }) => {
  const c = DR[d], y = 386 - 230 * fill;
  return (
    <g transform={`translate(${x} ${foot}) rotate(${rot}) scale(${s}) translate(-120 -400)`}>
      {shadow ? <ellipse cx={124} cy={402} rx={136} ry={13} fill="rgba(0,0,0,0.36)" /> : null}
      <path d="M 78 66 H 162 V 92 Q 236 104 236 152 V 374 Q 236 400 210 400 H 30 Q 4 400 4 374 V 152 Q 4 104 78 92 Z" fill="url(#vrGl)" stroke="#8d989f" strokeWidth={5} />
      <path d={`M 11 ${y} Q 120 ${y + 12} 229 ${y} V 372 Q 229 393 208 393 H 32 Q 11 393 11 372 Z`} fill={c.liq} opacity={0.9} /><ellipse cx={120} cy={y + 2} rx={109} ry={7} fill="#fff" opacity={0.3} />
      <path d="M 26 134 V 366" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.75} /><path d="M 218 148 V 184" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
      <rect x={58} y={0} width={124} height={36} rx={11} fill={c.cap} /><rect x={54} y={34} width={132} height={34} rx={6} fill="url(#vrSt)" />
      {name ? <g><rect x={4} y={212} width={232} height={92} fill="#fff" stroke="#c4cacf" strokeWidth={3} /><rect x={4} y={212} width={232} height={14} fill={c.cap} /><T x={120} y={272} size={d === "rilve" || d === "b" ? 34 : 38} color={K}>{c.name}</T></g> : null}
    </g>
  );
};
/** a chemotherapy / Keytruda bag, hung from (x, top); 200×330 */
export const Sac: React.FC<{ x: number; top: number; s?: number; name?: string; tone?: "k" | "c" }> = ({ x, top, s = 1, name, tone = "c" }) => (
  <g transform={`translate(${x} ${top}) scale(${s})`}><path d="M 0 -18 V 12" stroke="#9aa0a6" strokeWidth={9} strokeLinecap="round" /><path d="M -98 30 Q -98 6 -74 6 H 74 Q 98 6 98 30 L 102 290 Q 102 322 66 328 H -66 Q -102 322 -102 290 Z" fill="url(#vrGl)" stroke="#7d888f" strokeWidth={4} />
    <path d="M -95 96 Q 0 108 95 96 L 97 288 Q 97 316 64 321 H -64 Q -97 316 -97 288 Z" fill={tone === "k" ? "#aab9c4" : "#f1e2a8"} /><rect x={-88} y={138} width={176} height={92} rx={8} fill="#fff" stroke="#c4cacf" strokeWidth={3} />{name ? name.split("|").map((n, i, a) => <T key={i} x={0} y={a.length > 1 ? 178 + i * 38 : 198} size={a.length > 1 ? 36 : 40} color={K}>{n}</T>) : null}<path d="M -84 60 V 280" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} /><rect x={-8} y={326} width={16} height={28} rx={5} fill="#aeb8bf" /></g>
);
export const Stand: React.FC<{ x: number; top: number; foot: number; w?: number }> = ({ x, top, foot, w = 90 }) => (
  <g><ellipse cx={x} cy={foot + 3} rx={w * 0.8} ry={9} fill="rgba(0,0,0,0.35)" /><rect x={x - 5} y={top} width={10} height={foot - top} fill="url(#vrSt)" /><path d={`M ${x - w} ${top + 14} Q ${x - w} ${top} ${x - w + 16} ${top} H ${x + w - 16} Q ${x + w} ${top} ${x + w} ${top + 14}`} fill="none" stroke="#b9c1c6" strokeWidth={9} strokeLinecap="round" /><path d={`M ${x - w * 0.66} ${foot} L ${x} ${foot - 26} L ${x + w * 0.66} ${foot}`} fill="none" stroke="#8c9197" strokeWidth={11} strokeLinecap="round" /></g>
);

// ── THE HOSPITAL, cut open: four floors = the four late-stage trials. `lit[i]` 0..1 ─────────────────────────────────────────
export const FLOORS = ["lung", "head and neck", "cervical", "mesothelioma"];
export const BLD = { x: 380, y: 176, w: 1160, h: 180 };
const Organ4: React.FC<{ i: number; x: number; y: number; s?: number }> = ({ i, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#6d2f33" strokeWidth={4} strokeLinejoin="round">
    {i === 0 ? <Lungs x={0} y={0} s={0.42} /> : i === 1 ? <g><path d="M -30 -62 Q 26 -74 40 -24 L 54 2 L 40 8 V 26 Q 38 38 14 36 V 66 H -34 V 28 Q -62 -20 -30 -62 Z" fill="#dba58e" /><path d="M 14 36 V 66 H -10 V 20 Z" fill="#c26a63" /></g>
      : i === 2 ? <g><path d="M -26 -46 Q 0 -60 26 -46 Q 34 -6 14 22 V 58 H -14 V 22 Q -34 -6 -26 -46 Z" fill="#d98a8d" /><path d="M -26 -40 Q -62 -54 -70 -18 M 26 -40 Q 62 -54 70 -18" fill="none" stroke="#b5626a" strokeWidth={9} strokeLinecap="round" /><rect x={-14} y={26} width={28} height={32} fill="#8d2f3b" /></g>
      : <g><Lungs x={0} y={0} s={0.42} /><path d="M -14 -44 Q -70 -40 -68 48 Q -40 66 -8 44" fill="none" stroke="#e79a2b" strokeWidth={9} strokeLinecap="round" /></g>}
  </g>
);
export const Lungs: React.FC<{ x: number; y: number; s?: number; o?: number; ghost?: boolean }> = ({ x, y, s = 1, o = 1, ghost }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M -12 -150 H 12 V -60 L 46 -24 M -12 -60 L -46 -24" fill="none" stroke={ghost ? "#aeb7bd" : "#d6b3a6"} strokeWidth={20} strokeLinejoin="round" />
    {[-1, 1].map((d) => <path key={d} transform={`scale(${d} 1)`} d="M 24 -40 Q 40 -116 92 -100 Q 150 -60 158 80 Q 158 130 118 122 Q 60 100 30 112 Q 18 60 24 -40 Z" fill={ghost ? "#dfe5e8" : "#d98f8a"} stroke={ghost ? "#aeb7bd" : "#8f4a4a"} strokeWidth={7} />)}</g>
);
export const Hospital: React.FC<{ lit: number[]; sign?: string }> = ({ lit }) => {
  const { x, y, w, h } = BLD;
  return (
    <g>
      <ellipse cx={x + w / 2} cy={y + h * 4 + 26} rx={w * 0.62} ry={22} fill="rgba(0,0,0,0.5)" /><rect x={x - 34} y={y - 34} width={w + 68} height={h * 4 + 60} rx={10} fill="#767f86" /><rect x={x - 34} y={y - 34} width={w + 68} height={12} rx={6} fill="#a7b0b6" /><path d={`M ${x + w} ${y - 34} h 34 v ${h * 4 + 60} h -34 Z`} fill="#565e64" />
      {FLOORS.map((f, i) => { const t0 = y + i * h, b = t0 + h - 16, on = lit[i]; return (
        <g key={f}>
          <rect x={x} y={t0} width={w} height={h - 16} fill="url(#vrWall)" /><rect x={x} y={b - 26} width={w} height={26} fill="#b5ab98" /><rect x={x} y={b} width={w} height={16} fill="#8b949a" />
          {[0, 1, 2].map((k) => <g key={k}><Stand x={x + 640 + k * 190} top={t0 + 24} foot={b - 4} w={22} /><Sac x={x + 640 + k * 190 - 20} top={t0 + 30} s={0.2} /><Seated x={x + 560 + k * 190} foot={b - 4} s={0.27} who={i * 3 + k} /></g>)}
          <rect x={x + 24} y={t0 + 24} width={126} height={118} rx={10} fill="#fff" stroke="#c4bba7" strokeWidth={3} /><Organ4 i={i} x={x + 87} y={t0 + 84} s={0.72} />
          {on >= 0.5 ? <T x={x + 176} y={t0 + 100} size={46} color={K} anchor="start">{f}</T> : null}
          <path d={`M ${x + 700} ${t0} l -150 ${h - 16} h 420 l -150 -${h - 16} Z`} fill="#fff6d8" opacity={0.35 * on} /><rect x={x + 690} y={t0} width={150} height={9} rx={4} fill={on > 0.5 ? "#fffbe6" : "#4a5157"} />
          <rect x={x} y={t0} width={w} height={h - 16} fill="#0c0f12" opacity={0.8 * (1 - on)} />{on < 0.5 ? <T x={x + 176} y={t0 + 100} size={46} color="#9aa3a9" anchor="start">{f}</T> : null}
        </g>); })}
    </g>
  );
};

// ── THE BRAKES: a T cell as a wheel, two brake shoes (PD-1 on top, CTLA-4 below), and a two-ended tool that lifts both ────────
/** `up` / `dn` = 0 pressed on the cell .. 1 lifted off */
export const Brakes: React.FC<{ x: number; y: number; r?: number; up: number; dn: number; rot?: number; labels?: boolean }> = ({ x, y, r = 170, up, dn, rot = 0, labels = true }) => (
  <g>
    <TCell x={x} y={y} r={r} rot={rot} />
    {([[-1, up, "url(#vrBl)", "PD-1"], [1, dn, "url(#vrAm)", "CTLA-4"]] as const).map(([s, q, f, n]) => { const cy = y + s * (r + 6 + q * 92); return (
      <g key={n}><path d={`M ${x - 128} ${cy + s * 10} Q ${x} ${cy - s * 62 + s * 4} ${x + 128} ${cy + s * 10} L ${x + 148} ${cy + s * 76} H ${x - 148} Z`} fill={f} stroke="#22313d" strokeWidth={5} strokeLinejoin="round" transform={`translate(0 ${-s * 18})`} /><path d={`M ${x - 116} ${cy - s * 8} Q ${x} ${cy - s * 70} ${x + 116} ${cy - s * 8}`} fill="none" stroke="#22262a" strokeWidth={14} transform={`translate(0 ${s * 2})`} />
        {labels ? <T x={x} y={cy + s * 26 + 16} size={46} color="#fff">{n}</T> : null}</g>); })}
  </g>
);
/** the tool: a steel C-frame whose two jaws hook the shoes. Its jaws follow up/dn. Frame to the right of the cell */
export const Tool: React.FC<{ x: number; y: number; r?: number; up: number; dn: number; dx?: number; d: Drug; lower?: string; lowerFill?: string; lowerOff?: number }> = ({ x, y, r = 170, up, dn, dx = 0, d, lower, lowerFill, lowerOff = 0 }) => {
  const a = y - (r + 6 + up * 92) - 26, b = y + (r + 6 + dn * 92) + 26, bx = x + 420 + dx, c = DR[d];
  return (
    <g>
      <rect x={bx - 32} y={a - 18} width={64} height={b - a + 36} rx={30} fill="url(#vrSt)" stroke="#5f656a" strokeWidth={5} />
      <path d={`M ${bx - 10} ${a - 26} H ${x + 176 + dx} Q ${x + 140 + dx} ${a - 26} ${x + 140 + dx} ${a + 6} V ${a + 18} H ${x + 178 + dx} V ${a + 22} H ${bx - 10} Z`} fill="url(#vrBl)" stroke="#22313d" strokeWidth={5} strokeLinejoin="round" />
      <g transform={`translate(${lowerOff} 0)`}><path d={`M ${bx - 10} ${b + 26} H ${x + 176 + dx} Q ${x + 140 + dx} ${b + 26} ${x + 140 + dx} ${b - 6} V ${b - 18} H ${x + 178 + dx} V ${b - 22} H ${bx - 10} Z`} fill={lowerFill ?? "url(#vrAm)"} stroke="#22313d" strokeWidth={5} strokeLinejoin="round" />{lower ? <T x={x + 290 + dx} y={b + 13} size={38} color="#fff">{lower}</T> : null}</g>
      <circle cx={bx} cy={(a + b) / 2} r={62} fill={c.cap} stroke="#5f656a" strokeWidth={6} /><circle cx={bx} cy={(a + b) / 2} r={40} fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} />
    </g>
  );
};

/** a tumour cell; `flags` 0..1 = PD-L1 markers on its surface */
export const Tumor: React.FC<{ x: number; y: number; r: number; flags?: number }> = ({ x, y, r, flags = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>{flags > 0 ? Array.from({ length: 11 }, (_, i) => <g key={i} transform={`rotate(${i * 32.7}) translate(0 -96) scale(${flags})`}><path d="M 0 8 V -30" stroke="#3f86c6" strokeWidth={9} strokeLinecap="round" /><circle cy={-36} r={13} fill="url(#vrBl)" stroke="#1c4d7c" strokeWidth={3} /></g>) : null}
    <path d="M -94 6 Q -108 -50 -56 -70 Q -30 -108 20 -88 Q 68 -96 82 -50 Q 114 -14 90 30 Q 84 78 34 82 Q -6 108 -46 82 Q -94 70 -94 6 Z" fill="url(#vrTum)" stroke="#33131a" strokeWidth={5} /><path d="M -34 -18 Q -20 -50 18 -40 Q 54 -26 44 14 Q 30 46 -8 38 Q -42 24 -34 -18 Z" fill="#40161e" /><path d="M -64 -40 Q -38 -78 6 -72" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.4} /></g>
);

/** the sealed envelope: "futility check". 520×330 centred on (x, y) */
export const Envelope: React.FC<{ x: number; y: number; s?: number; rot?: number; line?: string; seal?: number }> = ({ x, y, s = 1, rot = 0, line = "futility check", seal = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-252} y={-150} width={520} height={330} rx={10} fill="rgba(0,0,0,0.32)" /><rect x={-260} y={-165} width={520} height={330} rx={10} fill="url(#vrPaper)" stroke="#b7ae9a" strokeWidth={4} /><path d="M -256 160 L -40 10 M 256 160 L 40 10" stroke="#cdc5b3" strokeWidth={4} /><path d="M -258 -160 L -14 36 Q 0 46 14 36 L 258 -160 Z" fill="#f8f5ed" stroke="#b7ae9a" strokeWidth={4} strokeLinejoin="round" />
    {seal > 0 ? <g transform={`translate(0 34) scale(${seal})`}><circle r={50} fill={R} stroke="#8f0f17" strokeWidth={5} /><circle r={35} fill="none" stroke="#ff8d92" strokeWidth={5} /><path d="M -12 0 V -9 A 12 12 0 0 1 12 -9 V 0 M -18 0 H 18 V 20 H -18 Z" fill="#fff" stroke="#fff" strokeWidth={4} strokeLinejoin="round" /></g> : null}<T x={0} y={136} size={46} color={K}>{line}</T></g>
);

// ── THE REAL SLIDES (never altered). AstraZeneca H1 2026 p. 25 and Q3 2026 p. 25; page = 960×540 pt; k = px per pt ─────────────────
export type Box = { x0: number; y0: number; x1: number; y1: number; p: number; c?: string; sw?: number };
export const H1 = { src: "assets/az-h1-p25.png", foot: "assets/az-h1-p25-foot.png", tier: { x0: 48, y0: 126, x1: 603, y1: 160 }, five: { x0: 280, y0: 128, x1: 362, y1: 158 }, vol: { x0: 84, y0: 371, x1: 315, y1: 406 }, risk: { x0: 86.1, y0: 496.6, x1: 143.1, y1: 507.4 }, may: { x0: 271.2, y0: 496.6, x1: 347.9, y1: 507.4 } };
export const Q3 = { src: "assets/az-q3-p25.png", foot: "assets/az-q3-p25-foot.png", vol: { x0: 651, y0: 213, x1: 881, y1: 247 }, ril: { x0: 84, y0: 332, x1: 315, y1: 367 }, risk: { x0: 86.1, y0: 506.2, x1: 143.1, y1: 517 }, sep: { x0: 48, y0: 516.4, x1: 138.3, y1: 527 }, five: { x0: 280, y0: 128, x1: 362, y1: 158 }, three: { x0: 716, y0: 126, x1: 808, y1: 156 } };
/** the page: its foot strip is the same page cropped at a higher resolution, so a camera dive stays sharp */
export const Slide: React.FC<{ page: { src: string; foot: string }; x: number; y: number; k: number; marks?: Box[]; z?: number; shadow?: boolean }> = ({ page, x, y, k, marks = [], z: zz = 0, shadow = true }) => {
  const z = useZ(), p3 = useP3();
  return (
    <div style={{ ...full, ...p3, transform: z(zz) || undefined }}>
      {shadow ? <div style={{ ...abs(x + 12, y + 20), width: 960 * k, height: 540 * k, background: "rgba(0,0,0,0.5)", filter: "blur(20px)" }} /> : null}
      <Img src={staticFile(page.src)} style={{ ...abs(x, y), width: 960 * k, height: 540 * k }} /><Img src={staticFile(page.foot)} style={{ ...abs(x + 40 * k, y + 495 * k), width: 740 * k, height: 45 * k }} />
      <Svg>{marks.map((m, i) => <RingR key={i} x={x + m.x0 * k - 6} y={y + m.y0 * k} w={(m.x1 - m.x0) * k + 12} h={(m.y1 - m.y0) * k} p={m.p} sw={m.sw ?? 5} c={m.c} />)}</Svg>
    </div>
  );
};
/** the magnifier: a real lens over the page. (cx, cy) = page point under its centre, M = px per pt inside; drawn at (x, y) on stage */
export const Lens: React.FC<{ page: { src: string; foot: string }; x: number; y: number; r: number; cx: number; cy: number; M: number; ring?: Box; z?: number }> = ({ page, x, y, r, cx, cy, M, ring, z: zz = 60 }) => {
  const z = useZ();
  return (
    <div style={{ ...full, transform: z(zz) || undefined }}>
      <Svg><DefsV /><g transform={`translate(${x} ${y}) rotate(42)`}><rect x={r + 14} y={-34} width={70} height={68} rx={10} fill="url(#vrSt)" stroke="#33383d" strokeWidth={4} /><rect x={r + 74} y={-42} width={440} height={84} rx={40} fill="#17191b" stroke="#000" strokeWidth={4} /><rect x={r + 100} y={-28} width={380} height={14} rx={7} fill="#5a6167" /></g><circle cx={x + 10} cy={y + 18} r={r + 16} fill="rgba(0,0,0,0.35)" /></Svg>
      <div style={{ ...abs(x - r, y - r), width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden", background: "#fff" }}>
        <Img src={staticFile(page.src)} style={{ position: "absolute", left: r - cx * M, top: r - cy * M, width: 960 * M, height: 540 * M, maxWidth: "none" }} />
        <Img src={staticFile(page.foot)} style={{ position: "absolute", left: r - (cx - 40) * M, top: r - (cy - 495) * M, width: 740 * M, height: 45 * M, maxWidth: "none" }} />
        <svg width={2 * r} height={2 * r} style={{ position: "absolute", left: 0, top: 0 }}>{ring ? <RingR x={r + (ring.x0 - cx) * M - 14} y={r + (ring.y0 - cy) * M - 6} w={(ring.x1 - ring.x0) * M + 28} h={(ring.y1 - ring.y0) * M + 12} p={ring.p} sw={9} /> : null}</svg>
        <div style={{ ...full, borderRadius: "50%", boxShadow: "inset 0 0 60px rgba(20,30,40,0.4)", background: "radial-gradient(circle at 30% 22%, rgba(255,255,255,0.55), rgba(255,255,255,0) 32%)" }} />
      </div>
      <Svg><circle cx={x} cy={y} r={r + 8} fill="none" stroke="#17191b" strokeWidth={24} /><circle cx={x} cy={y} r={r + 13} fill="none" stroke="#8b949a" strokeWidth={5} /></Svg>
    </div>
  );
};
/** plain figure text inside an object (never shrunk) */
export const N: React.FC<{ x: number; y: number; size: number; fill?: string; children: React.ReactNode; anchor?: "middle" | "start" | "end" }> = ({ x, y, size, fill = P, children, anchor = "middle" }) => <text x={x} y={y} textAnchor={anchor} style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: size, letterSpacing: "-0.04em" }} fill={fill}>{children}</text>;
