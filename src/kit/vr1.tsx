// KIT · vr1 — volrustomig LONG chunk 1: S1 the lens on the real footnote · S2 the number stands on the small print · S3 the vial · S4 the slide in the room · S5 four floors go dark · S6 two brakes, one tool.
import React from "react";
import { clamp01, useMs } from "./core";
import { lerp, type Win } from "./elora";
import { Fall, Lbl, Scene } from "./cap0";
import { K, L, P, T, useE } from "./gz0";
import { Burst, Defs0, Room, Svg } from "./im0";
import { Bust } from "./nk4";
import { BLD, Brakes, DefsV, H1, Hospital, Lens, N, Slide, Tool, V } from "./vr0";
import { CUES, t } from "./vrcues";

const HOME = { x: 0, y: 0, z: 0 };
/** where a page point sits on stage */
const pt = (px: number, py: number, x: number, y: number, k: number) => ({ x: x + px * k, y: y + py * k });

const S1P = { x: 192, y: 60, k: 1.6 }, risk = pt(114.6, 502, S1P.x, S1P.y, S1P.k);
export const S1_CAM = { num: { x: 40, y: 40, z: 0 }, foot: { x: 960 - risk.x - 330, y: 540 - risk.y, z: 330 } };
/** the glass starts on the number, travels down the page to the small print, then runs back along the first line to the phrase */
export const LensOnFootnote: React.FC<Win> = (w) => {
  const c = CUES.s1, e = useE(), down = e(t(c.small) - 900, 1000, true), back = e(t(c.small) + 560, 900, true), cx = lerp(lerp(321, 330, down), 114.6, back), cy = lerp(143, 502, down), o = pt(cx, cy, S1P.x, S1P.y, S1P.k);
  return (
    <Scene {...w}>
      <Room id="s1" wall={["#2c3338", "#111416"]} floor={["#1a1e21", "#0a0b0c"]} y={1000} />
      <Slide page={H1} {...S1P} />
      <Lens page={H1} x={o.x + 120 * back} y={o.y} r={236} cx={cx} cy={cy} M={lerp(4.6, 7.1, down)} z={40} ring={back > 0 ? { ...H1.risk, p: e(t(c.not) - 40, 460, true) } : { ...H1.five, p: e(t(c.five) - 160, 420, true) }} />
    </Scene>
  );
};

/** the number stands on a strip of small print laid across a gap; the strip gives way */
export const S2_CAM = { near: { x: 0, y: -60, z: 130 } };
export const StandsOnSmallPrint: React.FC<Win> = (w) => {
  const c = CUES.s2, ms = useMs(), e = useE(), land = t(c.one), snapAt = t(c.matter) - 60, sag = e(land, 420) * 8 + e(t(c.phrase), 700, true) * 40, q = clamp01((ms - snapAt) / 380), br = clamp01((ms - snapAt) / 300), Y = 600, x0 = 500, x1 = 1420, fall = sag + q * q * (346 - sag);
  return (
    <Scene {...w}>
      <Room id="s2" wall={["#ff3a45", "#b5111b"]} floor={["#8f0e16", "#4f060b"]} y={1010} />
      <L z={-10}><Defs0 /><DefsV /><rect x={x0 + 40} y={Y + 6} width={x1 - x0 - 80} height={900} fill="#4f060b" /><path d={`M ${x0 + 40} ${Y + 350} H ${x1 - 40} V ${Y + 900} H ${x0 + 40} Z`} fill="#2c0306" />{[[-900, x0 + 60], [x1 - 60, 2820]].map(([a, b], i) => <g key={i}><rect x={a} y={Y + 6} width={b - a} height={900} fill="#3a3f44" /><rect x={a} y={Y + 6} width={b - a} height={24} fill="#8b949a" /><rect x={i ? a : b - 26} y={Y + 30} width={26} height={870} fill="#23272a" /></g>)}</L>
      <L z={10}>{br <= 0 ? <g><path d={`M ${x0} ${Y - 26} Q 960 ${Y - 26 + sag * 2} ${x1} ${Y - 26} V ${Y + 62} Q 960 ${Y + 62 + sag * 2} ${x0} ${Y + 62} Z`} fill="#fffdf6" stroke="#cfc6b2" strokeWidth={3} /><T x={960} y={Y + 42 + sag} size={52} color={K}>not adjusted for risk</T></g>
        : <g>{[[x0, 1], [x1, -1]].map(([x, s]) => <g key={x} transform={`rotate(${s * 74 * br} ${x + s * 60} ${Y})`}><path d={`M ${x} ${Y - 26} H ${x + s * 420} l ${-s * 22} 28 l ${s * 34} 26 l ${-s * 18} 34 H ${x} Z`} fill="#fffdf6" stroke="#cfc6b2" strokeWidth={3} /></g>)}</g>}</L>
      <Fall at={land} ox={960} oy={Y - 26} h={900} zz={20}><div style={{ position: "absolute", inset: 0, transform: `translateY(${fall - 40}px)` }}><Svg><path d="M 1290 330 l 46 -34 V 566 l -46 48 Z" fill="#1a1d20" /><path d="M 630 330 l 46 -34 H 1336 l -46 34 Z" fill="#565e65" /><rect x={630} y={330} width={660} height={284} rx={6} fill="url(#vrDk)" stroke="#0d0f10" strokeWidth={4} /><N x={960} y={498} size={150}>&gt;$5bn</N><T x={960} y={566} size={46} color="#c9d0d5">peak-year forecast</T></Svg></div></Fall>
      <L z={30}><Burst ms={ms} at={snapAt + 380} x={960} y={930} /></L>
    </Scene>
  );
};

/** S3 and S24 share this plinth. `gone` 0..1 lowers the vial into it and the light goes out */
export const Plinth: React.FC<{ gone: number; children?: React.ReactNode }> = ({ gone, children }) => (
  <>
    <Room id="plin" wall={["#2a3137", "#0f1214"]} floor={["#23292d", "#090a0b"]} y={860} />
    <L z={-20}><Defs0 /><DefsV /><g opacity={1 - gone}><path d="M 830 -80 H 1090 L 1420 830 H 500 Z" fill="#fff3cf" opacity={0.13} /><ellipse cx={960} cy={560} rx={430} ry={380} fill="url(#vrLt)" opacity={0.35} /></g></L>
    <L z={0}><ellipse cx={960} cy={962} rx={420} ry={24} fill="rgba(0,0,0,0.5)" /></L>
    <L z={0}><clipPath id="plinclip"><rect x={0} y={-600} width={1920} height={1300} /></clipPath><g clipPath="url(#plinclip)">{children}</g></L>
    <L z={4}><path d="M 660 700 H 1260 L 1290 960 H 630 Z" fill="url(#vrDk)" stroke="#5f656a" strokeWidth={4} /><path d="M 640 700 Q 960 742 1280 700 V 726 Q 960 768 640 726 Z" fill="#6c747a" /><rect x={760} y={800} width={400} height={96} rx={8} fill="#c9b27a" stroke="#6b5a2c" strokeWidth={4} /><T x={960} y={864} size={48} color={K}>AstraZeneca</T></L>
  </>
);
export const S3_CAM = { near: { x: 0, y: 40, z: 60 }, in: { x: 0, y: -20, z: 200 } };
export const TheVial: React.FC<Win> = (w) => {
  const ms = useMs(), land = t(CUES.s3.drug);
  return <Scene {...w}><Plinth gone={0} /><Fall at={land} ox={960} oy={712} h={1000} zz={2}><Svg><V x={960} foot={716} s={1.42} /></Svg></Fall><L z={6}><Burst ms={ms} at={land} x={960} y={700} /></L></Scene>;
};

/** the real July slide on a meeting-room screen */
const S4P = { x: 318, y: 74, k: 1.3375 };
export const S4_CAM = { home: HOME, in: { x: 0, y: 71, z: 280 } };
export const SlideInTheRoom: React.FC<Win> = (w) => {
  const c = CUES.s4, e = useE(), up = e(t(c.july) - 500, 700, true);
  return (
    <Scene {...w}>
      <Room id="s4" wall={["#dfe5e8", "#b9c3c8"]} floor={["#8d979d", "#5e676c"]} y={900} />
      <L z={-20}><Defs0 /><DefsV /><rect x={284} y={42} width={1352} height={850} rx={14} fill="#17191b" /><rect x={318} y={74} width={1284} height={722.3} fill="#2a2f33" /><T x={960} y={858} size={46} color="#e8edf0">results slide, July 27, 2026</T></L>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${(1 - up) * -30}px)`, opacity: up }}><Slide page={H1} {...S4P} z={-10} shadow={false} marks={[{ ...H1.vol, p: e(t(c.still) - 60, 460, true), sw: 6 }, { ...H1.five, p: e(t(c.five) - 160, 460, true), sw: 6 }]} /></div>
      {[190, 560, 1360, 1740].map((x, i) => <Bust key={x} x={x} foot={1100} s={1.25} rear tone="ink" v={i} />)}
    </Scene>
  );
};

export const S5_CAM = { near: { x: 0, y: 0, z: 0 }, home: { x: 0, y: 14, z: 40 } };
/** night outside, the four floors: used by S5, S10 and S16 */
export const Night: React.FC<{ lit: number[]; dawn?: boolean }> = ({ lit, dawn }) => (
  <>
    <Room id={dawn ? "dawn" : "night"} wall={dawn ? ["#93a7b5", "#d9d2c6"] : ["#1d2831", "#33434f"]} floor={dawn ? ["#8d8a80", "#5f5c54"] : ["#14181b", "#070808"]} y={900}>{[60, 210, 1640, 1790].map((x, i) => <rect key={x} x={x} y={[420, 300, 340, 470][i]} width={130} height={600} fill={dawn ? "#a9b2b6" : "#18212a"} />)}</Room>
    <L z={0}><Defs0 /><DefsV /><Hospital lit={lit} /></L>
  </>
);
export const FloorsGoDark: React.FC<Win> = (w) => {
  const c = CUES.s5, e = useE(), a = t(c.closed) - 460;
  return <Scene {...w}><Night lit={[0, 1, 2, 3].map((i) => i ? 1 - e(a + (i - 1) * 220, 130) : 0)} /><Lbl x={960} y={36} text="December 22, 2026" at={t(c.dec) + 120} size={82} color={P} /></Scene>;
};

/** S6 and S27 use the same cell and seats */
export const CELL = { x: 640, y: 500 };
export const S6_CAM = { near: { x: 60, y: 0, z: 70 }, home: HOME };
export const TwoBrakesOneTool: React.FC<Win> = (w) => {
  const c = CUES.s6, ms = useMs(), e = useE(), inn = e(t(c.one) - 200, 760, true), up = e(t(c.pd1) - 80, 420), dn = e(t(c.ctla) + 60, 420), roll = e(t(c.brakes), 1500, true), land = t(c.two) + 40;
  return (
    <Scene {...w}>
      <Room id="s6" wall={["#f0d9d3", "#fbf1ec"]} floor={["#e3b9b0", "#c98f86"]} y={900} />
      <L z={0}><Defs0 /><DefsV /><Brakes {...CELL} up={up} dn={dn} rot={roll * 150} /></L>
      <L z={12}><Tool {...CELL} up={up} dn={dn} dx={(1 - inn) * 1300} d="vol" /></L>
      <L z={0}><rect x={1290} y={786} width={420} height={24} rx={8} fill="#8b949a" /><rect x={1484} y={810} width={32} height={150} fill="#6c747a" /></L>
      <Fall at={land} ox={1500} oy={786} h={900} zz={10}><Svg><V x={1500} foot={788} s={1.5} /></Svg></Fall><L z={14}><Burst ms={ms} at={land} x={1500} y={780} c={"#8d1458"} /></L>
      <L z={20}><T x={CELL.x} y={CELL.y + 18} size={56} color="#17324a">T cell</T></L>
    </Scene>
  );
};
