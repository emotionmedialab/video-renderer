// KIT · gz6 — Zenddmya LONG chunk 6: S21 a new slide with two halves · S22 nothing to read yet · S23 the corridor again, two endings.
import React from "react";
import { useMs } from "./core";
import { lerp, type Win } from "./elora";
import { useSpringX } from "./v2style";
import { Lbl, Scene } from "./cap0";
import { BagOnPole, EyeView, Grad, K, L, Microscope, Myeloma, P, swing, T, Tag, useE, VIEW } from "./gz0";
import { Bench } from "./gz1";
import { Corridor } from "./gz3";
import { CUES, t } from "./gzcues";

// ── S21 (ink) — a microscope slide the size of the room: iMMagine-3, two halves ────────────────────────────────────────
export const S21_CAM = { name: { x: 420, y: 0, z: 230 }, home: { x: 0, y: 0, z: 0 } };
export const NewSlide: React.FC<Win> = (w) => {
  const c = CUES.s21, ms = useMs(), e = useE(), sp = useSpringX(), k = sp(t(c.watch) - 200, 14, 90), a = e(t(c.tests) - 200, 700), b = e(t(c.standard) - 300, 700);
  const half = (x0: number, p: number, fill: string) => <g><rect x={x0} y={356} width={560} height={380} rx={26} fill={fill} opacity={0.25 + 0.75 * p} />{([[110, 100, 52, 10], [275, 128, 58, 70], [446, 96, 50, -30], [130, 270, 56, 20], [300, 286, 50, 110], [450, 262, 58, -15]] as const).map(([a, b, r, rot], i) => { const q = Math.max(0, Math.min(1, p * 2 - i / 6)); return q > 0 ? <Myeloma key={i} x={x0 + a} y={356 + b} r={r * q} rot={rot} /> : null; })}</g>;
  return (
    <Scene {...w}>
      <L z={-140}><defs><radialGradient id="s21g" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stopColor="#4b5f6d" /><stop offset="1" stopColor="#0a0c0d" /></radialGradient></defs><rect x={-400} y={-300} width={2720} height={1700} fill="url(#s21g)" /></L>
      <L z={0}><g transform={`translate(${lerp(-2100, 0, k)} 0)`}>
        <defs><Grad id="s21s" c={["#f6fbfe", "#d5e7f1", "#f0f8fc", "#b9d2df"]} /><Grad id="s21f" c={["#ffffff", "#dfe5e9"]} v /></defs>
        <rect x={132} y={306} width={1680} height={500} rx={18} fill="rgba(0,0,0,0.5)" /><rect x={110} y={284} width={1700} height={500} rx={18} fill="#8fb0c0" /><rect x={110} y={276} width={1700} height={496} rx={18} fill="url(#s21s)" stroke="#ffffff" strokeWidth={4} />
        <path d="M 126 276 H 480 V 772 H 126 Q 110 772 110 756 V 292 Q 110 276 126 276 Z" fill="url(#s21f)" /><T x={295} y={520} size={54} color={K}>iMMagine-3</T><rect x={175} y={556} width={240} height={10} rx={5} fill="#c4ccd1" />
        {half(516, a, "#f7c3c7")}{half(1200, b, "#a9cbe6")}<path d="M 1138 356 V 736" stroke="#8fa7b4" strokeWidth={6} />
        <path d="M 500 296 H 1500" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.9} />
      </g></L>
      <Lbl x={796} y={810} text="Zenddmya" at={t(c.tests) + 260} size={66} color={P} zz={20} />
      <Lbl x={1480} y={810} text="standard combinations" at={t(c.standard)} size={66} color={P} zz={20} />
      <Lbl x={960} y={130} text="after one to three earlier treatments" at={t(c.one)} size={78} color={P} zz={20} />
      {ms < 0 ? null : null}
    </Scene>
  );
};

// ── S22 (red) — the new slide clicks in; both eyepieces are still dark ─────────────────────────────────────────────────
export const S22_CAM = { stage: { x: 0, y: -30, z: 130 }, home: { x: 0, y: 0, z: 0 } };
export const NothingYet: React.FC<Win> = (w) => {
  const c = CUES.s22, ms = useMs(), e = useE(), tg = t(c.confirm) - 420;
  return (
    <Scene {...w}>
      <L z={-160}><defs><Grad id="s22w" c={["#ff3a45", "#c3121d"]} v /></defs><rect x={-400} y={-300} width={2720} height={1700} fill="url(#s22w)" /></L>
      <Bench id="s22b" c={["#8f0e16", "#5f070d"]} />
      <L z={-40}><Microscope id="s22m" slide={e(w.from + 420, 620)} slideFill={["#f7a5ab", "#8fbde0"]} /></L>
      <L z={30}><EyeView side="l" p={1} id="s22l" blank /><EyeView side="r" p={1} id="s22r" blank />
        {ms >= tg ? <Tag x={VIEW.l.x} y={566} w={430} lines={["iMMagine-3", "no result yet"]} rot={swing(ms, tg, 26, 700)} size={46} drop={50} /> : null}
        {ms >= tg + 240 ? <Tag x={VIEW.r.x} y={566} w={430} lines={["benefit still to", "be confirmed"]} rot={swing(ms, tg + 240, -26, 700)} size={46} drop={50} /> : null}</L>
    </Scene>
  );
};

// ── S23 (ink) — the S13 corridor: it rolls to the early door if the trial works; if not, back, and its own door swings to ─
export const S23_CAM = { home: { x: 0, y: 0, z: 0 }, early: { x: 150, y: 0, z: 90 }, late: { x: -60, y: 0, z: 90 } };
export const TwoEndings: React.FC<Win> = (w) => {
  const c = CUES.s23, ms = useMs(), e = useE();
  const go = e(t(c.take) - 300, 1500, true), bk = e(t(c.doesnt) - 250, 1000, true), x = lerp(lerp(1560, 765, go), 1150, bk), tg = t(c.approval) - 420, foot = 890, yes = t(c.take) + 200, no = t(c.doesnt) - 250;
  return (
    <Scene {...w}>
      <Corridor early={1} late={1 - 0.72 * e(t(c.doesnt) + 250, 700, true)} litE={1} litL={1} id="s23" />
      <L z={-40}><BagOnPole x={520} foot={860} s={0.86} drug="carv" /></L>
      <L z={60}><BagOnPole x={x} foot={foot} s={0.92} drug="zen" />{ms >= yes && ms < no ? <g opacity={Math.min(1, (no - ms) / 150)}><path d={`M ${x + 60} 322 H ${x + 270}`} stroke="#8c9197" strokeWidth={10} strokeLinecap="round" /><Tag x={x + 270} y={322} w={290} lines={["if it works"]} rot={swing(ms, yes, -18, 700)} size={48} drop={60} /></g> : null}{ms >= tg ? <><path d={`M ${x - 60} 322 H ${x - 320}`} stroke="#8c9197" strokeWidth={10} strokeLinecap="round" /><Tag x={x - 320} y={322} w={320} lines={["if it fails,", "approval", "at risk"]} rot={swing(ms, tg, 18, 800)} size={48} drop={60} /></> : null}</L>
    </Scene>
  );
};
