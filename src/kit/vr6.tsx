// KIT · vr6 — volrustomig LONG chunk 6: S27 same two brakes, another drug · S28 the jaw swaps · S29 the October slide · S30 the bile duct and 2027 · S31 the results, no date.
import React from "react";
import { useMs } from "./core";
import { lerp, type Win } from "./elora";
import { Fall, Lbl, Scene } from "./cap0";
import { K, L, P, T, useE } from "./gz0";
import { Burst, Defs0, Room, Svg } from "./im0";
import { Brakes, DefsV, Envelope, Lens, Q3, Slide, Tool, V } from "./vr0";
import { CUES, t } from "./vrcues";

const Carton: React.FC<{ x: number; foot: number; name: string }> = ({ x, foot, name }) => (
  <g><ellipse cx={x} cy={foot + 2} rx={170} ry={12} fill="rgba(0,0,0,0.4)" /><path d={`M ${x + 130} ${foot - 200} l 30 -24 V ${foot - 24} l -30 24 Z`} fill="#0c5a50" /><path d={`M ${x - 130} ${foot - 200} l 30 -24 H ${x + 160} l -30 24 Z`} fill="#7fdccf" /><rect x={x - 130} y={foot - 200} width={260} height={200} fill="url(#vrTe)" /><rect x={x - 130} y={foot - 140} width={260} height={88} fill="#fff" /><T x={x} y={foot - 80} size={50} color={K}>{name}</T></g>
);
export const S27_CAM = { cell: { x: 500, y: 0, z: 200 }, home: { x: 0, y: 0, z: 0 }, shelf: { x: -520, y: 0, z: 200 } };
/** the brakes of S6, with a different drug's tool; then three approved uses land on a shelf */
export const SameTwoTargets: React.FC<Win> = (w) => {
  const c = CUES.s27, ms = useMs(), e = useE(), inn = e(t(c.hits) - 860, 800, true), out = e(t(c.idea) - 200, 900, true), up = 1 - out + e(t(c.two) - 100, 520), roll = e(t(c.two) + 200, 1100, true), at = [0, 1, 2].map((i) => t(c.three) - 260 + i * 200);
  return (
    <Scene {...w}>
      <Room id="s27" wall={["#22343a", "#0f191c"]} floor={["#16262a", "#070c0d"]} y={930} />
      <L z={0}><Defs0 /><DefsV /><Brakes x={440} y={500} up={up} dn={up} rot={roll * 120} /></L><L z={11}>{out < 1 ? <Tool x={440} y={500} up={up} dn={up} dx={out * 1900} d="vol" /> : null}</L><L z={12}>{inn > 0 ? <g opacity={1 - e(t(c.three) - 900, 400)} transform={`translate(${170 * Math.min(1, (1 - inn) / 0.3)} ${-1100 * Math.max(0, 1 - inn / 0.7)})`}><Tool x={440} y={500} up={up} dn={up} d="cado" /></g> : null}</L><L z={16}><T x={440} y={518} size={56} color="#17324a">T cell</T></L>
      {ms > t(c.cado) - 300 ? <Fall at={t(c.cado) + 60} ox={1420} oy={500} h={900} zz={6}><Svg><V x={1420} foot={496} s={0.98} d="cado" /></Svg></Fall> : null}
      <L z={0}><rect x={960} y={498} width={880} height={22} rx={8} fill="#8b949a" /><rect x={960} y={800} width={880} height={22} rx={8} fill="#8b949a" /></L>
      {["cervical", "cervical", "stomach"].map((n, i) => <Fall key={i} at={at[i]} ox={1104 + i * 282} oy={800} h={260} zz={8}><Svg><Carton x={1104 + i * 282} foot={800} name={n} /></Svg></Fall>)}
      <Lbl x={1400} y={832} text="3 approved uses in China" at={t(c.three) + 260} size={82} color={P} />
    </Scene>
  );
};

/** the tool on its own: its lower jaw is taken off and another goes on */
export const S28_CAM = { home: { x: 0, y: 0, z: 0 }, jaw: { x: 50, y: -40, z: 90 } };
export const JawSwaps: React.FC<Win> = (w) => {
  const c = CUES.s28, e = useE(), ms = useMs(), off = e(t(c.swaps) + 60, 800, true), on = e(t(c.target) - 640, 720, true), hub = e(t(c.target) + 40, 300), rise = e(t(c.another) - 420, 520), jaw = (dx: number, f: string, n: string) => <g transform={`translate(${dx} 0)`}><path d="M 1130 770 H 690 Q 600 770 600 700 V 640 H 680 V 664 H 1130 Z" fill={f} stroke="#22313d" strokeWidth={6} strokeLinejoin="round" /><T x={900} y={738} size={64} color="#fff">{n}</T></g>;
  return (
    <Scene {...w}>
      <Room id="s28" wall={["#ff4650", "#b5111b"]} floor={["#8f0e16", "#4f060b"]} y={930} />
      <L z={0}><Defs0 /><DefsV />{jaw(-off * 1700, "url(#vrGr)", "CTLA-4")}{on > 0 ? jaw((1 - on) * -1700, "url(#vrDk)", "TIGIT") : null}<path d="M 1130 200 H 690 Q 600 200 600 270 V 330 H 680 V 306 H 1130 Z" fill="url(#vrBl)" stroke="#22313d" strokeWidth={6} strokeLinejoin="round" /><T x={900} y={274} size={64} color="#fff">PD-1</T>
        <rect x={1100} y={170} width={100} height={630} rx={46} fill="url(#vrSt)" stroke="#5f656a" strokeWidth={6} /><circle cx={1150} cy={485} r={84} fill="url(#vrPl)" stroke="#5f656a" strokeWidth={7} /><circle cx={1150} cy={485} r={80} fill="url(#vrAm)" opacity={hub} /><circle cx={1150} cy={485} r={54} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} /></L>
      <L z={0} style={{ transform: `translateY(${(1 - rise) * 420}px)` }}><rect x={1370} y={800} width={380} height={24} rx={8} fill="#17191b" /><rect x={1544} y={824} width={32} height={200} fill="#17191b" /></L>
      {ms > t(c.another) - 400 ? <Fall at={t(c.ril) - 100} ox={1560} oy={800} h={900} zz={8}><Svg><V x={1560} foot={802} s={1.36} d="rilve" /></Svg></Fall> : null}<L z={12}><Burst ms={ms} at={t(c.ril) - 100} x={1560} y={796} /></L>
    </Scene>
  );
};

const S = { x: 240, y: 48, k: 1.5 }, rk = { x: S.x + 114.6 * S.k, y: S.y + 511.6 * S.k };
export const S29_CAM = { home: { x: 0, y: 0, z: 0 }, foot: { x: 960 - rk.x - 330, y: 500 - rk.y, z: 330 } };
/** the October slide: same tier, and the glass of S1 finds the same phrase under it */
export const SameSmallPrint: React.FC<Win> = (w) => {
  const c = CUES.s29, e = useE(), inn = e(t(c.same) - 860, 900, true);
  return (
    <Scene {...w}>
      <Room id="s29" wall={["#dfe5e8", "#b9c3c8"]} floor={["#8d979d", "#5e676c"]} y={1100} />
      <Slide page={Q3} {...S} marks={[{ ...Q3.ril, p: e(w.from + 460, 460, true) * (1 - e(t(c.same) - 860, 400)), sw: 7 }, { ...Q3.five, p: e(t(c.tier) - 200, 460, true), sw: 7 }]} />
      <Lbl x={960} y={866} text="results slide, October 30, 2026" at={w.from + 700} size={66} color={K} out={t(c.same) - 1000} />
      {inn > 0 ? <Lens page={Q3} x={lerp(rk.x + 1700, rk.x + 120, inn)} y={rk.y} r={236} cx={lerp(400, 114.6, inn)} cy={511.6} M={7.1} z={40} ring={{ ...Q3.risk, p: e(t(c.same) + 40, 420, true) }} /> : null}
    </Scene>
  );
};

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const S30_CAM = { liver: { x: 400, y: 0, z: 190 }, home: { x: 0, y: 0, z: 0 } };
export const BileDuct: React.FC<Win> = (w) => {
  const c = CUES.s30, e = useE(), duct = e(t(c.bile) - 200, 800, true);
  return (
    <Scene {...w}>
      <Room id="s30" wall={["#2b353b", "#13191c"]} floor={["#1c2328", "#08090a"]} y={1000} />
      <L z={0}><Defs0 /><DefsV /><defs><radialGradient id="vrLiv" cx="0.3" cy="0.25" r="1"><stop offset="0" stopColor="#c8705c" /><stop offset="0.5" stopColor="#8f3a2e" /><stop offset="1" stopColor="#4b1712" /></radialGradient></defs>
        <path d="M 190 420 Q 170 250 340 220 Q 560 190 760 280 Q 860 320 850 370 Q 760 400 690 470 Q 600 590 420 640 Q 240 660 190 420 Z" fill="url(#vrLiv)" stroke="#3b110d" strokeWidth={7} /><path d="M 250 330 Q 320 260 460 262" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.3} /><path d="M 556 226 Q 540 340 590 440" fill="none" stroke="#5d211a" strokeWidth={8} />
        <path d="M 640 830 Q 560 830 560 760 M 640 830 Q 740 830 730 720" fill="none" stroke="#d9a08c" strokeWidth={54} strokeLinecap="round" opacity={0.9} />
        <path d="M 440 420 Q 520 440 560 500 M 660 380 Q 600 430 560 500 M 560 500 Q 570 640 580 790" fill="none" stroke="#1f3a22" strokeWidth={42} strokeLinecap="round" /><path d="M 440 420 Q 520 440 560 500 M 660 380 Q 600 430 560 500 M 560 500 Q 570 640 580 790" fill="none" stroke={duct > 0 ? "#a9d15a" : "#5b7a3a"} strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray={duct > 0 ? undefined : undefined} /><path d="M 470 640 q -60 10 -60 70 q 6 60 52 52 q 44 -10 44 -66 q 0 -40 60 -60" fill="#6f9440" stroke="#1f3a22" strokeWidth={7} opacity={0.95} /></L>
      <Lbl x={516} y={96} text="bile duct cancer data expected" at={t(c.exp) - 60} size={66} color={P} />
      <Fall at={t(c.exp) + 200} ox={1400} oy={896} h={1100} zz={4}><Svg><rect x={1010} y={120} width={800} height={790} rx={18} fill="rgba(0,0,0,0.4)" /><rect x={1000} y={106} width={800} height={790} rx={18} fill="#fffdf6" /><path d="M 1000 240 V 124 Q 1000 106 1018 106 H 1782 Q 1800 106 1800 124 V 240 Z" fill="url(#imRd)" />{[1140, 1400, 1660].map((x) => <rect key={x} x={x - 9} y={78} width={18} height={66} rx={9} fill="url(#vrSt)" />)}<T x={1400} y={212} size={92} color={P}>2027</T>
        {MON.map((m, i) => { const x = 1022 + (i % 3) * 254, y = 262 + Math.floor(i / 3) * 154, on = i > 5 ? e(t(c.second) - 200 + (i - 6) * 90, 160) : 0; return <g key={m}><rect x={x} y={y} width={246} height={146} rx={10} fill={on > 0.5 ? "#f2b658" : "#ebe6da"} /><T x={x + 123} y={y + 94} size={60} color={on > 0.5 ? K : "#6b665b"}>{m}</T></g>; })}</Svg></Fall>
    </Scene>
  );
};

export const S31_CAM = { home: { x: 0, y: 0, z: 0 }, in: { x: 0, y: -4, z: 40 } };
/** the sealed envelope of S15, now the results; the release-date tag tied to it turns over, and its other side is blank */
export const NoDate: React.FC<Win> = (w) => {
  const c = CUES.s31, ms = useMs(), e = useE(), land = t(c.results), f = Math.cos(e(t(c.gives) - 560, 480, true) * Math.PI);
  return (
    <Scene {...w}>
      <Room id="s31" wall={["#d7dee2", "#f1f4f5"]} floor={["#b98a60", "#7a5535"]} y={740} />
      <Fall at={land} ox={720} oy={850} h={900} zz={10}><Svg><Defs0 /><DefsV /><Envelope x={720} y={560} s={1.62} line="volrustomig results" /><path d="M 1120 420 C 1220 330 1330 330 1436 420" fill="none" stroke="#6b665b" strokeWidth={8} strokeLinecap="round" /><circle cx={1116} cy={422} r={13} fill="#6b665b" />
        <g transform={`translate(1436 0) scale(${f} 1)`}><path d="M -70 390 H 70 L 200 500 V 800 Q 200 824 176 824 H -176 Q -200 824 -200 800 V 500 Z" fill="rgba(0,0,0,0.25)" transform="translate(12 14)" /><path d="M -70 390 H 70 L 200 500 V 800 Q 200 824 176 824 H -176 Q -200 824 -200 800 V 500 Z" fill={f > 0 ? "url(#vrAmL)" : "#fffdf6"} stroke="#8d8674" strokeWidth={5} strokeLinejoin="round" /><circle cx={0} cy={440} r={24} fill="#6b665b" /><circle cx={0} cy={440} r={12} fill="#f1f4f5" />{f > 0 ? <g><T x={0} y={640} size={68} color={K}>release</T><T x={0} y={716} size={68} color={K}>date</T></g> : null}</g></Svg></Fall><L z={14}><Burst ms={ms} at={land} x={720} y={826} c="#565d63" /></L>
      <Lbl x={720} y={150} text="AstraZeneca will share them" at={t(c.share)} size={66} color={K} /><Lbl x={1436} y={150} text="no date given" at={t(c.gives) + 60} size={66} color={K} />
    </Scene>
  );
};
