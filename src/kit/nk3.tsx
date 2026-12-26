// ─────────────────────────────────────────────────────────────────────────
// KIT · nk3 — Novartis Khondaya REEL (9:16): the 1–4 million map + chunk 3, 2026-12-19, rebuilt on Nel's 2nd watch notes
// ("don't like this 1-4 representation", S9 and S10 "plain"). House style 11-16 (MOTION-RULES §0).
//  S1  (red)   the US states fly in from the camera, west to east, and lock into one map; "1–4 million" lands on its face.
//  S8  (paper) callback: the same map (ink) drops onto its seat; a plinth "everyone with the disease" rises under it; a red
//              plate "not everyone eligible" slams down, separate.
//  S9  (ink)   a blood vessel; on "label" its front wall opens; on "low" the white cells wash out (one stays); on "higher
//              infection" germs push in. Counts are an illustration: no level or rate is claimed.
//  S10 (ink)   a stocked pharmacy shelf with one empty, outlined place, "Khondaya"; two tags swing down on their words.
// S11 lives in nk4. State shapes: src/us-states.json (us-atlas, US Census, public domain).
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, type Cued, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { line } from "./inovio";
import { Scatter, useSpringX } from "./v2style";
import { G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED } from "./summit1";
import { LineDrop } from "./jnjtype";
import { Centre, Shadow } from "./nk1";
import STATES from "../us-states.json";

const full: React.CSSProperties = { position: "absolute", inset: 0 };
const svgFull: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });

// ══════════════════════════════════════════════════════════════════════════
// THE MAP — x 90–990, y 524–1078. One solid surface at rest (faint state lines), with the figure on its face.
// ══════════════════════════════════════════════════════════════════════════
export const MAP = { s: 0.94, x: 90, y: 510, foot: 1078, figY: 735, labelY: 1180 };
export const FIG_CAM = { push: { z: 90, y: 0 } };
const M = MAP;

/** `land(state)` 0..1 = that state's flight from the camera to its seat */
export const UsMap: React.FC<{ tone: "white" | "ink"; land: (cx: number, i: number) => number }> = ({ tone, land }) => {
  const id = `nkMap-${tone}`;
  const [a, b, c, side, rule] = tone === "white" ? ["#ffffff", "#f4f4f4", "#d2d2d2", "#8f8f8f", "#d9d9d9"] : ["#5a5a5a", "#3b3b3b", "#222222", "#0d0d0d", "#4a4a4a"];
  const k = STATES.map((s, i) => land(s.cx, i));
  const tf = (i: number) => {
    const s = STATES[i], g = lerp(3.4, 1, k[i]);
    return `translate(${s.cx} ${s.cy + lerp(420, 0, k[i])}) scale(${g}) translate(${-s.cx} ${-s.cy})`;
  };
  const all = STATES.map((_, i) => i).filter((i) => k[i] > 0);
  return (
    <svg width={1080} height={1920} style={svgFull}>
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1={100} y1={0} x2={860} y2={600}><stop offset="0" stopColor={a} /><stop offset="0.55" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs>
      <g transform={`translate(${M.x} ${M.y}) scale(${M.s})`}>
        {all.map((i) => <path key={i} d={STATES[i].d} transform={`translate(0 20) ${tf(i)}`} fill={side} stroke={side} strokeWidth={3} strokeLinejoin="round" opacity={clamp01(k[i] * 5)} />)}
        {all.map((i) => <path key={i} d={STATES[i].d} transform={tf(i)} fill={`url(#${id})`} stroke={rule} strokeWidth={1.5} strokeLinejoin="round" opacity={clamp01(k[i] * 5)} />)}
      </g>
    </svg>
  );
};

export const Range: React.FC<Win & { label: Cued }> = ({ from, to, label: lab }) => {
  const ms = useMs();
  const p3 = useP3();
  const sp = useSpringX();
  const t0 = from - 460; //                  already assembling on frame 0; the last state seats by ~500
  const tF = from + 430; //                  the figure lands on the map as "million" is spoken (610)
  const tL = at(lab, 1680, from, tF + 600);
  if (ms > to + 320) return null;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Shadow x={540} y={M.foot + 6} w={780} o={0.45 * clamp01((ms - from - 300) / 300)} />
      <UsMap tone="white" land={(cx) => { const t = t0 + (cx / 957) * 420; return ms < t ? 0 : Math.min(1, sp(t, 15, 150, 0.7)); }} />
      <Centre y={M.figY}><LineDrop text="1–4 million" t={tF} size={145} color={COLORS.ink} /></Centre>
      <Centre y={M.labelY}><LineDrop text="Americans with Sjögren's · FDA estimate" t={tL} size={46} color={COLORS.paper} /></Centre>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S8 — EVERYONE vs ELIGIBLE. The map on its S1 seat; the plinth (y 1260) and the red plate (y 1470) below, apart from each other.
// ══════════════════════════════════════════════════════════════════════════
export const ELIG = { plinthY: 1260, plinthW: 820, plinthH: 120, plateY: 1470, plateW: 760, plateH: 130 };
export const ELIG_CAM = { start: { y: 130, z: 0 }, crane: { y: -60, z: 0 } };

export const Eligible: React.FC<Win & { one: Cued; everyone: Cued; not: Cued }> = ({ from, to, one, everyone, not }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const E = ELIG;
  const tB = at(one, 27740, from) - 200; //               the whole map drops back onto its seat, the figure on it
  const tE = at(everyone, 29010, from, tB + 600) - 200; // the plinth rises under it
  const tN = at(not, 30940, from, tE + 600); //           the red plate slams down from the camera
  if (ms > to + 320) return null;
  const mapIn = ms < tB ? 0 : Math.min(1.03, sp(tB, 12, 160, 0.7));
  const plinth = ms < tE ? 0 : Math.min(1.03, sp(tE, 12, 150, 0.7));
  const slam = ms < tN ? 0 : Math.min(1, sp(tN, 16, 260, 0.9));
  const sq = ms < tN + 260 ? 0 : 1 - sp(tN + 260, 7, 230, 0.6);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {mapIn > 0 ? (
        <div style={{ ...full, transform: `translateY(${lerp(-1200, 0, mapIn)}px)` }}>
          <UsMap tone="ink" land={() => 1} />
          <Centre y={M.figY}><div style={line(145, COLORS.paper)}>1–4 million</div></Centre>
        </div>
      ) : null}
      {plinth > 0 ? (
        <div style={{ ...full, ...p3, transform: `translateY(${lerp(900, 0, plinth)}px)` }}>
          <Shadow x={540} y={E.plinthY + E.plinthH / 2 + 4} w={760} o={0.45} />
          <Puck x={540} y={E.plinthY} w={E.plinthW} h={E.plinthH} d={60} r={26} front={G_WHITE} side="#8f8f8f">
            <div style={line(54, COLORS.ink)}>everyone with the disease</div>
          </Puck>
        </div>
      ) : null}
      {slam > 0 ? (
        <div style={{ ...full, ...p3, transform: z(lerp(1100, 12, slam)) || undefined }}>
          <div style={{ ...full, ...p3, transformOrigin: `540px ${E.plateY + E.plateH / 2}px`, transform: `scale(${1 + 0.05 * sq}, ${1 - 0.12 * sq})` }}>
            <Puck x={540} y={E.plateY} w={E.plateW} h={E.plateH} d={50} r={30} front={G_RED} side="#9e1119">
              <div style={line(60, COLORS.paper)}>not everyone eligible</div>
            </Puck>
          </div>
        </div>
      ) : null}
      <Scatter x={540} y={E.plateY + E.plateH / 2} t={tN + 260} seed={41} color={COLORS.accent} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S9 — IN THE BLOOD. A vessel across the frame: outer y 520–1140, channel y 590–1070. Captions y 1230 and 1330.
// ══════════════════════════════════════════════════════════════════════════
export const VES = { x0: -260, x1: 1340, out: [520, 1140], chan: [590, 1070], caps: [1230, 1318] };
export const VES_CAM = { push: { x: 0, y: 0, z: 110 } };
const V = VES;
const RBC = [[-60, 690, 20], [70, 960, -25], [165, 700, 35], [300, 1000, 10], [330, 830, -40], [470, 665, -15], [560, 985, 30], [640, 790, 15], [770, 1010, -20], [800, 665, 25], [960, 850, -30], [1030, 1000, 20], [1060, 680, -10], [1180, 880, 30]];
const WBC = [[190, 860], [430, 900], [610, 690], [905, 735], [760, 890]]; // the last one stays
const GERMS = [[120, 745, 1], [300, 915, 1.12], [455, 735, 0.95], [560, 890, 1.05], [140, 985, 0.9]];
const wavy = (y: number, d: 1 | -1) => { // a gently uneven edge, drawn left→right (1) or right→left (-1)
  const n = 8, w = (V.x1 - V.x0) / n, start = d === 1 ? V.x0 : V.x1;
  return `${start} ${y} ` + Array.from({ length: n }, (_, i) => `Q ${start + d * w * (i + 0.5)} ${y + (i % 2 ? 16 : -16)} ${start + d * w * (i + 1)} ${y}`).join(" ");
};
const band = (a: number, b: number) => `M ${wavy(a, 1)} L ${wavy(b, -1)} Z`;

export const WhiteCell: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={Math.cos((i * Math.PI) / 6) * 54} cy={Math.sin((i * Math.PI) / 6) * 54} r={18} fill="#dedede" />)}
    <circle r={62} fill="url(#nkWbc)" />
    <path d="M -30 -8 q 4 -30 28 -20 q 12 -18 30 -2 q 18 14 2 30 q 2 24 -22 20 q -16 12 -26 -4 q -20 -4 -12 -24 Z" fill="#8d86a6" />
  </g>
);
export const Germ: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6 + 0.2, cx = Math.cos(a), cy = Math.sin(a);
      return <g key={i}><line x1={cx * 40} y1={cy * 40} x2={cx * 66} y2={cy * 66} stroke="#151515" strokeWidth={8} /><circle cx={cx * 68} cy={cy * 68} r={10} fill="#262626" /></g>;
    })}
    <circle r={50} fill="url(#nkGerm)" />
    {[[-16, -12, 9], [14, 8, 11], [-8, 20, 7], [18, -20, 6]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#101010" opacity={0.6} />)}
  </g>
);

export const Bloodstream: React.FC<Win & { label: Cued; low: Cued; higher: Cued }> = ({ from, to, label, low, higher }) => {
  const ms = useMs();
  const p3 = useP3();
  const sp = useSpringX();
  const tU = at(label, 32900, from, from + 300); //        the vessel's front wall opens on "label"
  const t1 = at(low, 33680, from, tU + 500) - 120; //      the white cells wash out
  const t2 = at(higher, 36170, from, t1 + 800) - 270; //   the germs push in
  if (ms > to + 320) return null;
  const fin = Math.min(1, sp(from, 14, 150, 0.7));
  const open = ms < tU ? 0 : Math.min(1, sp(tU, 14, 110, 0.8));
  const [c0, c1] = V.chan, mid = (c0 + c1) / 2;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <svg width={1080} height={1920} style={{ ...svgFull, transform: `translateX(${lerp(-1700, 0, fin)}px)` }}>
        <defs>
          <linearGradient id="nkVout" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0b3a8" /><stop offset="0.12" stopColor="#d9786d" /><stop offset="0.88" stopColor="#b9493f" /><stop offset="1" stopColor="#8c2c26" /></linearGradient>
          <linearGradient id="nkVin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d1420" /><stop offset="0.5" stopColor="#e8636b" /><stop offset="1" stopColor="#8d1420" /></linearGradient>
          <linearGradient id="nkVfront" gradientUnits="userSpaceOnUse" x1={0} y1={c0 - 20} x2={0} y2={c1 + 20}><stop offset="0" stopColor="#d9786d" /><stop offset="0.28" stopColor="#f3b9ae" /><stop offset="0.6" stopColor="#d06a5f" /><stop offset="1" stopColor="#a63d35" /></linearGradient>
          <radialGradient id="nkRbc" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#e2313c" /><stop offset="1" stopColor="#a50f1a" /></radialGradient>
          <radialGradient id="nkWbc" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.65" stopColor="#f1f1f1" /><stop offset="1" stopColor="#c4c4c4" /></radialGradient>
          <radialGradient id="nkGerm" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#7a7a7a" /><stop offset="0.5" stopColor="#3a3a3a" /><stop offset="1" stopColor="#121212" /></radialGradient>
          <clipPath id="nkChan"><path d={band(c0, c1)} /></clipPath>
        </defs>
        <path d={band(V.out[0], V.out[1])} fill="url(#nkVout)" />
        <path d={band(c0 - 14, c1 + 14)} fill="#f6cfc6" />
        <path d={band(c0, c1)} fill="url(#nkVin)" />
        <g clipPath="url(#nkChan)">
          {RBC.map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <ellipse cy={6} rx={60} ry={42} fill="#7b0b14" />
              <ellipse rx={60} ry={42} fill="url(#nkRbc)" />
              <ellipse rx={30} ry={17} fill="#8f0d17" opacity={0.75} />
            </g>
          ))}
          {WBC.map(([x, y], i) => {
            const k = i === WBC.length - 1 ? 0 : clamp01((ms - t1 - (3 - i) * 110) / 620); // rightmost first, swept out with the flow
            return k < 1 ? <WhiteCell key={i} x={x + 1500 * k * k} y={y} /> : null;
          })}
          {GERMS.map(([x, y, s], i) => {
            const k = ms < t2 + i * 70 ? 0 : Math.min(1.04, sp(t2 + i * 70, 13, 130, 0.7)); // pushed in from the left
            return k > 0 ? <Germ key={i} x={lerp(x - 900, x, k)} y={y} s={s} /> : null;
          })}
          {/* the front wall: splits along the middle and draws back to both edges */}
          {open < 0.995 ? (
            <>
              <path d={band(c0 - 20, mid + 2)} fill="url(#nkVfront)" transform={`translate(0 ${-(mid - c0 + 50) * open})`} />
              <path d={band(mid - 2, c1 + 20)} fill="url(#nkVfront)" transform={`translate(0 ${(c1 - mid + 50) * open})`} />
            </>
          ) : null}
        </g>
      </svg>
      <Centre y={V.caps[0]}><LineDrop text="Low levels of certain white cells" t={t1 + 120} size={60} color={COLORS.paper} /></Centre>
      {/* comes up from below, so it never crosses the first caption */}
      {ms >= t2 + 120 ? <div style={{ opacity: clamp01((ms - t2 - 120) / 120), transform: `translateY(${lerp(160, 0, Math.min(1.06, sp(t2 + 120, 13, 190, 0.7)))}px)` }}><Centre y={V.caps[1]}><div style={line(60, COLORS.paper)}>Higher infection risk</div></Centre></div> : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S10 — THE EMPTY PLACE. Two pharmacy shelves (boards y 620 and 1240); the middle place on the lower one is empty, outlined and
// lit. Two tags hang from its edge (hinge y 1290).
// ══════════════════════════════════════════════════════════════════════════
export const SHELF = { boards: [620, 1240], bh: 46, gap: [360, 720], hinge: 1292, tagW: 420, tagH: 190, tagX: [300, 780] };
export const SHELF_CAM = { push: { x: 0, y: 0, z: 40 } };
const S = SHELF;

export const Bottle: React.FC<{ x: number; foot: number; w: number; h: number }> = ({ x, foot, w, h }) => (
  <g>
    <rect x={x - w / 2} y={foot - h * 0.8} width={w} height={h * 0.8} rx={18} fill="url(#nkGlass)" />
    <rect x={x - w * 0.4} y={foot - h} width={w * 0.8} height={h * 0.22} rx={10} fill="url(#nkCap)" />
    <rect x={x - w / 2} y={foot - h * 0.58} width={w} height={h * 0.36} fill="#f4f4f4" />
    {[0.5, 0.42, 0.34].map((r, i) => <rect key={r} x={x - w * 0.36} y={foot - h * r} width={w * (i ? 0.5 : 0.7)} height={8} rx={4} fill={i ? "#c2c2c2" : "#8d8d8d"} />)}
  </g>
);
export const Carton: React.FC<{ x: number; foot: number; w: number; h: number }> = ({ x, foot, w, h }) => (
  <g>
    <path d={`M ${x + w / 2} ${foot - h} l 26 -18 V ${foot - 18} l -26 18 Z`} fill="#6f6f6f" />
    <path d={`M ${x - w / 2} ${foot - h} l 26 -18 H ${x + w / 2 + 26} l -26 18 Z`} fill="#d8d8d8" />
    <rect x={x - w / 2} y={foot - h} width={w} height={h} fill="url(#nkCarton)" />
    <rect x={x - w / 2} y={foot - h * 0.3} width={w} height={h * 0.12} fill="#5c5c5c" />
    {[0.8, 0.7].map((r, i) => <rect key={r} x={x - w * 0.38} y={foot - h * r} width={w * (i ? 0.45 : 0.66)} height={10} rx={5} fill={i ? "#a9a9a9" : "#6d6d6d"} />)}
  </g>
);

export const EmptyShelf: React.FC<Win & { price: Cued; date: Cued }> = ({ from, to, price, date }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const t1 = at(price, 37740, from) + 150; //        the price tag swings down just after "price"
  const t2 = at(date, 38620, from, t1 + 400); //     the launch tag on "date"
  if (ms < from - 50 || ms > to + 320) return null;
  const fin = Math.min(1, sp(from, 14, 170, 0.75)); // the shelf flies in on the scene change
  const [f1, f2] = S.boards.map((y) => y - S.bh / 2);
  const [g0, g1] = S.gap;
  const tag = (x: number, t: number, head: string) => {
    if (ms < t) return null;
    const deg = lerp(-100, 0, sp(t, 8, 150, 0.7)); // swings down on its rings, one follow-through, then still
    return (
      <div style={{ ...full, ...p3, transformOrigin: `${x}px ${S.hinge}px`, transform: `${z(46)}rotateX(${deg}deg)` }}>
        {[-150, 150].map((dx) => <div key={dx} style={{ ...abs(x + dx - 8, S.hinge - 16), width: 16, height: 46, borderRadius: 8, background: "linear-gradient(90deg, #f2f2f2, #8a8a8a)" }} />)}
        <Puck x={x} y={S.hinge + 20 + S.tagH / 2} w={S.tagW} h={S.tagH} d={20} r={24} front={G_WHITE} side="#8f8f8f">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={line(50, COLORS.ink)}>{head}</div>
            <div style={line(58, COLORS.accent)}>none seen yet</div>
          </div>
        </Puck>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...full, ...p3, transform: z(lerp(-2600, 0, fin)) || undefined }}>
        <svg width={1080} height={1920} style={svgFull}>
          <defs>
            <linearGradient id="nkGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a8a8a" /><stop offset="0.3" stopColor="#d4d4d4" /><stop offset="1" stopColor="#6b6b6b" /></linearGradient>
            <linearGradient id="nkCap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a4a4a" /><stop offset="0.35" stopColor="#8a8a8a" /><stop offset="1" stopColor="#2c2c2c" /></linearGradient>
            <linearGradient id="nkCarton" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3f3f3" /><stop offset="1" stopColor="#a8a8a8" /></linearGradient>
            <linearGradient id="nkSpot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity={0.5} /><stop offset="1" stopColor="#ffffff" stopOpacity={0.08} /></linearGradient>
          </defs>
          <g style={{ filter: "brightness(0.5)" }}>
            <Carton x={110} foot={f1} w={170} h={190} /><Bottle x={305} foot={f1} w={120} h={230} /><Bottle x={440} foot={f1} w={100} h={180} />
            <Carton x={625} foot={f1} w={190} h={150} /><Bottle x={820} foot={f1} w={120} h={220} /><Carton x={985} foot={f1} w={150} h={200} />
          </g>
          <path d={`M 440 ${S.boards[0] + S.bh / 2} H 640 L ${g1 + 10} ${f2} H ${g0 - 10} Z`} fill="url(#nkSpot)" />
          <Carton x={35} foot={f2} w={170} h={330} /><Bottle x={240} foot={f2} w={170} h={390} />
          <Bottle x={835} foot={f2} w={170} h={360} /><Carton x={1030} foot={f2} w={170} h={400} />
          {/* the empty place */}
          <rect x={g0 + 25} y={f2 - 400} width={g1 - g0 - 50} height={392} rx={18} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="26 18" strokeLinecap="round" />
          <text x={540} y={f2 - 185} textAnchor="middle" style={{ ...line(52, COLORS.paper) }} fill={COLORS.paper}>Khondaya</text>
        </svg>
        {S.boards.map((y) => <Puck key={y} x={540} y={y} w={1300} h={S.bh} d={70} r={10} front={G_INK} side="#1a1a1a" />)}
        {tag(S.tagX[0], t1, "Price")}
        {tag(S.tagX[1], t2, "Launch date")}
      </div>
    </AbsoluteFill>
  );
};
