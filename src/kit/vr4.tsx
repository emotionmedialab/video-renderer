// KIT · vr4 — volrustomig LONG chunk 4: S17 footage, back to 2022 · S18 nine scans and ten scans · S19 twenty chairs · S20 half the dose, 895 people.
import React from "react";
import { useMs } from "./core";
import { type Win } from "./elora";
import { FootageScrim } from "./blocks";
import { Fall, Lbl, Scene } from "./cap0";
import { K, L, P, T, useE } from "./gz0";
import { Defs0, Room, Seated, Svg } from "./im0";
import { DefsV, Lungs, Sac, Tumor, V } from "./vr0";
import { CUES, t } from "./vrcues";

export const S17_CAM = { home: { x: 0, y: 0, z: 0 }, in: { x: 0, y: 0, z: 70 } };
export const BackTo2022: React.FC<Win> = (w) => {
  const c = CUES.s17;
  return (
    <Scene {...w}>
      <FootageScrim from={w.from - 300} to={w.to + 300} src="broll/chest-xray.mp4" max={1} scrim={[0.48, 0.72]} />
      <Lbl x={960} y={640} text="2022" at={t(c.y22)} size={210} color={P} out={t(c.small) - 500} /><Lbl x={960} y={680} text="one small lung cancer study" at={t(c.small)} size={120} color={P} /><Lbl x={960} y={790} text="reported by OncLive" at={t(c.small) + 900} size={80} color={P} />
    </Scene>
  );
};

/** a lit film viewer: one scan per patient, every scan the same size; a tumour that answers the drug shrinks */
const CW = 186, CH = 190;
const Viewer: React.FC<{ x: number; cols: number; n: number; hit: number[]; at: number }> = ({ x, cols, n, hit, at }) => { const e = useE(), wd = cols * CW + 40; return (
  <g><rect x={x} y={232} width={wd} height={688} rx={18} fill="url(#vrDk)" stroke="#6c747a" strokeWidth={5} />
    {Array.from({ length: n }, (_, i) => { const row = Math.floor(i / cols), inRow = Math.min(cols, n - row * cols), sx = x + 20 + ((cols - inRow) * CW) / 2 + (i % cols) * CW, sy = 252 + row * CH, k = 0.72, h = hit.indexOf(i), q = h < 0 ? 0 : e(at + h * 110, 520, true), cx = sx + CW / 2, cy = sy + CH / 2; return (
      <g key={i}><rect x={sx + 6} y={sy + 6} width={CW - 12} height={CH - 12} rx={8} fill={q > 0.5 ? "#f3fbff" : "#8fb0c4"} /><Lungs x={cx} y={cy + 10 * k} s={0.66 * k} ghost /><Tumor x={cx - 46 * k} y={cy + 24 * k} r={(46 - q * 34) * k} /></g>); })}
    <T x={x + wd / 2} y={886} size={52} color={P}>PD-L1-negative</T></g>
); };
export const S18_CAM = { left: { x: 550, y: 8, z: 60 }, home: { x: 0, y: 0, z: 0 } };
export const NineAndTen: React.FC<Win> = (w) => {
  const c = CUES.s18, e = useE(), bag = e(t(c.every), 700);
  return (
    <Scene {...w}>
      <Room id="s18" wall={["#d9e2e7", "#f2f6f8"]} floor={["#a9b6bd", "#808e96"]} y={930} />
      <L z={0}><Defs0 /><DefsV /><Viewer x={110} cols={3} n={9} hit={[0, 2, 4, 6, 7]} at={t(c.five) - 260} /></L>
      <Fall at={t(c.three) - 460} ox={1432} oy={920} h={1100}><Svg><Viewer x={1040} cols={4} n={10} hit={[1, 6, 8]} at={t(c.three) - 260} /></Svg></Fall>
      <L z={14}>{bag > 0 ? <g transform={`translate(0 ${(1 - bag) * -900})`}><path d="M 874 -200 V 400" stroke="#8b949a" strokeWidth={8} /><Sac x={874} top={410} s={1.25} name="chemo" /></g> : null}</L>
      <Lbl x={409} y={62} text="5 of 9 responded" at={t(c.five)} size={92} color={K} /><Lbl x={409} y={148} text="volrustomig" at={t(c.vol)} size={76} color={K} />
      <Lbl x={1432} y={62} text="3 of 10 responded" at={t(c.three)} size={92} color={K} /><Lbl x={1432} y={148} text="Keytruda" at={t(c.three) + 1130} size={76} color={K} />
      <Lbl x={874} y={840} text="for everyone" at={t(c.every) + 760} size={46} color={K} />
    </Scene>
  );
};

const OUT = [0, 1, 3, 4, 5, 7, 8, 10, 12, 13, 14, 16, 17, 19];
export const S19_CAM = { home: { x: 0, y: 0, z: 0 }, in: { x: 0, y: 10, z: 40 } };
/** twenty drip chairs on the high dose; fourteen empty one after another */
export const TwentyChairs: React.FC<Win> = (w) => {
  const c = CUES.s19, ms = useMs(), a = t(c.n14) - 60, cap = (i: number) => a + OUT.indexOf(i) * 125;
  return (
    <Scene {...w}>
      <Room id="s19" wall={["#e52a36", "#b5111b"]} floor={["#9a1019", "#5a070d"]} y={330} />
      <L z={0}><Defs0 /><DefsV />{Array.from({ length: 20 }, (_, i) => { const row = Math.floor(i / 5), x = 270 + (i % 5) * 345, foot = 408 + row * 172, gone = OUT.includes(i) && ms > cap(i), q = OUT.includes(i) ? Math.min(1, Math.max(0, (ms - cap(i)) / 260)) : 0; return <g key={i}><Seated x={x} foot={foot} s={0.33} who={i + row} empty={gone} />{gone && q < 1 ? <g opacity={1 - q} transform={`translate(${q * 120} ${-q * 40})`}><circle cx={x - 34} cy={foot - 150} r={15} fill="#eccab4" /><rect x={x - 52} y={foot - 134} width={36} height={70} rx={14} fill="#5f7f9c" /></g> : null}</g>; })}</L>
      <Lbl x={960} y={34} text="14 of 20 stopped treatment" at={t(c.n20) + 100} size={100} color={P} /><Lbl x={960} y={132} text="on the 1,500 mg dose" at={t(c.high) + 60} size={70} color={P} />
    </Scene>
  );
};

/** seats of a lecture hall, seen from the stage: exactly 895 people */
const HALL = (() => { const s: [number, number, number][] = []; for (let r = 0; r < 16; r++) { const rad = 560 + r * 58, n = r < 15 ? Math.round(30 + r * 3.6) : 895 - s.length, k = 0.74 - r * 0.012; for (let i = 0; i < n; i++) { const a = Math.PI * (1.08 + (0.84 * i) / (n - 1)); s.push([960 + Math.cos(a) * rad * 0.66, 1010 + Math.sin(a) * rad * 0.58, k]); } } return s.slice(0, 895).reverse(); })();
export const S20_CAM = { vial: { x: 0, y: -210, z: 520 }, home: { x: 0, y: 0, z: 0 } };
export const HalfTheDose: React.FC<Win> = (w) => {
  const c = CUES.s20, e = useE(), drop = e(t(c.half) - 220, 700, true), fill = e(t(c.n895) - 1300, 800, true);
  return (
    <Scene {...w}>
      <Room id="s20" wall={["#20272c", "#0f1315"]} floor={["#171c1f", "#070808"]} y={1010} />
      <L z={-20}><Defs0 /><DefsV />{HALL.map(([x, y, k], i) => <g key={i} transform={`translate(${x} ${y}) scale(${k})`} opacity={i / HALL.length <= fill ? 1 : 0.16}><path d="M -13 18 V 6 Q -13 -4 0 -4 Q 13 -4 13 6 V 18 Z" fill={["#5f7f9c", "#8b9a7c", "#93789b", "#b98a57"][(i * 7) % 4]} /><circle cy={-13} r={9} fill={["#d9ab90", "#a8704f", "#eccab4", "#7f5640"][(i * 5) % 4]} /></g>)}</L>
      <L z={10}><path d="M 700 860 H 1220 L 1260 940 H 660 Z" fill="url(#vrWood)" stroke="#4d3220" strokeWidth={4} /><V x={960} foot={874} s={0.82} fill={1 - drop * 0.5} name={false} /><rect x={862} y={700} width={196} height={86} rx={6} fill="#fff" stroke="#c4cacf" strokeWidth={3} /><T x={960} y={756} size={38} color={K}>{drop < 0.5 ? "1,500 mg" : "750 mg"}</T></L>
      <Lbl x={960} y={34} text="895 people, both arms" at={t(c.n895) - 460} size={96} color={P} />
    </Scene>
  );
};
