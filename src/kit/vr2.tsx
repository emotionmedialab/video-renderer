// KIT · vr2 — volrustomig LONG chunk 2: S7 drugs already on the shelf · S8 the dose goes up · S9 the hope, on two sliders · S10 four floors light, lung goes dark · S11 the committee · S12 two bars to clear.
import React from "react";
import { useMs } from "./core";
import { lerp, type Win } from "./elora";
import { Fall, Lbl, Scene } from "./cap0";
import { K, L, P, R, T, useE } from "./gz0";
import { Burst, Defs0, Drip, Room, Seated, Svg } from "./im0";
import { Bust } from "./nk4";
import { DefsV, Sac, Stand, Tumor, V } from "./vr0";
import { Night } from "./vr1";
import { CUES, t } from "./vrcues";

export const S7_CAM = { near: { x: 380, y: -40, z: 200 }, home: { x: 0, y: 0, z: 0 } };
/** a pharmacy fridge shelf: the two drug classes already in use */
export const OnTheShelf: React.FC<Win> = (w) => {
  const c = CUES.s7, ms = useMs(), a = w.from + 720, b = t(c.drugs) - 60;
  return (
    <Scene {...w}>
      <Room id="s7" wall={["#f4333f", "#a90f19"]} floor={["#8f0e16", "#4f060b"]} y={980} />
      <L z={-20}><Defs0 /><DefsV /><rect x={180} y={60} width={1560} height={880} rx={26} fill="url(#vrSt)" /><rect x={220} y={96} width={1480} height={700} rx={10} fill="#e4ebef" /><rect x={220} y={96} width={1480} height={26} fill="#ffffff" /><path d="M 220 122 H 1700 L 1560 796 H 360 Z" fill="#ffffff" opacity={0.45} /></L>
      <L z={0}><path d="M 220 730 H 1700 L 1740 796 H 180 Z" fill="#cfd8dd" /><rect x={180} y={796} width={1560} height={104} fill="url(#vrDk)" /><T x={960} y={868} size={60} color={P}>already in use</T></L>
      {([[640, a, "a"], [1280, b, "b"]] as const).map(([x, at, d]) => <React.Fragment key={d}><Fall at={at} ox={x} oy={764} h={900} zz={4}><Svg><V x={x} foot={766} s={1.42} d={d} /></Svg></Fall><L z={8}><Burst ms={ms} at={at} x={x} y={760} c="#565d63" /></L></React.Fragment>)}
    </Scene>
  );
};

export const S8_CAM = { home: { x: 0, y: 0, z: 0 }, in: { x: 40, y: 0, z: 70 } };
/** more CTLA-4 drug goes up on the pole, bag by bag; the side-effects dial over the chair climbs */
export const DoseGoesUp: React.FC<Win> = (w) => {
  const c = CUES.s8, ms = useMs(), e = useE(), bagsAt = [w.from + 100, t(c.higher) + 40, t(c.higher) + 420], q = e(t(c.hard) - 760, 700, true);
  return (
    <Scene {...w}>
      <Room id="s8" wall={["#dbe7ea", "#f3f7f8"]} floor={["#a9b9bf", "#7f9198"]} y={820} />
      <L z={-30}><Defs0 /><DefsV /><g transform="translate(-92 6) scale(0.84)"><rect x={190} y={84} width={560} height={370} rx={22} fill="url(#vrDk)" stroke="#0d0f10" strokeWidth={4} />
        {["#7f8b92", "#9aa3a8", "#c9a35c", "#e79a2b", "#ff5a63"].map((f, i) => { const at = (k: number) => { const r = Math.PI * (1 + k / 5); return `${470 + Math.cos(r) * 196} ${344 + Math.sin(r) * 196}`; }; return <path key={f} d={`M ${at(i + 0.05)} A 196 196 0 0 1 ${at(i + 0.95)}`} fill="none" stroke={f} strokeWidth={38} />; })}
        <g transform={`rotate(${lerp(-62, 58, q)} 470 344)`}><path d="M 458 344 L 467 176 H 473 L 482 344 Z" fill="#fff" /></g><circle cx={470} cy={344} r={24} fill="url(#vrSt)" stroke="#33383d" strokeWidth={4} /><T x={470} y={426} size={52} color={P}>side effects</T></g></L>
      <L z={0}><Seated x={760} foot={884} s={1.02} who={2} /><Stand x={1290} top={120} foot={890} w={270} /><Drip a={[1290, 552]} b={[854, 632]} /></L>
      {bagsAt.map((at, i) => <Fall key={i} at={at} ox={1290} oy={130} h={700} zz={6 + i}><Svg><Sac x={[1290, 1075, 1505][i]} top={146} s={1.02} name="CTLA-4|drug" tone="k" /></Svg></Fall>)}
      <Fall at={t(c.blocking)} ox={1290} oy={760} h={800} zz={16}><Svg><rect x={1016} y={588} width={556} height={190} rx={16} fill="rgba(0,0,0,0.25)" /><rect x={1010} y={576} width={556} height={190} rx={16} fill="url(#vrDk)" stroke="#0d0f10" strokeWidth={4} /><rect x={1262} y={560} width={56} height={34} rx={8} fill="url(#vrSt)" /></Svg></Fall>
      <Lbl x={1288} y={582} text="higher dose" at={t(c.blocking) + 420} size={84} color={P} /><Lbl x={1288} y={664} text="harder on patients" at={t(c.hard) - 60} size={62} color={P} />
    </Scene>
  );
};

/** one slider with a ladder of lamps; v 0..1 */
const Slider: React.FC<{ x: number; v: number; name: string; c: string }> = ({ x, v, name, c }) => { const y = lerp(720, 220, v); return (
  <g><rect x={x - 250} y={150} width={500} height={740} rx={24} fill="url(#vrDk)" stroke="#6c747a" strokeWidth={4} /><rect x={x - 14} y={200} width={28} height={550} rx={14} fill="#050606" />
    {Array.from({ length: 10 }, (_, i) => { const on = v * 10 > 9.5 - i; return <rect key={i} x={x + 116} y={206 + i * 54} width={76} height={36} rx={7} fill={on ? c : "#1b1f22"} stroke="#0d0f10" strokeWidth={3} />; })}
    {Array.from({ length: 11 }, (_, i) => <rect key={i} x={x - 150} y={200 + i * 54} width={i % 5 ? 28 : 52} height={5} fill="#8b949a" />)}
    <rect x={x - 88} y={y - 30} width={180} height={84} rx={14} fill="rgba(0,0,0,0.5)" /><rect x={x - 90} y={y - 42} width={180} height={84} rx={14} fill="url(#vrSt)" stroke="#33383d" strokeWidth={4} /><rect x={x - 90} y={y - 6} width={180} height={12} fill={R} />
    <T x={x} y={842} size={54} color={P}>{name}</T></g>
); };
const DESK = "translate(960 950) scale(0.92) translate(-960 -920)";
export const S9_CAM = { near: { x: 170, y: 0, z: 40 }, home: { x: 0, y: 0, z: 0 } };
export const TheHope: React.FC<Win> = (w) => {
  const c = CUES.s9, e = useE(), push = e(t(c.push) - 80, 900, true), side = e(t(c.side), 700, true);
  return (
    <Scene {...w}>
      <Room id="s9" wall={["#33302c", "#171513"]} floor={["#3a2a1d", "#140d08"]} y={930} />
      <L z={-20}><Defs0 /><DefsV /><g transform={DESK}><rect x={260} y={120} width={1400} height={800} rx={34} fill="url(#vrWood)" /><rect x={290} y={136} width={1340} height={768} rx={24} fill="#1d2023" /></g></L>
      <L z={0}><g transform={DESK}><Slider x={620} v={0.25 + push * 0.68} name="push on CTLA-4" c="#f2b658" /><Slider x={1300} v={0.08 + side * 0.16} name="side effects" c="#ff5a63" /></g></L>
      <Lbl x={960} y={34} text="the hope" at={t(c.hope)} size={100} color={P} />
    </Scene>
  );
};

export const S10_CAM = { home: { x: 0, y: 0, z: 0 }, lung: { x: 130, y: 150, z: 270 } };
export const FloorsLightUp: React.FC<Win> = (w) => {
  const c = CUES.s10, e = useE(), a = t(c.four) - 100, f = e(t(c.fell) - 80, 160);
  return <Scene {...w}><Night dawn lit={[0, 1, 2, 3].map((i) => e(a + i * 280, 140) * (i ? 1 : 1 - f))} /><Lbl x={960} y={62} text="four late-stage trials" at={t(c.trials) + 100} size={66} color={K} out={t(c.lung) - 300} /></Scene>;
};

export const S11_CAM = { home: { x: 0, y: 0, z: 0 }, in: { x: 0, y: 30, z: 120 } };
/** a review room: the committee, from behind, in front of the cells they were asked to look at */
export const Committee: React.FC<Win> = (w) => {
  const c = CUES.s11, e = useE(), up = e(t(c.comm) - 420, 620), sel = e(t(c.lacked) - 60, 800, true);
  return (
    <Scene {...w}>
      <Room id="s11" wall={["#27323a", "#12181c"]} floor={["#1c2328", "#07090a"]} y={900} />
      <L z={-20}><Defs0 /><DefsV /><rect x={270} y={50} width={1380} height={700} rx={18} fill="#0b0d0e" stroke="#4b5157" strokeWidth={8} /><rect x={296} y={76} width={1328} height={648} rx={6} fill="#f7ece8" /><ellipse cx={960} cy={400} rx={620} ry={280} fill="#fff8f5" />
        <clipPath id="s11c"><rect x={296} y={76} width={1328} height={648} rx={6} /></clipPath><g clipPath="url(#s11c)">
          <Tumor x={lerp(630, -260, sel)} y={350} r={165} flags={1} /><T x={lerp(630, -260, sel)} y={654} size={54} color={K}>with PD-L1</T>
          <Tumor x={lerp(1290, 960, sel)} y={350} r={lerp(165, 205, sel)} /><T x={lerp(1290, 960, sel)} y={654} size={60} color={K}>without PD-L1</T></g></L>
      {[340, 640, 960, 1280, 1580].map((x, i) => <Bust key={x} x={x} foot={1156 + (1 - up) * 300} s={1.55} rear tone={i % 2 ? "grey" : "ink"} v={i} />)}
      <L z={-10}><g transform={`translate(0 ${(1 - up) * -500})`}><rect x={560} y={744} width={800} height={82} rx={12} fill="#fffdf6" stroke="#cfc6b2" strokeWidth={4} /><T x={960} y={803} size={52} color={K}>independent committee, August</T></g></L>
    </Scene>
  );
};

/** a high-jump stand; the bar is a printed board, `lift` px raises it off */
export const Jump: React.FC<{ x: number; w?: number; bar: string; mat: string; lift?: number; y?: number }> = ({ x, w = 520, bar, mat, lift = 0, y = 400 }) => (
  <g><ellipse cx={x} cy={914} rx={w * 0.62} ry={20} fill="rgba(0,0,0,0.35)" />{[-1, 1].map((s) => <g key={s}><rect x={x + (s * w) / 2 - 11} y={y - 90} width={22} height={990 - y} rx={6} fill="url(#vrSt)" stroke="#33383d" strokeWidth={3} /><rect x={x + (s * w) / 2 - 24} y={y + 34} width={48} height={18} rx={5} fill="#17191b" /></g>)}
    <path d={`M ${x - w / 2 + 34} 800 H ${x + w / 2 - 34} l 26 20 V 906 H ${x - w / 2 + 8} V 820 Z`} fill="url(#vrDk)" stroke="#0d0f10" strokeWidth={4} /><path d={`M ${x - w / 2 + 34} 800 H ${x + w / 2 - 34} l 26 20 H ${x - w / 2 + 8} Z`} fill="#565e65" /><T x={x} y={880} size={48} color={P}>{mat}</T>
    <g transform={`translate(0 ${-lift})`}><rect x={x - w / 2 - 36} y={y - 38} width={w + 72} height={72} rx={12} fill="#fffdf6" stroke="#8d8674" strokeWidth={4} /><T x={x} y={y + 16} size={50} color={K}>{bar}</T></g></g>
);
export const S12_CAM = { vial: { x: 600, y: -60, z: 170 }, home: { x: 0, y: 0, z: 0 } };
/** the committee's projection: the expected path passes under both bars */
export const TwoBars: React.FC<Win> = (w) => {
  const c = CUES.s12, e = useE(), a = e(t(c.hold) - 1100, 1000, true), b = e(t(c.ext) - 1300, 900, true), id = "s12";
  const path = (q: number, d: string, n: string) => <g><mask id={n}><path d={d} fill="none" stroke="#fff" strokeWidth={30} pathLength={1} strokeDasharray={`${q} 2`} /></mask><path d={d} mask={`url(#${n})`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" strokeDasharray="4 30" /></g>;
  return (
    <Scene {...w}>
      <Room id={id} wall={["#ff4650", "#c01520"]} floor={["#9a1019", "#5a070d"]} y={860} />
      <L z={-10}><Defs0 /><DefsV /><Jump x={880} bar="Keytruda + chemo" mat="hold off cancer" /><Jump x={1520} bar="Keytruda + chemo" mat="extend life" /></L>
      <L z={6}>{path(a, "M 360 500 Q 700 420 1010 750", "s12a")}{path(b, "M 360 500 Q 1000 330 1650 750", "s12b")}</L>
      <L z={12}><V x={280} foot={912} s={1.04} /><rect x={160} y={852} width={240} height={62} rx={10} fill="#17191b" /><T x={280} y={898} size={46} color={P}>+ chemo</T></L>
      <Lbl x={960} y={70} text="unlikely to beat it on either" at={t(c.unl) + 60} size={116} color={P} />
    </Scene>
  );
};
