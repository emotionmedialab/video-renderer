// KIT · ml1 — S1 a lens over a real crowd shows LDL in an artery · S2 the 86 million figure lands · S3 pair vs one · S4 the organizer fills
import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { BrollVideo, clamp01, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { lerp, type Win } from "./elora";
import { line } from "./inovio";
import { Scatter, useSpringX } from "./v2style";
import { EASE_IO } from "./plusone";
import { abs, Capsule, Deep, Fall, full, K, Lbl, Ldl, Organizer, orgX, P, R, Scene, SoftShadow, Svg, Tablet } from "./ml0";
import { C } from "./mlcues";

// ── S1 + S2 (ink, footage) ──
const L = { x: 540, y: 960, r: 330 };
const PARTS: [number, number, number, number][] = [ // x, y, r, order: LDL gathers along the artery's lower wall
  [300, 1060, 46, 0], [392, 1092, 54, 1], [492, 1080, 44, 2], [584, 1098, 56, 3], [690, 1074, 48, 4], [776, 1050, 42, 5], [440, 1000, 40, 6], [636, 1006, 42, 7], [540, 1016, 36, 8],
];
export const Street: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), z = useZ(), p3 = useP3(), sp = useSpringX();
  const inn = C.s1.high - 420, out = C.s2.about - 480;
  const k = ms < inn ? 0 : sp(inn, 14, 130, 0.8);
  const go = clamp01((ms - out) / 420);
  return (
    <Scene from={from} to={to}>
      {/* oversized so the camera never finds its edge */}
      <div style={{ ...abs(-160, -285), width: 1400, height: 2490 }}>
        <Sequence from={0} layout="none"><BrollVideo src={staticFile("broll/s1-crosswalk.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Sequence>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.5) 28%, rgba(0,0,0,${lerp(0.3, 0.6, go)}) 55%, rgba(0,0,0,0.55) 100%)` }} />
      </div>
      {/* the opening card: whole from frame 0, gone before the second line */}
      {ms < 2000 ? (
        <div style={{ ...abs(0, 250), width: 1080, textAlign: "center", opacity: 1 - clamp01((ms - 1780) / 180), transform: z(40) || undefined }}>
          <div style={line(176, P)}>2 pills vs 1</div>
          <div style={{ ...line(62, P), marginTop: 22 }}>Merck's new cholesterol trial</div>
        </div>
      ) : null}
      {k > 0 && go < 1 ? (
        <div style={{ ...full, ...p3, opacity: 1 - clamp01((go - 0.55) / 0.45), transform: `${z(60 + 1200 * go * go)}translate(${lerp(1000, 0, k)}px, ${lerp(660, 40, k)}px)` }}>
          <Svg>
            <defs>
              <clipPath id="mlLens"><circle cx={L.x} cy={L.y} r={L.r} /></clipPath>
              <linearGradient id="mlWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9493f" /><stop offset="0.5" stopColor="#f0b3a8" /><stop offset="1" stopColor="#b9493f" /></linearGradient>
              <linearGradient id="mlBlood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d0f19" /><stop offset="0.5" stopColor="#cf2a35" /><stop offset="1" stopColor="#7d0f19" /></linearGradient>
              <linearGradient id="mlRim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#bdbdbd" /><stop offset="1" stopColor="#5e5e5e" /></linearGradient>
            </defs>
            <path d="M 786 1206 L 960 1380" stroke="#1c1c1c" strokeWidth={84} strokeLinecap="round" />
            <path d="M 786 1200 L 950 1364" stroke="#4c4c4c" strokeWidth={22} strokeLinecap="round" />
            <g clipPath="url(#mlLens)">
              <rect x={180} y={600} width={720} height={720} fill="#f3d3c6" />
              <path d="M 160 760 Q 540 700 920 760 V 1160 Q 540 1220 160 1160 Z" fill="url(#mlWall)" />
              <path d="M 160 812 Q 540 754 920 812 V 1108 Q 540 1166 160 1108 Z" fill="url(#mlBlood)" />
              {[[290, 880, 20], [450, 850, -14], [620, 872, 24], [780, 900, -10]].map(([x, y, a], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse cy={5} rx={50} ry={34} fill="#6d0a12" /><ellipse rx={50} ry={34} fill="#e2404a" /><ellipse rx={24} ry={13} fill="#a3141e" /></g>
              ))}
              {PARTS.map(([x, y, r, i]) => {
                const t0 = C.s1.chol - 60 + i * 75, q = ms < t0 ? 0 : Math.min(1.05, sp(t0, 13, 130, 0.7));
                return q > 0 ? <Ldl key={i} x={lerp(x - 760, x, q)} y={y} r={r} /> : null;
              })}
              <path d="M 300 800 Q 380 690 520 672" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.55} />
            </g>
            <circle cx={L.x} cy={L.y} r={L.r + 16} fill="none" stroke="url(#mlRim)" strokeWidth={40} />
            <circle cx={L.x} cy={L.y} r={L.r - 4} fill="none" stroke="#3a3a3a" strokeWidth={5} />
          </Svg>
        </div>
      ) : null}
      <Lbl y={400} text="and not know it" at={C.s1.not + 160} size={104} color={P} out={out} />
      {ms >= C.s2.n86 - 420 ? (
        <Deep at={C.s2.n86 - 420}>
          {Array.from({ length: 9 }, (_, i) => (
            <div key={i} style={{ ...abs(0, 640), width: 1080, textAlign: "center", transform: z(i * 6) || undefined }}>
              <div style={{ ...line(470, i === 8 ? P : "#8f8f8f"), lineHeight: "440px" }}>86</div>
              <div style={line(210, i === 8 ? P : "#8f8f8f")}>million</div>
            </div>
          ))}
        </Deep>
      ) : null}
      <Lbl y={1350} text="US adults have" at={C.s2.adults} size={88} color={P} />
      <Lbl y={1455} text="high cholesterol" at={C.s2.have + 120} size={88} color={P} />
    </Scene>
  );
};

// ── S3 (red): the pair against one. S8b and S14 come back to these seats ──
export const DUEL = { pairY: 640, vsY: 872, oneY: 1270, tx: 345, cx: 730, s: 1.12 };
/** tablet + capsule side by side about (540, y) */
export const Pair: React.FC<{ y: number; s?: number }> = ({ y, s = DUEL.s }) => <g transform={`translate(540 ${y}) scale(${s})`}><Tablet x={-174} y={0} /><Capsule x={166} y={10} /></g>;
export const Versus: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), z = useZ(), p3 = useP3(), sp = useSpringX();
  const roll = (t: number, dir: number) => (ms < t ? null : { dx: dir * 1000 * (1 - Math.min(1.02, sp(t, 15, 110, 0.8))) });
  const a = roll(C.s3.merck - 200, -1), b = roll(C.s3.two - 420, 1);
  const tO = C.s3.against + 40;
  const flip = ms < C.s3.one - 130 ? 0 : 180 * Math.min(1, sp(C.s3.one - 130, 16, 150, 0.7)), back = flip > 90;
  return (
    <Scene from={from} to={to}>
      <div style={{ ...full, ...p3 }}>
        <SoftShadow x={540} y={DUEL.pairY + 100} w={760} o={b ? 0.45 : 0} />
        <Svg>
          {a ? <Tablet x={DUEL.tx + a.dx} y={DUEL.pairY} s={DUEL.s} rot={a.dx / 2.6} /> : null}
          {b ? <Capsule x={DUEL.cx + b.dx - 4} y={DUEL.pairY + 11} s={DUEL.s} rot={b.dx / 2.6} /> : null}
        </Svg>
      </div>
      {ms >= C.s3.against - 200 ? <Deep at={C.s3.against - 200} z0={900}><div style={{ ...abs(0, DUEL.vsY), width: 1080, textAlign: "center", ...line(190, K) }}>vs</div></Deep> : null}
      {ms >= tO ? (
        <div style={{ ...full, ...p3, transform: `translateY(${lerp(1000, 0, Math.min(1, sp(tO, 15, 150, 0.7)))}px)` }}>
          <SoftShadow x={540} y={DUEL.oneY + 104} w={400} o={0.45} />
          {/* turns over once: "one" is either pill on its own */}
          <div style={{ ...full, transformOrigin: `540px ${DUEL.oneY}px`, transform: `${z(10)}rotateY(${back ? flip - 180 : flip}deg)` }}>
            <Svg>{back ? <Capsule x={540} y={DUEL.oneY + 11} s={DUEL.s} /> : <Tablet x={540} y={DUEL.oneY} s={DUEL.s} />}</Svg>
          </div>
        </div>
      ) : null}
    </Scene>
  );
};

// ── S4 (paper): one tablet a day ──
export const S4Y = 1010;
export const Daily: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), z = useZ(), p3 = useP3(), sp = useSpringX();
  const g = EASE_IO(clamp01((ms - C.s4.daily + 260) / 440)); // the big tablet goes into the first compartment; its name moves up
  return (
    <Scene from={from} to={to}>
      <Fall at={C.s4.lip - 60} ox={540} oy={590} soft={0.7}>
        <SoftShadow x={540} y={575} w={460} o={0.4 * (1 - g)} />
        {g < 1 ? <div style={{ ...full, transform: z(70 * Math.min(1, g * 4)) || undefined }}><Svg><Tablet x={lerp(540, orgX(0), Math.min(1, g * 2))} y={lerp(470, S4Y + 26, Math.max(0, g * 2 - 1))} s={g < 0.5 ? lerp(1.55, 0.5, g * 2) : lerp(0.5, 0.33, g * 2 - 1)} rot={-8 * g} /></Svg></div> : null}
      </Fall>
      <div style={{ ...full, ...p3, transform: `translateY(${-70 * g}px)` }}><Lbl y={655} text="Lipfendra" at={C.s4.lip + 260} size={150} color={K} /></div>
      <div style={{ ...full, ...p3, transform: `translateY(${lerp(1100, 0, ms < C.s4.a - 430 ? 0 : Math.min(1.01, sp(C.s4.a - 430, 15, 150, 0.7)))}px)` }}>
        <Organizer y={S4Y}>
          {Array.from({ length: 7 }, (_, i) => {
            const t0 = C.s4.daily + 90 + i * 95, q = i === 0 ? Number(g >= 1) : ms < t0 ? 0 : Math.min(1, sp(t0, 15, 190, 0.7)); // from the camera side, one a day
            return q > 0 ? <div key={i} style={{ ...full, ...p3, transform: z(lerp(1100, 44, q)) || undefined }}><Svg><Tablet x={orgX(i)} y={S4Y + 26} s={0.33} rot={-8} /></Svg></div> : null;
          })}
          {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ ...abs(orgX(i) - 54, S4Y - 82), width: 108, textAlign: "center", ...line(52, "#ffd5d7"), transform: z(36) || undefined }}>{"SMTWTFS"[i]}</div>)}
        </Organizer>
      </div>
      <Lbl y={1230} text="FDA approved" at={C.s4.approved} size={112} color={K} />
      <Lbl y={1362} text="July 2026" at={C.s4.july} size={112} color={R} />
      <Scatter x={540} y={590} t={C.s4.lip - 60} color="#bdbdbd" />
    </Scene>
  );
};
