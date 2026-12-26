// KIT · gz2 — Zenddmya LONG chunk 2: S6 inside the bone, it keeps coming back · S7 two keys, one owner · S8 inside the label's eyepiece · S9 past the two-year post.
import React from "react";
import { clamp01, useMs } from "./core";
import { lerp, type Win } from "./elora";
import { useSpringX } from "./v2style";
import { Fall, Lbl, Scene } from "./cap0";
import { EyeView, Field, Fig, Grad, K, L, Microscope, Myeloma, P, R, swing, T, Tag, useE, VIEW } from "./gz0";
import { Bench, Plate } from "./gz1";
import { CUES, t } from "./gzcues";

// ── S6 (paper) — a bone cut open: the myeloma shrinks, comes back, then stops shrinking; the three drug types already used ──
const MY: [number, number, number, number][] = [[560, 400, 40, 10], [660, 470, 46, 70], [760, 390, 42, -30], [850, 480, 48, 20], [950, 400, 44, 110], [1050, 474, 46, -15], [1150, 396, 42, 40], [1250, 470, 46, 85], [1350, 404, 40, 0], [610, 520, 34, 30], [1110, 530, 32, 130], [1300, 540, 32, 15]];
export const S6_CAM = { bone: { x: 0, y: 70, z: 230 }, home: { x: 0, y: 0, z: 0 } };
/** a used vial lying on the shelf, its drug type printed on the label */
const UsedVial: React.FC<{ x: number; foot: number; lines: [string, string] }> = ({ x, foot, lines }) => (
  <g transform={`translate(${x} ${foot})`}>
    <ellipse cy={3} rx={170} ry={12} fill="rgba(0,0,0,0.28)" /><rect x={-150} y={-122} width={250} height={122} rx={20} fill="url(#s6v)" stroke="#8b9297" strokeWidth={3} /><path d="M 100 -96 H 126 V -26 H 100 Z" fill="#dfe4e7" stroke="#8b9297" strokeWidth={3} /><rect x={126} y={-102} width={36} height={82} rx={8} fill="#5d6369" />
    <rect x={-132} y={-104} width={214} height={86} rx={6} fill="#ffffff" stroke="#c6cbcf" strokeWidth={2} /><T x={-25} y={-68} size={30} color={K}>{lines[0]}</T><T x={-25} y={-34} size={30} color={K}>{lines[1]}</T>
  </g>
);
export const InTheBone: React.FC<Win> = (w) => {
  const c = CUES.s6, ms = useMs(), e = useE(), sp = useSpringX();
  const cut = e(w.from + 420, 600, true), g1 = e(t(c.adults) + 380, 620, true), g2 = sp(t(c.back) - 120, 9, 120), tryK = clamp01((ms - (t(c.stopped) - 100)) / 700);
  const size = 1 - 0.86 * g1 + 0.86 * g2 * (g1 >= 1 ? 1 : 0) - 0.22 * Math.sin(tryK * Math.PI);
  return (
    <Scene {...w}>
      <L z={-40}>
        <defs><Grad id="s6b" c={["#fffaf0", "#efe2c8", "#cdb78f"]} v /><Grad id="s6m" c={["#c9525e", "#a72d3b", "#7d1b28"]} v /><Grad id="s6v" c={["#d5dade", "#ffffff", "#b9c0c5"]} />
          <clipPath id="s6c"><path d="M 470 330 Q 960 296 1450 330 Q 1490 335 1490 380 V 540 Q 1490 588 1450 592 Q 960 622 470 592 Q 430 588 430 540 V 380 Q 430 335 470 330 Z" /></clipPath></defs>
        <path d="M 150 330 Q 90 250 170 214 Q 262 180 310 272 Q 960 226 1610 272 Q 1658 180 1750 214 Q 1830 250 1770 330 Q 1740 400 1758 460 Q 1770 520 1770 592 Q 1830 670 1750 706 Q 1658 740 1610 648 Q 960 692 310 648 Q 262 740 170 706 Q 90 670 150 592 Q 150 520 162 460 Q 176 400 150 330 Z" transform="translate(12 18)" fill="rgba(0,0,0,0.18)" />
        <path d="M 150 330 Q 90 250 170 214 Q 262 180 310 272 Q 960 226 1610 272 Q 1658 180 1750 214 Q 1830 250 1770 330 Q 1740 400 1758 460 Q 1770 520 1770 592 Q 1830 670 1750 706 Q 1658 740 1610 648 Q 960 692 310 648 Q 262 740 170 706 Q 90 670 150 592 Q 150 520 162 460 Q 176 400 150 330 Z" fill="url(#s6b)" stroke="#a89368" strokeWidth={4} />
        {/* the cutaway opens from the middle: marrow, spongy struts */}
        <g clipPath="url(#s6c)"><g transform={`translate(960 0) scale(${cut} 1) translate(-960 0)`}><rect x={420} y={280} width={1080} height={350} fill="url(#s6m)" />
          {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${450 + i * 84} 300 q ${i % 2 ? 40 : -34} 90 ${i % 3 ? 14 : -20} 160 t ${i % 2 ? -30 : 34} 170`} fill="none" stroke="#e9c9a4" strokeWidth={9} opacity={0.32} />)}
          <path d="M 430 340 Q 960 306 1490 340" fill="none" stroke="rgba(0,0,0,0.35)" strokeWidth={22} /></g></g>
      </L>
      <L z={20}>{cut > 0.6 ? MY.map(([x, y, r, rot], i) => <Myeloma key={i} x={x} y={y + 4} r={Math.max(1, r * size * e(w.from + 760 + i * 25, 260))} rot={rot} />) : null}</L>
      <Lbl x={960} y={96} text="myeloma that came back" at={t(c.back) + 520} size={66} color={K} out={t(c.three) - 260} />
      <Lbl x={960} y={96} text="after three or more earlier lines of treatment" at={t(c.three) + 300} size={66} color={K} />
      {([[c.types, ["proteasome", "inhibitor"], 440], [c.specific, ["immune", "modulator"], 960], [c.drug, ["anti-CD38", "antibody"], 1480]] as const).map(([cu, ls, x], i) => (
        <Fall key={i} at={t(cu) + i * 60} ox={x} oy={900} h={600} zz={60}><svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}><UsedVial x={x} foot={890} lines={ls as unknown as [string, string]} /></svg></Fall>
      ))}
    </Scene>
  );
};

// ── S7 (red) — a cold-storage tank with two locks; the partner's key crosses onto Gilead's ring ─────────────────────────
const Key: React.FC<{ x: number; y: number; rot?: number; name: string; dark?: boolean; hole: number }> = ({ x, y, rot = 0, name, dark, hole }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M 0 60 V 270 M 0 210 H 48 M 0 254 H 60" stroke="rgba(0,0,0,0.3)" strokeWidth={30} strokeLinecap="round" transform="translate(6 10)" />
    <path d="M 0 60 V 270 M 0 210 H 48 M 0 254 H 60" stroke={dark ? "#26292c" : "#eceff1"} strokeWidth={28} strokeLinecap="round" />
    <rect x={-128} y={-62} width={256} height={128} rx={62} fill={dark ? "url(#s7k)" : "url(#s7w)"} stroke={dark ? "#0f1011" : "#a9afb4"} strokeWidth={4} /><circle cx={hole} cy={-8} r={13} fill={dark ? "#F4212D" : "#8b9197"} />
    <T x={-hole * 0.16} y={18} size={46} color={dark ? P : K}>{name}</T>
  </g>
);
export const S7_CAM = { home: { x: 0, y: 0, z: 0 }, ring: { x: 330, y: 10, z: 130 } };
export const TwoKeys: React.FC<Win> = (w) => {
  const c = CUES.s7, ms = useMs(), e = useE();
  const f0 = t(c.buying) - 100, k = e(f0, 1150, true), turn = e(t(c.control) - 200, 380, true), tg = t(c.b78) - 380;
  const land = f0 + 1150, x = lerp(1604, 568, k), y = lerp(296, 346, k) - Math.sin(k * Math.PI) * 170;
  return (
    <Scene {...w}>
      <L z={-140}><defs><Grad id="s7bg" c={["#ff3a45", "#b5111b"]} v /><Grad id="s7f" c={["#8f0e16", "#5f070d"]} v /></defs><rect x={-400} y={-300} width={2720} height={1700} fill="url(#s7bg)" /><polygon points="-400,860 2320,860 2600,1300 -700,1300" fill="url(#s7f)" /></L>
      <L z={0}>
        <defs><Grad id="s7t" c={["#7f868c", "#f6f8f9", "#cfd4d8", "#6f757b"]} /><Grad id="s7k" c={["#5a6067", "#2b2e31", "#131415"]} /><Grad id="s7w" c={["#ffffff", "#f1f3f4", "#c2c7cb"]} /></defs>
        <ellipse cx={1060} cy={892} rx={330} ry={24} fill="rgba(0,0,0,0.4)" />
        <path d="M 790 330 V 820 Q 790 890 860 890 H 1260 Q 1330 890 1330 820 V 330 Z" fill="url(#s7t)" stroke="#5f656a" strokeWidth={4} />
        {[420, 800].map((yy) => <rect key={yy} x={786} y={yy} width={548} height={18} fill="#8b9197" opacity={0.7} />)}
        <path d="M 760 330 Q 760 236 860 230 H 1260 Q 1360 236 1360 330 Z" fill="url(#s7t)" stroke="#5f656a" strokeWidth={4} /><rect x={960} y={176} width={200} height={60} rx={18} fill="#2b2e31" />
        {/* the window onto the stored bag */}
        <rect x={905} y={470} width={310} height={290} rx={26} fill="#17181a" stroke="#5f656a" strokeWidth={8} /><g opacity={0.95}><rect x={950} y={505} width={220} height={220} rx={16} fill="#f3b5bb" /><rect x={950} y={505} width={220} height={44} rx={14} fill={R} /><rect x={966} y={580} width={188} height={86} rx={6} fill="#fff" /><T x={1060} y={636} size={37} color={K}>Zenddmya</T></g>
        <path d="M 920 490 L 1010 490 L 920 640 Z" fill="#fff" opacity={0.22} />
        {/* the two keyholes on the lid */}
        {[850, 1270].map((xx) => <g key={xx}><circle cx={xx} cy={286} r={30} fill="#3b3f44" stroke="#c3c8cc" strokeWidth={5} /><path d={`M ${xx} 276 v 22`} stroke="#0c0d0e" strokeWidth={12} strokeLinecap="round" /></g>)}
      </L>
      <L z={70}>
        {/* Gilead's ring on its hook */}
        <path d="M 400 -100 V 178" stroke="#e9ecee" strokeWidth={12} /><circle cx={400} cy={270} r={92} fill="none" stroke="#e9ecee" strokeWidth={13} />{k < 1 ? <g opacity={1 - k}><path d="M 1500 -100 V 226" stroke="#e9ecee" strokeWidth={12} /><circle cx={1500} cy={250} r={44} fill="none" stroke="#e9ecee" strokeWidth={13} /></g> : null}
        <Key x={232} y={346} rot={-6 + swing(ms, land, 5, 700)} name="Gilead" dark hole={102} />
        <g transform={`rotate(${ms >= land ? swing(ms, land, -7, 700) : 0} 400 270)`}><Key x={x} y={y} rot={lerp(8 + turn * 8, 6, k)} name="Arcellx" hole={-102} /></g>
        {ms >= tg ? <path d="M 1560 -300 V 302" stroke="#d7dbde" strokeWidth={5} /> : null}{ms >= tg ? <Tag x={1560} y={300} w={420} lines={["$7.8 billion", "deal for Arcellx"]} rot={swing(ms, tg, 30, 800)} size={54} drop={60} /> : null}
      </L>
      <Lbl x={400} y={720} text="full control" at={land + 120} size={76} color={P} zz={70} />
    </Scene>
  );
};

// ── S8 (ink) — the two scores again, then through the label's eyepiece: 113 patients, 107 responded, 69 complete ────────
const F8 = { x: 660, y: 490, r: 380 };
export const S8_CAM = { home: { x: 0, y: 0, z: 0 }, claim: { x: -60, y: 10, z: 110 } };
/** the sweep that lights figures up to `n` */
const upTo = (n: number, k: number, from = 0) => Math.round(from + (n - from) * k);
export const LabelView: React.FC<Win> = (w) => {
  const c = CUES.s8, ms = useMs(), e = useE(), sp = useSpringX();
  const d = e(t(c.label) - 150, 750, true), away = 1 - d;
  const ink = upTo(107, e(t(c.n95) - 100, 1100, true)), red = upTo(69, e(t(c.n61) - 100, 1100, true));
  return (
    <Scene {...w}>
      {d < 1 ? <><Bench id="s8b" /><L z={-40 + 500 * d} style={{ opacity: away }}><Microscope id="s8m" /></L>
        <L z={30} style={{ opacity: away }}><EyeView side="l" p={sp(t(c.scores) - 460, 10, 170)} id="s8l"><T x={0} y={52} size={148} color={K}>76%</T></EyeView><Plate x={VIEW.l.x} y={606} w={420} text="Gilead's update" p={sp(t(c.scores) - 380, 11, 180)} /><Plate x={VIEW.r.x} y={606} w={420} text="the FDA label" p={sp(t(c.scores) - 120, 11, 180)} /></L></> : null}
      <L z={40}>
        {d <= 0 ? <EyeView side="r" p={sp(t(c.scores) - 200, 10, 170)} id="s8r"><T x={0} y={52} size={148} color={K}>61%</T></EyeView>
          : <Field cx={lerp(VIEW.r.x, F8.x, d)} cy={lerp(VIEW.r.y, F8.y, d)} r={lerp(VIEW.rad, F8.r, d)} n={113} ink={ink} red={red} show={e(t(c.label) + 200, 900, true)} id="s8f" />}
      </L>
      <Lbl x={1450} y={150} text="the FDA label · 113 patients" at={t(c.n113)} size={50} color={P} />
      <Lbl x={1450} y={280} text="95% responded" at={t(c.n95) + 200} size={104} color={P} out={t(c.n61) - 280} />
      <Lbl x={1450} y={280} text="61%" at={t(c.n61)} size={250} color={R} />
      <Lbl x={1450} y={530} text="complete response" at={t(c.complete)} size={82} color={P} />
      <Lbl x={1450} y={640} text="standard tests can no longer" at={t(c.tests)} size={52} color={P} />
      <Lbl x={1450} y={704} text="find signs of the myeloma" at={t(c.signs)} size={52} color={P} />
    </Scene>
  );
};

// ── S9 (paper) — responses walk a road; about half get past the two-year post (the label's estimate) ─────────────────────
const POST = 1130;
export const S9_CAM = { home: { x: 0, y: 0, z: 0 }, post: { x: -70, y: 22, z: 70 } };
export const TwoYearPost: React.FC<Win> = (w) => {
  const c = CUES.s9, e = useE(), ms = useMs();
  const go = e(t(c.half) - 200, 1700, true);
  const N = 16;
  return (
    <Scene {...w}>
      <L z={-100}><defs><Grad id="s9s" c={["#eaf1f6", "#ffffff"]} v /><Grad id="s9r" c={["#7e848a", "#55595e"]} v /><Grad id="s9g" c={["#dfe5da", "#b8c4ae"]} v /></defs>
        <rect x={-300} y={-200} width={2520} height={860} fill="url(#s9s)" /><path d="M -300 660 Q 200 560 700 640 T 1500 610 T 2300 660 V 1300 H -300 Z" fill="url(#s9g)" /><polygon points="-300,740 2220,740 2320,960 -400,960" fill="url(#s9r)" />
        {Array.from({ length: 12 }, (_, i) => <polygon key={i} points={`${-160 + i * 200},846 ${-50 + i * 200},846 ${-54 + i * 200},858 ${-168 + i * 200},858`} fill="#fff" opacity={0.85} />)}</L>
      {/* the milestone post */}
      <L z={-10}><rect x={POST - 9} y={330} width={18} height={420} fill="#5d6369" /><rect x={POST - 170} y={270} width={340} height={124} rx={18} fill={R} /><T x={POST} y={354} size={66} color={P}>2+ years</T><ellipse cx={POST} cy={752} rx={40} ry={8} fill="rgba(0,0,0,0.3)" /></L>
      <L z={30}>{Array.from({ length: N }, (_, i) => {
        const past = i % 2 === 0, j = Math.floor(i / 2), end = past ? POST + 100 + j * 82 : 300 + j * 88, x0 = 60 + i * 26, y = 742 + (i % 4) * 24;
        const x = lerp(x0 - 500 * (1 - e(w.from + 60, 600)), end, go), step = go > 0 && go < 1 ? Math.abs(Math.sin(go * 26 + i)) * 9 : 0;
        return <g key={i}><ellipse cx={x} cy={y + 75} rx={36} ry={7} fill="rgba(0,0,0,0.3)" /><Fig x={x} y={y - step} h={150} fill={past ? (ms > t(c.two) - 100 ? K : "#2f3337") : go >= 1 ? "#c9ced2" : "#2f3337"} /></g>;
      })}</L>
      <Lbl x={960} y={104} text="the label's estimate: about half of responses last" at={t(c.half)} size={58} color={K} />
    </Scene>
  );
};
