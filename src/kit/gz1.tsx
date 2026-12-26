// KIT · gz1 — Zenddmya LONG chunk 1: S1 one microscope, two readings · S3 two bags on one rail · S4 out of the FDA · S5 cells out, hooks on, cells back.
import React from "react";
import { clamp01, useMs } from "./core";
import { lerp, type Win } from "./elora";
import { useSpringX } from "./v2style";
import { Defs, FdaHall, ChairPatient } from "./fd0";
import { Fall, Lbl, Scene } from "./cap0";
import { Bag, BagOnPole, EyeView, Grad, K, L, Microscope, P, R, swing, T, Tag, TCell, useE, VIEW } from "./gz0";
import { CUES, t } from "./gzcues";

/** the lab bench the microscope stands on (S1, S12, S22) */
export const Bench: React.FC<{ id: string; c?: string[] }> = ({ id, c = ["#3a3d41", "#141517"] }) => (
  <L z={-120}><defs><Grad id={id} c={c} v /></defs><polygon points="-300,800 2220,800 2500,1200 -580,1200" fill={`url(#${id})`} /><rect x={-300} y={796} width={2520} height={6} fill="rgba(255,255,255,0.18)" /></L>
);
/** a source plate under a view */
export const Plate: React.FC<{ x: number; y: number; w: number; text: string; p: number; ink?: boolean }> = ({ x, y, w, text, p, ink }) => p <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${p})`}><rect x={-w / 2 + 5} y={7} width={w} height={74} rx={16} fill="rgba(0,0,0,0.35)" /><rect x={-w / 2} width={w} height={74} rx={16} fill={ink ? "#202326" : "#ffffff"} /><T x={0} y={52} size={42} color={ink ? P : K}>{text}</T></g>
);

// ── S1 (ink) — 76 or 61: both figures light first; the camera pulls back to the one instrument they come from ──────────
export const S1_CAM = { tight: { x: 110, y: -40, z: 180 }, home: { x: 0, y: 0, z: 0 }, label: { x: 0, y: 30, z: 90 } };
export const TwoReadings: React.FC<Win> = (w) => {
  const c = CUES.s1, sp = useSpringX(), ms = useMs();
  const a = ms < 700 ? lerp(0.82, 1, sp(-160, 10, 170)) : 1, b = sp(t(c.n61) - 260, 10, 170);
  return (
    <Scene {...w}>
      <Bench id="s1b" />
      <L z={-40}><Microscope id="s1m" /></L>
      <L z={30}>
        <EyeView side="l" p={a} id="s1l"><T x={0} y={52} size={148} color={K}>76%</T></EyeView>
        <EyeView side="r" p={b} id="s1r"><T x={0} y={52} size={148} color={K}>61%</T></EyeView>
        <Plate x={VIEW.l.x} y={606} w={420} text="Gilead's update" p={sp(t(c.update) - 260, 11, 180)} />
        <Plate x={VIEW.r.x} y={606} w={420} text="the FDA label" p={sp(t(c.label) - 320, 11, 180)} />
      </L>
      <Lbl x={960} y={110} text="one trial" at={t(c.same)} size={76} color={P} zz={30} />
    </Scene>
  );
};

// ── S3 (red) — the new bag swings onto a rail; the drug it has to beat swings in beside it and they knock together ──────
const RAIL = 130;
export const S3_CAM = { zen: { x: 330, y: 0, z: 170 }, home: { x: 0, y: 0, z: 0 } };
export const TwoBags: React.FC<Win> = (w) => {
  const c = CUES.s3, ms = useMs(), e = useE();
  const t1 = t(c.therapy) - 420, t2 = t(c.fight) - 620, hit = t(c.fight) + 60;
  const k1 = e(t1, 420), k2 = e(t2, 680, true);
  const knock = ms < hit ? 0 : swing(ms, hit, 11, 900);
  return (
    <Scene {...w}>
      <L z={-160}><defs><Grad id="s3w" c={["#ff3a45", "#c3121d"]} v /></defs><rect x={-900} y={-500} width={3720} height={2000} fill="url(#s3w)" /></L>
      <L z={-20}><defs><Grad id="s3r" c={["#ffffff", "#aab0b5", "#6c7277"]} v /></defs><rect x={160} y={RAIL - 34} width={1600} height={26} rx={13} fill="url(#s3r)" />{[260, 1660].map((x) => <rect key={x} x={x - 9} y={-200} width={18} height={RAIL + 170} fill="#d7dbde" />)}</L>
      <L z={20}>
        {ms >= t1 ? <Bag x={630} top={RAIL} s={1.45} drug="zen" rot={lerp(-70, 0, k1) + swing(ms, t1 + 420, 12, 800) + knock} /> : null}
        {ms >= t2 ? <Bag x={1290} top={RAIL} s={1.45} drug="none" rot={(ms < hit ? lerp(-84, 21, k2) : lerp(21, 0, e(hit, 420)))} /> : null}
      </L>
      <Lbl x={630} y={776} text="approved this week" at={t(c.week)} size={60} color={P} />
      <Lbl x={630} y={838} text="for multiple myeloma" at={t(c.myeloma)} size={48} color={P} />
      <Lbl x={1290} y={776} text="the drug to beat" at={t(c.drug)} size={60} color={P} />
    </Scene>
  );
};

// ── S4 (paper) — out of the FDA's door on its pole, wearing the kind of approval it got ───────────────────────────────
export const S4_CAM = { home: { x: 0, y: 0, z: 0 }, tag: { x: -90, y: 20, z: 70 } };
export const OutOfFda: React.FC<Win> = (w) => {
  const c = CUES.s4, ms = useMs(), e = useE();
  const g = t(c.granted) - 250, open = e(g - 260, 420), k = e(g, 900, true);
  const x = lerp(700, 1250, k), foot = lerp(742, 832, k), s = lerp(0.2, 1, k), tg = t(c.accel) - 380;
  return (
    <Scene {...w}>
      <L z={-60}><defs><Grad id="s4f" c={["#e3e5e7", "#b9bdc1"]} v /></defs><polygon points="-200,760 2120,760 2300,1100 -380,1100" fill="url(#s4f)" /><Defs p="s4" />
        <FdaHall p="s4" x={700} foot={770} s={1.45} />
        {/* the doorway lights and its two leaves swing out */}
        <rect x={651} y={529} width={98} height={171} fill="#fff3c9" opacity={open} />
        <polygon points={`651,529 ${651 + 49 * (1 - open)},${529 + 10 * open} ${651 + 49 * (1 - open)},${700 + 12 * open} 651,700`} fill="#1f2225" /><polygon points={`749,529 ${749 - 49 * (1 - open)},${529 + 10 * open} ${749 - 49 * (1 - open)},${700 + 12 * open} 749,700`} fill="#1f2225" />
      </L>
      {ms >= g ? <L z={40}><BagOnPole x={x} foot={foot} s={s} drug="zen" />
        {ms >= tg ? <Tag x={x + 345} y={foot - 560} w={380} lines={["accelerated", "approval"]} rot={swing(ms, tg, 34, 800)} ink size={52} drop={60} /> : null}{ms >= tg - 200 ? <path d={`M ${x + 108} ${foot - 560} H ${x + lerp(108, 345, e(tg - 200, 200))}`} stroke="#8c9197" strokeWidth={10} strokeLinecap="round" /> : null}</L> : null}
      <Lbl x={700} y={92} text="December 21" at={t(c.dec) + 120} size={66} color={K} />
    </Scene>
  );
};

// ── S5 (ink) — cells leave the arm, grow hooks in the lab vessel, and go back as one infusion ──────────────────────────
const V = { x: 1120, y: 560, w: 480, h: 420 };
const OUT = (k: number): [number, number] => { const u = 1 - k; return [u * u * 470 + 2 * u * k * 690 + k * k * 900, u * u * 612 + 2 * u * k * 900 + k * k * 640]; };
const SEATS = [[-150, -10, 48], [0, -20, 52], [150, 0, 48], [-90, 130, 52], [80, 140, 54]] as const;
export const S5_CAM = { arm: { x: 330, y: -40, z: 220 }, vessel: { x: 60, y: -10, z: 120 }, home: { x: 400, y: 0, z: 90 } };
export const CellLoop: React.FC<Win> = (w) => {
  const c = CUES.s5, ms = useMs(), e = useE(), sp = useSpringX();
  const c0 = t(c.collect) - 100, hk = sp(t(c.engineer) - 150, 9, 150), r0 = t(c.ret) - 250, back = e(r0, 800, true), bagIn = e(r0 - 120, 420), drip = e(t(c.single) - 100, 500, true), gone = e(r0 + 710, 420, true);
  const tube = e(c0 - 300, 420);
  return (
    <Scene {...w}>
      <L z={-120}><defs><Grad id="s5f" c={["#303338", "#0d0e0f"]} v /></defs><rect x={-1200} y={830} width={4400} height={700} fill="url(#s5f)" /></L>
      <L z={0}>
        <Defs p="s5" />
        <ChairPatient p="s5" x={380} foot={850} s={1.35} v={2} pole={false} />
        {tube > 0 && back < 1 ? <><path d="M 470 612 Q 690 900 900 640" fill="none" stroke="#5d666d" strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={`${tube} 2`} opacity={1 - back} /><path d="M 470 612 Q 690 900 900 640" fill="none" stroke="#c9d6de" strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={`${tube} 2`} opacity={0.75 * (1 - back)} /></> : null}
        {/* a culture flask: round shoulders, narrow neck, vent cap; it leaves once the cells have */}
        <defs><Grad id="s5g" c={["#a9bac5", "#ffffff", "#dbe6ed", "#8ca0ad"]} /></defs>
        <g transform={`translate(${V.x + 1500 * gone} ${V.y})`}><ellipse cy={268} rx={280} ry={20} fill="rgba(0,0,0,0.5)" />
          <path d="M -62 -300 V -214 Q -66 -190 -150 -168 Q -262 -136 -262 -20 V 176 Q -262 260 -176 262 H 176 Q 262 260 262 176 V -20 Q 262 -136 150 -168 Q 66 -190 62 -214 V -300 Z" fill="url(#s5g)" opacity={0.36} stroke="#e8f1f6" strokeWidth={6} />
          <path d="M -250 -70 Q -120 -56 0 -70 T 250 -70 V 176 Q 250 250 176 252 H -176 Q -250 250 -250 176 Z" fill="#f3a9af" opacity={0.62} />
          <rect x={-78} y={-352} width={156} height={62} rx={14} fill="#F4212D" /><rect x={-78} y={-352} width={156} height={20} rx={10} fill="#ff767d" />{[-52, -26, 0, 26, 52].map((d) => <path key={d} d={`M ${d} -326 V -296`} stroke="#a50f18" strokeWidth={5} />)}
          <path d="M -222 -40 V 160" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.7} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M 206 ${10 + k * 50} H 240`} stroke="#ffffff" strokeWidth={6} opacity={0.75} />)}</g>
      </L>
      <L z={50}>
        {SEATS.map(([a, b, r], i) => {
          const k = e(c0 + i * 210, 760, true); if (ms < c0 + i * 210) return null;
          const p = OUT(Math.min(1, k / 0.8)), q = clamp01((k - 0.8) / 0.2), bk = e(r0 + 260 + i * 40, 540, true);
          const x = lerp(k < 0.8 ? p[0] : 900, V.x + a, q), y = lerp(k < 0.8 ? p[1] : 640, V.y + b, q);
          return bk >= 1 ? null : <TCell key={i} x={lerp(x, 660, bk)} y={lerp(y, 400, bk) - Math.sin(bk * Math.PI) * 260} r={lerp(lerp(18, r, q), 14, bk)} hooks={k >= 1 ? hk : 0} rot={i * 23} />;
        })}
        {bagIn > 0 ? <><g transform={`translate(0 ${(1 - bagIn) * -900})`}><BagOnPole x={660} foot={858} s={0.95} drug="zen" /></g>{drip > 0 ? <path d="M 648 598 C 648 700 560 720 474 616" fill="none" stroke="#f2a3aa" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${drip} 2`} /> : null}</> : null}
      </L>
      <Lbl x={1120} y={120} text="engineered to hunt the cancer" at={t(c.engineer) + 260} size={64} color={P} out={t(c.ret) - 280} />
      <Lbl x={540} y={110} text="back in one infusion" at={t(c.ret) + 200} size={64} color={P} />
    </Scene>
  );
};
export { R };
