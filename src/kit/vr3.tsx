// KIT · vr3 — volrustomig LONG chunk 3: S13 a trial with no rival drug · S14 two rooms · S15 the sealed check · S16 the last floors.
import React from "react";
import { useMs } from "./core";
import { lerp, type Win } from "./elora";
import { Fall, Lbl, Scene } from "./cap0";
import { K, L, P, T, useE } from "./gz0";
import { Burst, Defs0, Drip, Person, Room, Seated, Svg } from "./im0";
import { DefsV, Envelope, Stand, V } from "./vr0";
import { Night } from "./vr1";
import { Jump } from "./vr2";
import { CUES, t } from "./vrcues";

export const S13_CAM = { in: { x: 0, y: -20, z: 80 }, home: { x: 0, y: 0, z: 0 } };
/** the same kind of stand as S12, but the bar with a rival's name lifts away */
export const NoRival: React.FC<Win> = (w) => {
  const c = CUES.s13, e = useE(), up = e(t(c.no) - 900, 800, true);
  return (
    <Scene {...w}>
      <Room id="s13" wall={["#cfe3ee", "#eef6fa"]} floor={["#9dbb8b", "#6d8f5e"]} y={820} />
      <L z={-10}><Defs0 /><DefsV /><Jump x={1130} w={860} bar="a rival drug?" mat="head and neck cancer" lift={up * 700} y={330} /></L>
      <L z={8}><V x={330} foot={912} s={1.2} /></L>
      <Lbl x={1130} y={420} text="no rival drug to beat" at={t(c.no) + 60} size={92} color={K} />
    </Scene>
  );
};

export const S14_CAM = { left: { x: 260, y: 20, z: 110 }, home: { x: 0, y: 0, z: 0 } };
/** two rooms, cut open. Left: the drip. Right: a doctor who watches, nothing given */
export const TwoRooms: React.FC<Win> = (w) => {
  const c = CUES.s14, e = useE(), a = e(t(c.got) - 120, 160), b = e(t(c.obs) - 420, 160);
  const room = (x: number, on: number, name: string, kids: React.ReactNode) => (
    <g><rect x={x} y={210} width={780} height={690} fill="url(#vrWall)" /><path d={`M ${x + 310} 210 L ${x + 60} 850 H ${x + 720} L ${x + 470} 210 Z`} fill="#fff6d8" opacity={0.5 * on} /><rect x={x} y={850} width={780} height={50} fill="#a89c86" /><rect x={x + 300} y={210} width={180} height={14} rx={6} fill={on > 0.5 ? "#fffbe6" : "#4a5157"} />{kids}<rect x={x} y={210} width={780} height={690} fill="#0c0f12" opacity={0.5 * (1 - on)} />
      <g opacity={on}><rect x={x + 170} y={246} width={440} height={84} rx={12} fill="#17191b" /><T x={x + 390} y={306} size={56} color={P}>{name}</T></g></g>);
  return (
    <Scene {...w}>
      <Room id="s14" wall={["#ef303c", "#a90f19"]} floor={["#8f0e16", "#4f060b"]} y={940} />
      <L z={0}><Defs0 /><DefsV /><rect x={126} y={176} width={1668} height={758} rx={14} fill="#565e64" /><rect x={126} y={176} width={1668} height={16} rx={8} fill="#a7b0b6" />
        {room(160, a, "volrustomig", <g><Stand x={730} top={350} foot={852} w={70} /><V x={730} foot={560} s={0.44} shadow={false} name={false} /><Drip a={[730, 560]} b={[492, 678]} /><Seated x={430} foot={852} s={0.74} who={1} /></g>)}
        {room(980, b, "observation", <g><Seated x={1240} foot={852} s={0.74} who={3} /><g transform="translate(1590 736) scale(0.74)"><Person x={0} foot={0} s={1} coat who={2} /><rect x={-66} y={-150} width={132} height={150} rx={8} fill="#8d6544" /><rect x={-54} y={-132} width={108} height={122} fill="#fff" />{[0, 1, 2].map((i) => <rect key={i} x={-42} y={-112 + i * 28} width={84} height={8} fill="#aeb8bf" />)}</g><rect x={1452} y={700} width={276} height={154} fill="url(#vrWood)" stroke="#4d3220" strokeWidth={4} /><rect x={1440} y={690} width={300} height={22} rx={6} fill="#d3a77c" stroke="#4d3220" strokeWidth={3} /></g>)}</L>
      <Lbl x={960} y={70} text="after chemoradiation" at={t(c.chemo) + 100} size={100} color={P} />
    </Scene>
  );
};

export const S15_CAM = { home: { x: 0, y: 0, z: 0 }, env: { x: 330, y: -90, z: 480 } };
/** the boardroom desk: files from the programme, then the sealed check; the program switch goes to off */
export const SealedCheck: React.FC<Win> = (w) => {
  const c = CUES.s15, ms = useMs(), e = useE(), land = t(c.check) - 80, off = e(t(c.helped) + 160, 420, true), ang = lerp(-52, 52, off);
  return (
    <Scene {...w}>
      <Room id="s15" wall={["#3b3029", "#1a1411"]} floor={["#241a13", "#0b0705"]} y={860} />
      <L z={-10}><Defs0 /><DefsV /><g opacity={1 - e(t(c.hasnt) - 500, 500)}><rect x={1180} y={120} width={520} height={640} rx={26} fill="url(#vrSt)" stroke="#4b5157" strokeWidth={5} /><rect x={1210} y={150} width={460} height={110} rx={12} fill="#17191b" /><T x={1440} y={222} size={42} color={P}>volrustomig program</T>
        <rect x={1290} y={290} width={300} height={440} rx={20} fill="url(#vrDk)" /><T x={1345} y={420} size={54} color={off < 0.5 ? "#7fdccf" : "#565e65"}>on</T><T x={1345} y={650} size={54} color={off > 0.5 ? "#ff5a63" : "#565e65"}>off</T>
        <g transform={`translate(1440 510) scale(1 ${Math.sin((ang * Math.PI) / 180) / 0.788})`}><path d="M -34 0 L -26 122 H 26 L 34 0 Z" fill="url(#vrSt)" stroke="#33383d" strokeWidth={4} /><circle cx={0} cy={126} r={44} fill="url(#imRd)" stroke="#6d0a11" strokeWidth={4} /></g><rect x={1384} y={478} width={112} height={64} rx={14} fill="#8b949a" stroke="#33383d" strokeWidth={4} /></g></L>
      <L z={0}><path d="M -300 800 H 2220 L 2320 1180 H -400 Z" fill="url(#vrWood)" /><rect x={-300} y={796} width={2600} height={10} fill="#d3a77c" />
        {["#4d6f8c", "#6d7f5b", "#8a5a5a"].map((f, i) => <g key={f}><rect x={330 + i * 14} y={756 - i * 34} width={620} height={36} rx={6} fill={f} stroke="rgba(0,0,0,0.35)" strokeWidth={3} /><rect x={350 + i * 14} y={762 - i * 34} width={590} height={6} fill="#fff" opacity={0.6} /></g>)}</L>
      <Fall at={land} ox={640} oy={690} h={900} zz={14}><Svg><Envelope x={654} y={484} s={1.18} /></Svg></Fall><L z={18}><Burst ms={ms} at={land} x={654} y={680} c="#fffdf6" /></L>
      <L z={20}><g transform={`translate(0 ${(1 - e(t(c.hasnt) - 160, 420)) * 420})`}><rect x={350} y={826} width={608} height={96} rx={12} fill="#17191b" stroke="#5b4027" strokeWidth={4} /><T x={654} y={892} size={56} color={P}>result not published</T></g></L>
    </Scene>
  );
};

export const S16_CAM = { low: { x: 130, y: -190, z: 270 }, home: { x: 0, y: 0, z: 0 } };
export const LastFloors: React.FC<Win> = (w) => {
  const c = CUES.s16, e = useE();
  return <Scene {...w}><Night dawn lit={[0, 0, 1 - e(t(c.cerv) + 120, 160), 1 - e(t(c.meso) + 60, 160)]} /><Lbl x={960} y={62} text="the last two are ending too" at={t(c.meso) + 760} size={66} color={K} /></Scene>;
};
