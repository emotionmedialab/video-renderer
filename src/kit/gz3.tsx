// KIT · gz3 — Zenddmya LONG chunk 3: S10 the other eyepiece, 117 patients · S11 the FDA goes over the committee's calls · S12 which one is it? · S13 two doors in one corridor · S13b nearly $2 billion.
import React from "react";
import { clamp01, useMs } from "./core";
import { lerp, type Win } from "./elora";
import { useSpringX } from "./v2style";
import { Defs, Doctor, Stander } from "./fd0";
import { Fall, Lbl, Scene } from "./cap0";
import { BagOnPole, Bundle, EyeView, Field, Fig, Grad, K, L, Microscope, P, R, swing, T, Tag, useE, VIEW } from "./gz0";
import { Bench } from "./gz1";
import { CUES, t } from "./gzcues";

// ── S10 (ink) — Gilead's update, through the left eyepiece: 117 patients, 89 complete, called by an independent committee ──
export const S10_CAM = { near: { x: -300, y: 20, z: 240 }, home: { x: 0, y: 0, z: 0 }, claim: { x: 60, y: 10, z: 110 } };
const F10 = { x: 1260, y: 490, r: 380 };
export const UpdateView: React.FC<Win> = (w) => {
  const c = CUES.s10, e = useE();
  const red = Math.round(89 * e(t(c.complete) - 60, 1300, true));
  return (
    <Scene {...w}>
      <L z={40}><Field cx={F10.x} cy={F10.y} r={F10.r} n={117} ink={0} red={red} show={e(w.from + 420, 1500, true)} id="s10f" /></L>
      <Lbl x={470} y={150} text="Gilead's update · 117 patients" at={t(c.n117)} size={50} color={P} />
      <Lbl x={470} y={280} text="longer follow-up" at={t(c.longer)} size={82} color={P} out={t(c.indep) - 240} />
      <Lbl x={470} y={280} text="independent committee" at={t(c.indep)} size={66} color={P} out={t(c.n76) - 260} />
      <Lbl x={470} y={280} text="76%" at={t(c.n76)} size={250} color={R} />
      <Lbl x={470} y={640} text="called by an" at={t(c.n76) + 420} size={48} color={P} />
      <Lbl x={470} y={698} text="independent committee" at={t(c.n76) + 420} size={48} color={P} />
      <Lbl x={470} y={530} text="complete response" at={t(c.n76) + 220} size={82} color={P} />
    </Scene>
  );
};

// ── S11 (paper) — the committee's call sheets slide across a desk; the FDA reader runs a loupe down them ─────────────────
export const S11_CAM = { near: { x: 200, y: 0, z: 70 }, home: { x: 0, y: 0, z: 0 }, read: { x: -40, y: 0, z: 50 } };
export const SecondReader: React.FC<Win> = (w) => {
  const c = CUES.s11, ms = useMs(), e = useE();
  const sl = e(t(c.label) - 250, 700, true), rd = e(t(c.check) - 200, 1500, true), sx = lerp(560, 1170, sl), ly = lerp(612, 768, rd);
  return (
    <Scene {...w}>
      <L z={-120}><defs><Grad id="s11w" c={["#f3f5f6", "#d9dde0"]} v /></defs><rect x={-300} y={-200} width={2520} height={900} fill="url(#s11w)" /><rect x={860} y={150} width={330} height={250} rx={6} fill="#dcebf4" stroke="#aeb9c0" strokeWidth={12} /><path d="M 1025 150 V 400" stroke="#aeb9c0" strokeWidth={10} /></L>
      <L z={-20}><Defs p="s11" />{[250, 470, 690].map((x, i) => <Stander key={x} p="s11" x={x} foot={860} s={1.35} dir={1} v={i} top={["#5f6a78", "#7d6f66", "#4f5b52"][i]} />)}<Doctor p="s11" x={1420} foot={860} s={1.22} look={-1} /></L>
      <L z={30}>
        <defs><Grad id="s11d" c={["#8a6a4d", "#6a4d36"]} v /></defs>
        <polygon points="-500,560 2400,560 2500,900 -600,900" fill="url(#s11d)" /><rect x={-600} y={900} width={3100} height={80} fill="#4e3726" />
        {/* the call sheet: one line per patient, each with a call */}
        <g transform={`translate(${sx} 0)`}><polygon points="-168,582 188,582 214,872 -200,872" fill="rgba(0,0,0,0.28)" transform="translate(8 10)" /><polygon points="-168,582 188,582 214,872 -200,872" fill="#ffffff" />
          {Array.from({ length: 7 }, (_, i) => { const y = 612 + i * 36, k = 1 + i * 0.02, on = ly > y - 66 && ms > t(c.check) - 200; return <g key={i}><rect x={-140 * k} y={y - 7} width={190 * k} height={13} rx={6} fill="#cfd4d8" />
            <rect x={78 * k} y={y - 12} width={42} height={24} rx={6} fill={i % 3 === 1 ? "#dfe3e6" : "#7d868d"} stroke="#7d868d" strokeWidth={3} />{on ? <circle cx={148 * k} cy={y} r={10} fill={K} /> : null}</g>; })}</g>
      </L>
      {ms > t(c.fda) - 200 ? <L z={80}><g transform={`translate(${lerp(1700, sx + 96, e(t(c.fda) - 200, 420))} ${ly})`}><path d="M 62 52 L 176 150" stroke="#26292c" strokeWidth={30} strokeLinecap="round" /><circle r={82} fill="#dcefFA" opacity={0.35} /><circle r={82} fill="none" stroke="#3b3f44" strokeWidth={15} /><path d="M -52 -30 Q -36 -58 -6 -62" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g></L> : null}
      <Lbl x={470} y={96} text="the committee" at={w.from + 900} size={58} color={K} zz={10} out={t(c.fda) - 260} />
      <Lbl x={1420} y={96} text="the FDA's own check" at={t(c.fda) + 120} size={58} color={K} zz={10} />
    </Scene>
  );
};

// ── S12 (red) — the instrument comes back; a "?" drops between the two readings; each figure gets a tag saying whose it is ──
export const S12_CAM = { gap: { x: 0, y: 0, z: 110 }, home: { x: 0, y: 0, z: 0 } };
export const WhichOne: React.FC<Win> = (w) => {
  const c = CUES.s12, ms = useMs();
  const tg = t(c.ask) - 420;
  return (
    <Scene {...w}>
      <L z={-160}><defs><Grad id="s12w" c={["#ff3a45", "#c3121d"]} v /></defs><rect x={-400} y={-300} width={2720} height={1700} fill="url(#s12w)" /></L>
      <Bench id="s12b" c={["#8f0e16", "#5f070d"]} />
      <L z={-40}><Microscope id="s12m" /></L>
      <L z={30}>
        <EyeView side="l" p={1} id="s12l"><T x={0} y={52} size={148} color={K}>76%</T></EyeView><EyeView side="r" p={1} id="s12r"><T x={0} y={52} size={148} color={K}>61%</T></EyeView>
        {ms >= tg ? <><Tag x={VIEW.l.x} y={566} w={430} lines={["Gilead's update", "117 patients"]} rot={swing(ms, tg, 26, 700)} size={46} drop={50} /></> : null}
        {ms >= tg + 260 ? <Tag x={VIEW.r.x} y={566} w={430} lines={["the FDA label", "113 patients"]} rot={swing(ms, tg + 260, -26, 700)} size={46} drop={50} /> : null}
      </L>
      <Fall at={t(c.gap)} ox={960} oy={270} h={700} zz={70}><svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><T x={960} y={262} size={250} color={P}>?</T></svg></Fall>
    </Scene>
  );
};

// ── S13 (ink) — one hospital corridor, two doors: after one earlier treatment, after three. Returns in S23 ──────────────
export const DOOR = { early: 560, late: 1420, y0: 270, y1: 770, w: 300 };
/** one doorway: light behind, a leaf hinged on its left edge; `open` 0..1; `lit` = its sign is on */
const Door: React.FC<{ x: number; open: number; lit: number; sign: [string, string]; id: string }> = ({ x, open, lit, sign, id }) => {
  const l = x - DOOR.w / 2, lw = DOOR.w * (1 - 0.82 * open), dy = 44 * open;
  return (
    <g>
      <defs><Grad id={`${id}l`} c={["#fff8dc", "#ffe9a8"]} v /><Grad id={`${id}p`} c={["#9aa7b0", "#6f7d87"]} /></defs>
      <rect x={l - 22} y={DOOR.y0 - 22} width={DOOR.w + 44} height={DOOR.y1 - DOOR.y0 + 22} fill="#59646c" /><rect x={l} y={DOOR.y0} width={DOOR.w} height={DOOR.y1 - DOOR.y0} fill={open > 0 ? `url(#${id}l)` : "#20252a"} />
      <polygon points={`${l},${DOOR.y0} ${l + lw},${DOOR.y0 - dy * 0.4} ${l + lw},${DOOR.y1 + dy} ${l},${DOOR.y1}`} fill={`url(#${id}p)`} stroke="#4a555d" strokeWidth={3} />
      <rect x={l + lw * 0.28} y={DOOR.y0 + 60} width={lw * 0.44} height={130} rx={8} fill="#cfe3ee" opacity={0.85} /><circle cx={l + lw * 0.86} cy={530} r={10} fill="#e9ecee" />
      {open > 0.1 ? <polygon points={`${l + 20},${DOOR.y1} ${l + DOOR.w},${DOOR.y1} ${l + DOOR.w + 120},${DOOR.y1 + 130} ${l - 20},${DOOR.y1 + 130}`} fill="#ffeeb8" opacity={0.22 * open} /> : null}
      <rect x={x - 230} y={118} width={460} height={116} rx={14} fill={lit > 0 ? "#ffffff" : "#3a4147"} opacity={lit > 0 ? 0.35 + 0.65 * lit : 1} /><T x={x} y={166} size={42} color={lit > 0.5 ? K : "#8b959c"}>{sign[0]}</T><T x={x} y={214} size={42} color={lit > 0.5 ? K : "#8b959c"}>{sign[1]}</T>
    </g>
  );
};
export const Corridor: React.FC<{ early: number; late: number; litE: number; litL: number; id: string }> = ({ early, late, litE, litL, id }) => (
  <>
    <L z={-130}><defs><Grad id={`${id}w`} c={["#39434b", "#262d33"]} v /><Grad id={`${id}f`} c={["#59636b", "#24292d"]} v /></defs><rect x={-400} y={-300} width={2720} height={1072} fill={`url(#${id}w)`} /><rect x={-400} y={560} width={2720} height={14} fill="#7b8790" /><polygon points="-400,770 2320,770 2700,1300 -780,1300" fill={`url(#${id}f)`} /></L>
    <L z={-124}><Door x={DOOR.early} open={early} lit={litE} sign={["after one", "earlier treatment"]} id={`${id}e`} /><Door x={DOOR.late} open={late} lit={litL} sign={["after three or more", "earlier treatments"]} id={`${id}t`} /></L>
  </>
);
export const S13_CAM = { in: { x: 0, y: 0, z: 40 }, door: { x: 100, y: 0, z: 80 } };
export const TwoDoors: React.FC<Win> = (w) => {
  const c = CUES.s13, e = useE(), ms = useMs();
  const r = e(t(c.carv) - 420, 900, true), g = e(t(c.approved) - 350, 800, true), x = lerp(lerp(-300, 940, r), 700, g);
  return (
    <Scene {...w}>
      <Corridor early={e(t(c.approved) - 650, 500, true)} late={1} litE={e(t(c.one) - 300, 260)} litL={1} id="s13" />
      <L z={-40}><BagOnPole x={1560} foot={870} s={0.88} drug="zen" /></L>
      <L z={60}><BagOnPole x={x} foot={890} s={0.92} drug="carv" /></L>
      <Lbl x={470} y={800} text="Johnson & Johnson" at={t(c.jnj) - 300} size={56} color={P} out={t(c.approved) - 420} zz={10} />
      <Lbl x={470} y={866} text="and Legend" at={t(c.legend)} size={56} color={P} out={t(c.approved) - 420} zz={10} />
      <Lbl x={320} y={840} text="for some patients" at={t(c.some)} size={60} color={P} zz={10} />
    </Scene>
  );
};

// ── S13b (red) — nineteen and a half bricks of $100 million land on a pallet in front of the globe ───────────────────────
export const S13B_CAM = { stack: { x: 380, y: -40, z: 150 }, home: { x: 0, y: 0, z: 0 } };
export const TwoBillion: React.FC<Win> = (w) => {
  const c = CUES.s13b, ms = useMs(), e = useE();
  const t0 = t(c.sold) - 120, bw = 176, bh = 74, x0 = 560 - 2 * (bw + 8);
  return (
    <Scene {...w}>
      <L z={-160}><defs><Grad id="s13w" c={["#ff3a45", "#b5111b"]} v /><radialGradient id="s13g" cx="0.36" cy="0.32" r="0.8"><stop offset="0" stopColor="#ff8a90" /><stop offset="1" stopColor="#a60d17" /></radialGradient></defs><rect x={-400} y={-300} width={2720} height={1700} fill="url(#s13w)" />
        <g transform={`translate(560 470) scale(${e(w.from + 200, 700)})`}><circle r={430} fill="url(#s13g)" />{[-280, -140, 0, 140, 280].map((y) => <path key={y} d={`M ${-Math.sqrt(430 * 430 - y * y)} ${y} Q 0 ${y + 40} ${Math.sqrt(430 * 430 - y * y)} ${y}`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.3} />)}{[110, 260, 380].map((r) => <ellipse key={r} rx={r} ry={430} fill="none" stroke="#fff" strokeWidth={4} opacity={0.3} />)}</g></L>
      <L z={30}><ellipse cx={560} cy={858} rx={430} ry={20} fill="rgba(0,0,0,0.35)" /><rect x={170} y={816} width={780} height={22} rx={4} fill="#8a6a4d" />{[190, 520, 850].map((x) => <rect key={x} x={x} y={838} width={80} height={24} fill="#6a4d36" />)}
        {Array.from({ length: 20 }, (_, i) => { const row = Math.floor(i / 4), col = i % 4, at = t0 + i * 46, p = clamp01((ms - at) / 240); if (p <= 0) return null;
          return <Bundle key={i} x={x0 + col * (bw + 8)} y={816 - (row + 1) * (bh + 5) - 900 * (1 - p * p)} w={i === 19 ? bw * 0.64 : bw} h={bh} />; })}</L>
      <Lbl x={1450} y={330} text="nearly $2 billion" at={t(c.b2) + 420} size={122} color={P} />
      <Lbl x={1450} y={480} text="worldwide" at={t(c.world)} size={82} color={P} />
      <Lbl x={1450} y={576} text="in the first nine months of 2026" at={t(c.nine)} size={52} color={P} />
    </Scene>
  );
};
export { Fig };
