// KIT · vr5 — volrustomig LONG chunk 5: S21 two tapes on one ruler · S22 the folded road map · S23 the shelf that drops · S24 the empty plinth · S25 the missing stub · S26 the slide again.
import React from "react";
import { useMs } from "./core";
import { useP3, useZ } from "./camera";
import { lerp, type Win } from "./elora";
import { Lbl, Scene } from "./cap0";
import { full } from "./fd0";
import { K, L, P, R, T, useE } from "./gz0";
import { Burst, Defs0, Room, Svg } from "./im0";
import { DefsV, H1, N, Slide, V } from "./vr0";
import { Plinth } from "./vr1";
import { CUES, t } from "./vrcues";

const px = (v: number) => 260 + v * 14; // 0–100% on the ruler
const Tape: React.FC<{ y: number; a: number; b: number; q: number; fill: string; name: string; tx: number }> = ({ y, a, b, q, fill, name, tx }) => { const x0 = px(a), x1 = lerp(px(a), px(b), q); return q <= 0 ? null : (
  <g><rect x={x0 + 6} y={y + 12} width={x1 - x0} height={120} fill="rgba(0,0,0,0.25)" /><rect x={x0} y={y} width={x1 - x0} height={120} fill={fill} stroke="rgba(0,0,0,0.4)" strokeWidth={3} />{Array.from({ length: Math.floor((x1 - x0) / 28) }, (_, i) => <rect key={i} x={x0 + 14 + i * 28} y={y + 92} width={4} height={i % 5 ? 14 : 28} fill="rgba(255,255,255,0.75)" />)}
    <rect x={x1 - 6} y={y - 10} width={14} height={140} rx={4} fill="url(#vrSt)" stroke="#33383d" strokeWidth={3} />{q > 0.95 ? <T x={tx} y={y + 66} size={56} color={P} anchor="start">{name}</T> : null}</g>
); };
export const S21_CAM = { home: { x: 0, y: 0, z: 0 }, over: { x: 0, y: -6, z: 40 } };
/** our reading, on a workbench: the two results as 95% ranges on one ruler */
export const TwoTapes: React.FC<Win> = (w) => {
  const c = CUES.s21, e = useE(), a = e(t(c.five) - 500, 700, true), b = e(t(c.three) - 460, 700, true), o = e(t(c.never) - 200, 600, true);
  return (
    <Scene {...w}>
      <Room id="s21" wall={["#d9b98f", "#c39a6b"]} floor={["#8d6544", "#5a3c26"]} y={900} />
      <L z={0}><Defs0 /><DefsV /><rect x={px(0) - 74} y={620} width={1548} height={150} rx={10} fill="rgba(0,0,0,0.3)" /><rect x={px(0) - 80} y={606} width={1560} height={150} rx={10} fill="#f6e3a6" stroke="#a5822c" strokeWidth={4} />{Array.from({ length: 51 }, (_, i) => <rect key={i} x={px(i * 2) - 2} y={606} width={4} height={i % 10 === 0 ? 54 : i % 5 === 0 ? 38 : 22} fill="#3b2c0c" />)}{[0, 20, 40, 60, 80, 100].map((v) => <T key={v} x={px(v)} y={722} size={48} color="#3b2c0c">{`${v}%`}</T>)}
        <Tape y={284} a={21} b={86} q={a} fill="url(#vrPl)" name="volrustomig, 5 of 9" tx={584} /><Tape y={446} a={7} b={65} q={b} fill="url(#vrDk)" name="Keytruda, 3 of 10" tx={584} />
        {o > 0 ? <g><rect x={px(21)} y={272} width={(px(65) - px(21)) * o} height={344} fill={R} opacity={0.2} /><path d={`M ${px(21)} 272 V 616 M ${lerp(px(21), px(65), o)} 272 V 616`} stroke={R} strokeWidth={8} /></g> : null}</L>
      <L z={10}><rect x={250} y={806} width={1420} height={80} rx={12} fill="#17191b" /><T x={960} y={864} size={48} color={P}>response rate, 95% ranges · all PD-L1-negative · all + chemo</T></L>
      <Lbl x={960} y={130} text="our reading: enough to run a trial" at={t(c.good) + 160} size={100} color={K} out={t(c.never) - 260} /><Lbl x={960} y={130} text="our reading: no good reason to expect a win" at={t(c.never) + 260} size={88} color={K} />
    </Scene>
  );
};

/** a point on the good road, u 0..1 by distance */
const ROAD = (() => { const B = [[340, 500, 520, 330, 700, 460, 900, 330], [900, 330, 1100, 200, 1260, 250, 1500, 250]], p: number[][] = []; for (const [a, b, c, d, f, g, h, i] of B) for (let k = 0; k <= 60; k++) { const u = k / 60, v = 1 - u, m = [v * v * v, 3 * v * v * u, 3 * v * u * u, u * u * u]; p.push([a * m[0] + c * m[1] + f * m[2] + h * m[3], b * m[0] + d * m[1] + g * m[2] + i * m[3]]); } let L0 = 0; return p.map((q, i) => { if (i) L0 += Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]); return [q[0], q[1], L0]; }); })();
const roadAt = (u: number) => { const L1 = ROAD[ROAD.length - 1][2] * u, i = Math.max(1, ROAD.findIndex((q) => q[2] >= L1)), a = ROAD[Math.max(0, i - 3)], b = ROAD[Math.min(ROAD.length - 1, i + 3)]; return { x: ROAD[i][0], y: ROAD[i][1], r: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI }; };
export const S22_CAM = { top: { x: 0, y: 220, z: 230 }, home: { x: 0, y: 0, z: 0 } };
/** a road map folded in half: only the good road shows, until the lower half unfolds */
export const FoldedMap: React.FC<Win> = (w) => {
  const c = CUES.s22, e = useE(), p3 = useP3(), z = useZ(), road = 0.4 * e(t(c.fore), 1000, true) + 0.3 * e(t(c.figure), 900, true) + 0.3 * e(t(c.earn) - 700, 900, true), chip = e(t(c.right) - 260, 300), open = e(t(c.leaves) - 260, 900, true), rot = -178 * (1 - open), car = roadAt(Math.min(0.9, road * 0.9));
  const R0 = "M 340 500 C 520 330 700 460 900 330 S 1260 250 1500 250";
  return (
    <Scene {...w}>
      <Room id="s22" wall={["#33261c", "#1d140e"]} floor={["#33261c", "#1d140e"]} y={1200} />
      <L z={-10}><Defs0 /><DefsV /><rect x={196} y={136} width={1552} height={390} fill="rgba(0,0,0,0.4)" /><rect x={184} y={120} width={1552} height={390} fill="#e8edd8" /><path d="M 184 120 H 700 Q 620 240 420 260 T 184 330 Z" fill="#bcd3a4" /><path d="M 1100 510 Q 1180 400 1400 420 T 1736 380 V 510 Z" fill="#bcd3a4" /><path d="M 572 120 V 510 M 960 120 V 510 M 1348 120 V 510" stroke="rgba(80,70,40,0.18)" strokeWidth={5} />
        <path d={R0} fill="none" stroke="#fff" strokeWidth={34} strokeLinecap="round" /><path d={R0} fill="none" stroke="#8d1458" strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray={`${road * 0.9} 2`} /><path d="M 340 500 V 512" stroke="#fff" strokeWidth={34} />
        <g><path d="M 1580 300 V 200" stroke="#33383d" strokeWidth={8} /><rect x={1445} y={134} width={270} height={100} rx={10} fill="url(#vrDk)" stroke="#fff" strokeWidth={5} /><N x={1580} y={205} size={60}>&gt;$5bn</N></g><g transform={`translate(${car.x} ${car.y}) rotate(${car.r})`}><ellipse cx={0} cy={8} rx={66} ry={8} fill="rgba(0,0,0,0.3)" /><path d="M -62 -4 V -26 Q -60 -38 -40 -40 L -22 -66 H 20 L 40 -40 Q 62 -38 64 -22 V -4 Z" fill="url(#vrPl)" stroke="#3a0522" strokeWidth={4} strokeLinejoin="round" /><path d="M -28 -42 L -16 -59 H -2 V -42 Z M 6 -42 V -59 H 16 L 28 -42 Z" fill="#d6e8f1" />{[-34, 36].map((x) => <g key={x}><circle cx={x} cy={-4} r={15} fill="#17191b" /><circle cx={x} cy={-4} r={6} fill="#b9c1c6" /></g>)}</g><g opacity={chip}><rect x={1080} y={404} width={570} height={76} rx={12} fill="#17191b" /><T x={1365} y={459} size={52} color={P}>if things go right</T></g></L>
      {open > 0.02 ? <div style={{ ...full, ...p3, transformOrigin: "960px 510px", transform: `${z(-8)}rotateX(${rot}deg)`, backfaceVisibility: "hidden" }}><Svg><rect x={184} y={510} width={1552} height={400} fill="#e2e6cf" /><path d="M 184 700 Q 420 640 620 760 T 980 910 H 184 Z" fill="#bcd3a4" /><path d="M 572 510 V 910 M 960 510 V 910 M 1348 510 V 910" stroke="rgba(80,70,40,0.18)" strokeWidth={5} /><rect x={184} y={510} width={1552} height={5} fill="rgba(80,70,40,0.35)" />
        <path d="M 340 508 C 340 640 520 680 720 660 S 1080 720 1240 700" fill="none" stroke="#fff" strokeWidth={34} /><path d="M 340 508 C 340 640 520 680 720 660 S 1080 720 1240 700" fill="none" stroke="#565e65" strokeWidth={18} /><rect x={1236} y={610} width={30} height={180} rx={6} fill={R} />{[0, 1, 2].map((i) => <rect key={i} x={1236} y={632 + i * 56} width={30} height={24} fill="#fff" />)}<path d="M 1290 560 Q 1330 640 1296 700 Q 1270 780 1330 850 L 1360 908 H 1734 V 540 Q 1500 590 1290 560 Z" fill="#7ba9c4" stroke="#fff" strokeWidth={6} /><path d="M 1430 660 q 24 -16 48 0 t 48 0 M 1500 760 q 24 -16 48 0 t 48 0" fill="none" stroke="#d6e8f1" strokeWidth={7} strokeLinecap="round" />
        <rect x={700} y={780} width={470} height={76} rx={12} fill="#17191b" /><T x={935} y={835} size={52} color={P}>if they don't</T></Svg></div> : null}
      <Lbl x={960} y={24} text="a forecast that isn't risk-adjusted" at={t(c.figure) - 100} size={80} color={P} />
    </Scene>
  );
};

export const S23_CAM = { top: { x: -60, y: 130, z: 210 }, home: { x: 0, y: 0, z: 0 } };
/** two shelves = the two forecast tiers; the upper one is a trapdoor */
export const ShelfDrops: React.FC<Win> = (w) => {
  const c = CUES.s23, ms = useMs(), e = useE(), at = t(c.cut) - 40, trap = e(at, 260), q = Math.min(1, Math.max(0, (ms - at - 80) / 420)), y = lerp(410, 850, q * q);
  return (
    <Scene {...w}>
      <Room id="s23" wall={["#cfd9dd", "#eaf0f2"]} floor={["#98a5ab", "#6f7c83"]} y={940} />
      <L z={-10}><Defs0 /><DefsV /><rect x={330} y={60} width={34} height={880} fill="url(#vrSt)" /><rect x={1556} y={60} width={34} height={880} fill="url(#vrSt)" />
        <rect x={330} y={410} width={690} height={72} rx={6} fill="url(#vrDk)" /><T x={600} y={466} size={60} color={P}>&gt;$5bn peak year</T><rect x={330} y={850} width={1260} height={78} rx={6} fill="url(#vrDk)" /><T x={600} y={908} size={60} color={P}>$3–5bn peak year</T>
        {[[1020, 1], [1556, -1]].map(([x, s]) => <g key={x} transform={`rotate(${s * trap * 86} ${x} 420)`}><rect x={s > 0 ? x : x - 267} y={410} width={267} height={26} rx={6} fill="#6c747a" stroke="#33383d" strokeWidth={3} /></g>)}</L>
      <L z={8}><V x={1270} foot={y} s={0.84} shadow={q <= 0 || q >= 1} /><Burst ms={ms} at={at + 500} x={1270} y={840} c="#565d63" /></L>
      <Lbl x={680} y={200} text="May 2024" at={t(c.may)} size={110} color={K} /><Lbl x={690} y={660} text="September 2026" at={t(c.sep) + 200} size={76} color={K} />
    </Scene>
  );
};

export const S24_CAM = { home: { x: 0, y: -20, z: 40 }, in: { x: 0, y: -20, z: 140 } };
/** the plinth of S3 again: the vial goes down into it and the light goes out */
export const PlinthEmpties: React.FC<Win> = (w) => {
  const c = CUES.s24, e = useE(), g = e(t(c.three) + 160, 960, true);
  return <Scene {...w}><Plinth gone={g}><V x={960} foot={716 + g * 640} s={1.42} /></Plinth><Lbl x={960} y={330} text="December: gone" at={t(c.three) + 800} size={130} color={P} /></Scene>;
};

export const S25_CAM = { home: { x: 0, y: 0, z: 0 }, stub: { x: 0, y: 10, z: 60 } };
/** a boarding pass to peak sales; its stub, the odds of getting there, comes in blank */
export const BlankStub: React.FC<Win> = (w) => {
  const c = CUES.s25, e = useE(), inn = e(w.from + 250, 700), dock = e(t(c.partner) - 420, 620, true), pf = "#fffdf6";
  const holes = (x: number) => Array.from({ length: 12 }, (_, i) => <circle key={i} cx={x} cy={262 + i * 48} r={9} fill="#b5111b" />);
  return (
    <Scene {...w}>
      <Room id="s25" wall={["#f4333f", "#b5111b"]} floor={["#b5111b", "#8f0e16"]} y={1200} />
      <L z={0} style={{ transform: `translateX(${(1 - inn) * -1500}px)` }}><Defs0 /><DefsV /><rect x={142} y={250} width={1090} height={560} rx={26} fill="rgba(0,0,0,0.3)" /><path d="M 156 230 H 1220 V 790 H 156 Q 130 790 130 764 V 256 Q 130 230 156 230 Z" fill={pf} /><path d="M 130 340 V 256 Q 130 230 156 230 H 1220 V 340 Z" fill="#17191b" /><T x={180} y={304} size={54} color={P} anchor="start">to: peak sales</T>
        <N x={660} y={570} size={220} fill={K}>&gt;$5bn</N><T x={660} y={680} size={56} color="#565e65">in the best year</T><g transform="translate(1110 286)"><path d="M -60 6 L 46 -8 Q 66 -8 62 6 Q 58 16 40 16 L -44 26 Z M -10 2 L -36 -34 H -20 L 24 0 Z M -52 6 L -66 -20 H -54 L -36 4 Z" fill="#fff" /></g>{holes(1220)}</L>
      {dock > 0 ? <L z={10} style={{ transform: `translateX(${(1 - dock) * 900}px)` }}><rect x={1246} y={250} width={550} height={560} rx={26} fill="rgba(0,0,0,0.3)" /><path d="M 1228 230 H 1764 Q 1790 230 1790 256 V 764 Q 1790 790 1764 790 H 1228 Z" fill={pf} /><path d="M 1228 230 H 1764 Q 1790 230 1790 256 V 340 H 1228 Z" fill="#17191b" /><T x={1509} y={304} size={48} color={P}>odds of getting there</T><rect x={1320} y={420} width={380} height={200} rx={16} fill="none" stroke="#8d8674" strokeWidth={7} strokeDasharray="22 16" /><N x={1509} y={574} size={150} fill={K}>?</N></L> : null}
    </Scene>
  );
};

export const S26_CAM = { home: { x: 0, y: 40, z: 0 }, in: { x: 0, y: 40, z: 60 } };
/** the July slide once more, whole: a label says what is not on it */
export const NoOddsOnIt: React.FC<Win> = (w) => (
  <Scene {...w}><Room id="s26" wall={["#c3ccd1", "#dfe5e8"]} floor={["#8d979d", "#5e676c"]} y={1040} /><Slide page={H1} x={384} y={40} k={1.2} /><L z={20}><Defs0 /><DefsV /><rect x={384} y={716} width={1152} height={150} fill="#17191b" /></L><Lbl x={960} y={728} text="no odds anywhere on this slide" at={t(CUES.s26.slide)} size={82} color={P} zz={40} /></Scene>
);
