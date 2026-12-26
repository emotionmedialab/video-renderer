// KIT · gz5 — Zenddmya LONG chunk 5: S18 two piles of cash · S19 gloves meet and hold · S19b on the balance · S20 an even split.
import React from "react";
import { clamp01, useMs } from "./core";
import { lerp, type Win } from "./elora";
import { useSpringX } from "./v2style";
import { FootageScrim } from "./blocks";
import { Lbl, Scene } from "./cap0";
import { BagOnPole, Bundle, Fig, Grad, K, L, P, R, swing, T, useE } from "./gz0";
import { CUES, t } from "./gzcues";

// ── S18 (paper) — one bundle = $10,000: 61.8 against 57.2; what sits above Carvykti's level turns red ───────────────────
const BW = 88, BH = 72, BASE = 836;
const Pile: React.FC<{ cx: number; n: number; at: number; dur: number; redFrom?: number; red: boolean }> = ({ cx, n, at, dur, redFrom = 1e9, red }) => {
  const ms = useMs(), out: React.ReactNode[] = [];
  for (let i = 0; i < Math.ceil(n); i++) {
    const p = clamp01((ms - at - (i / n) * dur) / 260); if (p <= 0) continue;
    const row = Math.floor(i / 8), x = cx - 4 * BW + (i % 8) * BW, y = BASE - (row + 1) * (BH + 3) - 900 * (1 - p * p), f = Math.min(1, n - i), W = (BW - 5) * f;
    const cut = i >= redFrom ? 0 : i + 1 > redFrom ? redFrom - i : 1;
    if (red && cut < 1) { if (cut > 0) out.push(<Bundle key={`${i}g`} x={x} y={y} w={(BW - 5) * cut} h={BH} />); out.push(<Bundle key={`${i}r`} x={x + (BW - 5) * cut} y={y} w={W - (BW - 5) * cut} h={BH} red />); }
    else out.push(<Bundle key={i} x={x} y={y} w={W} h={BH} />);
  }
  return <>{out}</>;
};
const Pallet: React.FC<{ cx: number; name: string; tone: string }> = ({ cx, name, tone }) => <g><ellipse cx={cx} cy={924} rx={420} ry={16} fill="rgba(0,0,0,0.25)" /><rect x={cx - 380} y={BASE} width={760} height={78} rx={8} fill="#8a6a4d" /><rect x={cx - 380} y={BASE} width={760} height={12} rx={4} fill="#b48f6c" /><rect x={cx - 150} y={BASE + 9} width={300} height={62} rx={8} fill={tone} /><T x={cx} y={BASE + 55} size={46} color={P}>{name}</T></g>;
export const S18_CAM = { carv: { x: -330, y: -20, z: 150 }, home: { x: 0, y: 0, z: 0 }, extra: { x: 170, y: 60, z: 110 } };
export const TwoPiles: React.FC<Win> = (w) => {
  const c = CUES.s18, ms = useMs(), e = useE(), red = t(c.n46), lv = e(red - 620, 600, true), y57 = BASE - 7 * (BH + 3), top = y57 - BH - 6, xc = 1420 - 4 * BW + 1.2 * BW + 2;
  return (
    <Scene {...w}>
      <L z={-120}><defs><Grad id="s18w" c={["#ffffff", "#e3e8eb"]} v /><Grad id="s18f" c={["#cfd6da", "#a9b3b9"]} v /></defs><rect x={-300} y={-300} width={2520} height={1150} fill="url(#s18w)" /><rect x={-300} y={850} width={2520} height={500} fill="url(#s18f)" /></L>
      <L z={0}><Pallet cx={500} name="Zenddmya" tone={R} /><Pallet cx={1420} name="Carvykti" tone="#3b3f44" /><Pile cx={1420} n={57.2} at={w.from + 420} dur={1300} red={false} /><Pile cx={500} n={61.8} at={t(c.list) - 900} dur={1450} redFrom={57.2} red={ms >= red} />
        {lv > 0 ? <path d={`M 1790 ${y57 - 4} H ${xc} V ${top} H 1062 V ${y57 - 4} H 130`} fill="none" stroke={K} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${lv} 2`} /> : null}</L>
      <Lbl x={960} y={560} text="$10,000" at={t(c.list) - 100} size={42} color={K} />
      <Lbl x={960} y={608} text="a bundle" at={t(c.list) - 100} size={42} color={K} />
      <Lbl x={500} y={84} text="$618,000 list price" at={t(c.n618)} size={76} color={K} />
      <Lbl x={846} y={204} text="+$46,000" at={red} size={72} color={R} />
    </Scene>
  );
};

// ── S19 (red) — two gloves come together and hold: nobody goes down ───────────────────────────────────────────────────
const Glove: React.FC<{ id: string; c: string[]; cuff: string; name: string; flip?: boolean; stroke: string }> = ({ id, c, cuff, name, flip, stroke }) => (
  <g transform={flip ? "scale(-1 1)" : undefined}>
    <defs><Grad id={id} c={c} v /></defs>
    <path d="M -760 -96 H -400 V 128 H -760 Z" fill="#c98f6c" /><path d="M -760 70 H -400 V 128 H -760 Z" fill="#a8704f" />
    <rect x={-452} y={-128} width={170} height={272} rx={26} fill={cuff} stroke={stroke} strokeWidth={5} />
    <path d="M -300 -118 Q -240 -150 -120 -150 Q 0 -146 0 -40 V 40 Q 0 150 -110 158 H -300 Q -326 150 -326 118 V -90 Q -326 -114 -300 -122 Z" fill={`url(#${id})`} stroke={stroke} strokeWidth={5} />
    <path d="M -306 -96 Q -300 -196 -214 -222 Q -120 -244 -66 -214 Q -22 -186 -46 -146 Q -72 -112 -134 -118 Q -186 -122 -206 -76 Q -222 -36 -262 -34" fill={`url(#${id})`} stroke={stroke} strokeWidth={5} strokeLinejoin="round" /><path d="M -250 -172 Q -206 -206 -136 -206" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.6} /><path d="M -40 -84 Q -22 -66 -22 -20" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.5} />{[-80, -30, 20, 70, 114].map((y) => <path key={y} d={`M -430 ${y} H -356`} stroke={stroke} strokeWidth={8} strokeLinecap="round" />)}
    <g transform={flip ? "translate(-300 0) scale(-1 1) translate(300 0)" : undefined}><g transform="translate(-300 0)" /></g>
    <g transform={`translate(-156 62) ${flip ? "scale(-1 1)" : ""}`}><T x={0} y={14} size={46} color={cuff === "#2b2e31" ? P : R}>{name}</T></g>
  </g>
);
export const S19_CAM = { home: { x: 0, y: 0, z: 0 }, hold: { x: 0, y: 20, z: 190 } };
export const NotAKnockout: React.FC<Win> = (w) => {
  const c = CUES.s19, ms = useMs(), e = useE(), hit = t(c.ko) - 60;
  const k = clamp01((ms - (t(c.take) - 200)) / (hit - t(c.take) + 200)), kk = k * k, rec = ms > hit ? 26 * Math.sin(clamp01((ms - hit) / 380) * Math.PI) : 0, d = lerp(620, 0, kk) + rec;
  return (
    <Scene {...w}>
      <L z={-160}><defs><Grad id="s19w" c={["#ff3a45", "#b5111b"]} v /></defs><rect x={-400} y={-300} width={2720} height={1700} fill="url(#s19w)" />{[640, 740, 840].map((y) => <g key={y}><path d={`M -400 ${y} H 2320`} stroke="rgba(0,0,0,0.25)" strokeWidth={20} transform="translate(0 10)" /><path d={`M -400 ${y} H 2320`} stroke="#ffffff" strokeWidth={16} /></g>)}</L>
      <L z={20}><g transform={`translate(${958 - d} 470) scale(1.25)`}><Glove id="s19a" c={["#ffffff", "#e9edf0", "#aab4bb"]} cuff="#ffffff" name="Zenddmya" stroke="#7d878e" /></g><g transform={`translate(${962 + d} 470) scale(1.25)`}><Glove id="s19b" c={["#70777e", "#3b3f44", "#17181a"]} cuff="#2b2e31" name="Carvykti" flip stroke="#0f1011" /></g>
        {ms >= hit && ms < hit + 460 ? Array.from({ length: 10 }, (_, i) => { const q = e(hit, 460), a = (i / 10) * Math.PI * 2; return <circle key={i} cx={960 + Math.cos(a) * 240 * q} cy={430 + Math.sin(a) * 240 * q} r={13 * (1 - q)} fill={P} />; }) : null}</L>
      <Lbl x={960} y={96} text="our take" at={t(c.take)} size={72} color={P} />
    </Scene>
  );
};

// ── S19b (ink) — footage: doctors walk the ward; then the choice on a balance: it tips, then comes back level ───────────
/** Zenddmya's label: a sheet standing on its clip stand, boxed warning at the top */
const WarnSheet: React.FC = () => <g><ellipse cy={-4} rx={150} ry={9} fill="rgba(0,0,0,0.3)" /><path d="M -110 -4 L -86 -34 H 86 L 110 -4 Z" fill="#5d6369" /><rect x={-140} y={-424} width={290} height={396} rx={8} fill="#b9c2c8" /><rect x={-150} y={-432} width={290} height={396} rx={8} fill="#ffffff" stroke="#aab4bb" strokeWidth={3} /><rect x={-150} y={-432} width={290} height={64} rx={8} fill={R} /><T x={-5} y={-388} size={42} color={P}>Zenddmya</T>
  <rect x={-126} y={-346} width={242} height={150} fill="none" stroke="#111214" strokeWidth={9} /><rect x={-126} y={-346} width={242} height={42} fill="#111214" /><T x={-5} y={-316} size={27} color={P}>boxed warning</T>{[0, 1, 2].map((i) => <rect key={i} x={-104} y={-286 + i * 28} width={198 - i * 34} height={11} rx={5} fill="#8b9197" />)}{[0, 1, 2, 3].map((i) => <rect key={i} x={-126} y={-172 + i * 30} width={242 - (i % 2) * 40} height={10} rx={5} fill="#cdd4d9" />)}</g>;
/** Carvykti's record: a stack of thick folders */
const Records: React.FC = () => <g><ellipse cy={-4} rx={190} ry={10} fill="rgba(0,0,0,0.3)" />{[0, 1, 2, 3, 4].map((i) => { const y = -84 - i * 80, dx = [0, 14, -10, 8, -6][i]; return <g key={i} transform={`translate(${dx} 0)`}><rect x={-172} y={y} width={344} height={78} rx={10} fill={i % 2 ? "#4c5259" : "#33383d"} stroke="#17181a" strokeWidth={3} /><rect x={-160} y={y + 14} width={338} height={50} fill="#f4f0e6" />{[24, 34, 44, 54].map((d) => <path key={d} d={`M -156 ${y + d} H 176`} stroke="#cfc8b8" strokeWidth={2} />)}<rect x={-172} y={y} width={130} height={78} rx={10} fill={i % 2 ? "#4c5259" : "#33383d"} /><path d={`M -166 ${y + 8} H 164`} stroke="#fff" strokeWidth={4} opacity={0.3} /></g>; })}<rect x={-104} y={-300} width={208} height={62} rx={8} fill="#ffffff" stroke="#8b9197" strokeWidth={3} /><T x={0} y={-254} size={42} color={K}>Carvykti</T></g>;
export const S19B_CAM = { home: { x: 0, y: 0, z: 0 }, pans: { x: 0, y: 30, z: 80 } };
export const OnTheBalance: React.FC<Win> = (w) => {
  const c = CUES.s19b, ms = useMs(), e = useE(), sp = useSpringX(), a0 = t(c.weighing) - 420, on = e(a0, 420);
  const tilt = -8 * e(t(c.cleaner) - 200, 500, true) + 8 * sp(t(c.longer) - 420, 11, 90), rad = (tilt * Math.PI) / 180, pan = (s: number) => [960 + s * 520 * Math.cos(rad), 690 + s * 520 * Math.sin(rad)];
  return (
    <Scene {...w}>
      <FootageScrim from={w.from + 100} to={a0 + 150} src="broll/take-doctors.mp4" max={0.8} scrim={[0.25, 0.5]} />
      <Lbl x={960} y={450} text="no head-to-head trial" at={t(c.h2h)} size={130} color={P} out={a0 - 100} />
      {on > 0 ? <><L z={-100}><defs><Grad id="s19f" c={["#3a3d41", "#101112"]} v /><Grad id="s19m" c={["#7b8086", "#f4f6f7", "#c6cbcf", "#7b8086"]} /><Grad id="s19n" c={["#f4f6f7", "#8c9197"]} v /></defs><rect x={-400} y={850} width={2720} height={700} fill="url(#s19f)" opacity={on} /></L>
        <L z={0} style={{ transform: ` translateY(${(1 - on) * 700}px)` }}>
          <ellipse cx={960} cy={924} rx={250} ry={18} fill="rgba(0,0,0,0.5)" /><path d="M 760 920 Q 770 868 900 860 L 930 700 H 990 L 1020 860 Q 1150 868 1160 920 Z" fill="url(#s19m)" stroke="#5f656a" strokeWidth={4} />
          <g transform={`rotate(${tilt} 960 690)`}><rect x={410} y={674} width={1100} height={32} rx={14} fill="url(#s19n)" stroke="#5f656a" strokeWidth={4} /></g><circle cx={960} cy={690} r={36} fill="url(#s19m)" stroke="#5f656a" strokeWidth={5} />
          {[-1, 1].map((s) => { const [x, y] = pan(s); return <g key={s}><rect x={x - 11} y={y - 62} width={22} height={62} fill="#8c9197" /><rect x={x - 200} y={y - 86} width={400} height={28} rx={12} fill="url(#s19n)" stroke="#5f656a" strokeWidth={4} /><g transform={`translate(${x} ${y - 86})`}>{s < 0 ? <WarnSheet /> : <Records />}</g></g>; })}
        </L></> : null}
      <Lbl x={440} y={868} text="cleaner warning label" at={t(c.cleaner)} size={58} color={P} zz={10} />
      <Lbl x={1480} y={868} text="longer record" at={t(c.longer)} size={58} color={P} zz={10} />
    </Scene>
  );
};

// ── S20 (paper) — the late-stage group walks up, parts, and lines up in two equal halves ──────────────────────────────
export const S20_CAM = { group: { x: 0, y: -40, z: 170 }, home: { x: 0, y: 0, z: 0 } };
export const EvenSplit: React.FC<Win> = (w) => {
  const c = CUES.s20, e = useE(), sp = e(t(c.split) - 200, 1150, true);
  return (
    <Scene {...w}>
      <L z={-120}><defs><Grad id="s20w" c={["#ffffff", "#e6ebee"]} v /><Grad id="s20f" c={["#d2d9dd", "#aeb8be"]} v /></defs><rect x={-300} y={-300} width={2520} height={1000} fill="url(#s20w)" /><rect x={-300} y={690} width={2520} height={700} fill="url(#s20f)" /></L>
      <L z={-30}><BagOnPole x={330} foot={800} s={0.96} drug="zen" /><BagOnPole x={1590} foot={800} s={0.96} drug="carv" /></L>
      <L z={20}>{Array.from({ length: 24 }, (_, i) => { const r = Math.floor(i / 8), q = i % 8, left = q < 4, y = 650 + r * 104, x0 = 960 + (q - 3.5) * 82 + (r % 2 ? 24 : -24), x1 = left ? 525 + q * 92 + (r % 2 ? 24 : 0) : 1095 + (q - 4) * 92 + (r % 2 ? 24 : 0), b = sp > 0 && sp < 1 ? Math.abs(Math.sin(sp * 20 + i)) * 9 : 0;
        return <g key={i}><ellipse cx={lerp(x0, x1, sp)} cy={y + 53} rx={28} ry={8} fill="rgba(0,0,0,0.18)" /><Fig x={lerp(x0, x1, sp)} y={y - b} h={108} fill={sp >= 1 || sp > 0.4 ? (left ? R : "#3b3f44") : "#7d868d"} /></g>; })}</L>
      <Lbl x={960} y={120} text="Leerink analysts on the late-stage group" at={t(c.leerink)} size={66} color={K} />
      <Lbl x={960} y={236} text="about an even split" at={t(c.split)} size={96} color={K} />
    </Scene>
  );
};
export { swing };
