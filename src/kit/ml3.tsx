// KIT · ml3 — S8b the pair knocks each single aside (S3 seats) · S9 blister card, four doses · S10 a results screen with no number, an empty lectern ·
// S11–12 crane from the blood tube down to the heart, which a separate trial encloses
import React from "react";
import { clamp01, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { lerp, type Win } from "./elora";
import { line } from "./inovio";
import { EASE, EASE_IO } from "./plusone";
import { Scatter, useSpringX } from "./v2style";
import { G_INK, Puck } from "./argenx1v2b";
import { abs, Capsule, Deep, Fall, full, K, Lbl, P, R, Scene, SoftShadow, Svg, Tablet } from "./ml0";
import { DUEL, Pair } from "./ml1";
import { C } from "./mlcues";

// ── S8b (red) ──
export const HIT = { y: 930, low: 1400 };
/** a pill that was hit: arcs out to its side and comes to rest, level, on the lower floor */
const hitPose = (k: number, dir: number, x0: number, y0: number, x1: number, low = HIT.low) => ({ x: lerp(x0, x1, EASE(k)), y: lerp(y0, low, k) - 260 * Math.sin(Math.PI * k), rot: dir * 360 * EASE(k) });
export const BeatsEach: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), z = useZ();
  const t1 = C.s8.either + 60, t2 = C.s8.alone + 40;
  const p1 = clamp01((ms - t1) / 560), p2 = clamp01((ms - t2) / 560);
  // the pair comes forward out of its S3 seat, strikes left, then right, then stands centred
  const go = ms < t1 - 300 ? 0 : EASE_IO(clamp01((ms - t1 + 300) / 300));
  const x = ms < t1 ? lerp(0, -80, go) : ms < t2 ? lerp(-80, 80, EASE_IO(clamp01((ms - t2 + 320) / 320))) : lerp(80, 0, Math.min(1, sp(t2, 14, 120, 0.8)));
  const win = ms < t2 ? 0 : Math.min(1.04, sp(t2 + 120, 13, 120, 0.8)); // the pair ends bigger, in the middle
  const a = hitPose(p1, -1, 128, HIT.y, 200), b = hitPose(p2, 1, 952, HIT.y + 8, 860, HIT.low + 37);
  return (
    <Scene from={from} to={to}>
      <Deep at={from + 10}>
        <div style={{ ...abs(60, HIT.low + 88), width: 960, height: 10, borderRadius: 5, background: "#a50f18" }} />
        <Svg>
          <Tablet x={a.x} y={a.y} s={lerp(0.56, 0.78, p1)} rot={a.rot} dim={0.3 * p1} />
          <Capsule x={b.x} y={b.y} s={lerp(0.56, 0.78, p2)} rot={b.rot} dim={0.3 * p2} />
        </Svg>
        <div style={{ ...full, transform: z(70) || undefined }}><Svg style={{ transform: `translateX(${x}px)` }}><Pair y={lerp(DUEL.pairY, HIT.y, go)} s={lerp(lerp(1.12, 0.84, go), 1.2, win)} /></Svg></div>
      </Deep>
      <Scatter x={170} y={HIT.y} t={t1} seed={3} />
      <Scatter x={910} y={HIT.y} t={t2} seed={9} />
      <Lbl y={260} text="Lowered LDL more" at={C.s8.more + 280} size={104} color={P} />
      <Lbl y={392} text="than either pill alone" at={C.s8.either + 240} size={92} color={P} />
    </Scene>
  );
};

// ── S9 (paper) ── one blister card, one pair per dose
const CARD = { y: 975, w: 930, h: 1130 };
const CELLS: [number, number, string][] = [[312, 705, "5 mg"], [768, 705, "10 mg"], [312, 1235, "20 mg"], [768, 1235, "40 mg"]];
export const Blister: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), z = useZ(), p3 = useP3();
  const on = [0, 180, 360, 540].map((d) => C.s9.four - 100 + d);
  return (
    <Scene from={from} to={to}>
      <Deep at={from + 40}>
        <SoftShadow x={540} y={CARD.y + CARD.h / 2 - 10} w={860} o={0.4} />
        <Puck x={540} y={CARD.y} w={CARD.w} h={CARD.h} d={26} r={48} front="linear-gradient(150deg, #f7f7f7 0%, #d3d6d8 45%, #eceeef 60%, #b9bdc0 100%)" side="#8e9295" />
        <div style={{ ...abs(538, CARD.y - CARD.h / 2 + 30), width: 0, height: CARD.h - 60, borderLeft: "5px dotted #8e9295", transform: z(16) || undefined }} />
        <div style={{ ...abs(105, CARD.y - 3), width: CARD.w - 60, height: 0, borderTop: "5px dotted #8e9295", transform: z(16) || undefined }} />
        {CELLS.map(([x, y, dose], i) => {
          const q = ms < on[i] ? 0 : Math.min(1.02, sp(on[i], 14, 190, 0.7));
          return (
            <div key={i} style={{ ...full, ...p3 }}>
              <Svg style={{ transform: z(17) || undefined }}>
                <ellipse cx={x} cy={y - 96} rx={158} ry={98} fill="#a9aeb1" /><ellipse cx={x} cy={y - 90} rx={152} ry={92} fill="#c7cbcd" />
                <rect x={x - 162} y={y + 22} width={324} height={128} rx={64} fill="#a9aeb1" /><rect x={x - 156} y={y + 28} width={312} height={118} rx={59} fill="#c7cbcd" />
              </Svg>
              {q > 0 ? (
                <div style={{ ...full, transform: z(lerp(1100, 30, q)) || undefined }}>
                  <Svg><Tablet x={x} y={y - 94} s={0.9} /><Capsule x={x} y={y + 86} s={0.88} /><text x={x} y={y + 226} textAnchor="middle" style={line(72, K)} fill={K}>{dose}</text></Svg>
                </div>
              ) : null}
            </div>
          );
        })}
      </Deep>
      <Lbl y={240} text="All four statin doses" at={C.s9.all + 60} size={92} color={K} />
    </Scene>
  );
};

// ── S10 (ink) ──
const SC = { x: 110, y: 240, w: 860, h: 660 };
/** an empty place for a figure: dashed box + % */
export const NoNumber: React.FC<{ y: number; s?: number; color: string }> = ({ y, s = 1, color }) => (
  <g transform={`translate(540 ${y}) scale(${s})`}>
    <rect x={-260} y={-130} width={290} height={240} rx={30} fill="none" stroke={color} strokeWidth={14} strokeDasharray="44 28" strokeLinecap="round" />
    <text x={62} y={78} style={line(250, color)} fill={color}>%</text>
  </g>
);
export const NoResult: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), z = useZ();
  const tU = C.s10.missing - 60, open = ms < tU ? 0.04 : lerp(0.04, 1, Math.min(1.02, sp(tU, 12, 110, 0.8)));
  const tL = C.s10.merck - 80, beam = EASE_IO(clamp01((ms - tL - 260) / 380));
  const h = SC.h * open;
  return (
    <Scene from={from} to={to}>
      <div style={{ ...abs(-300, 1440), width: 1680, height: 700, background: "linear-gradient(180deg, #3a3a3a, #101010)" }} />
      <Deep at={from + 40}>
        <div style={{ ...abs(SC.x, SC.y), width: SC.w, height: h, overflow: "hidden", borderRadius: "0 0 14px 14px", background: "linear-gradient(180deg, #ffffff, #dcdcdc)" }}>
          {/* the print is on the fabric: it comes down with it */}
          <div style={{ position: "absolute", left: 0, top: h - SC.h, width: SC.w, height: SC.h }}>
            <div style={{ ...abs(0, 70), width: SC.w, textAlign: "center", ...line(98, K) }}>How much more?</div>
            <svg width={SC.w} height={SC.h} viewBox={`${SC.x} ${SC.y} ${SC.w} ${SC.h}`} style={abs(0, 0)}><NoNumber y={SC.y + 400} color={R} /></svg>
          </div>
        </div>
        <Puck x={540} y={SC.y - 10} w={SC.w + 70} h={54} d={50} r={27} front={G_INK} side="#1c1c1c" />
        <div style={{ ...abs(SC.x - 8, SC.y + h - 10), width: SC.w + 16, height: 22, borderRadius: 11, background: "linear-gradient(180deg,#9a9a9a,#4a4a4a)" }} />
      </Deep>
      {ms >= tL ? (
        <>
          <Svg>
            <defs><linearGradient id="mlBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0} /><stop offset="1" stopColor="#fff" stopOpacity={0.24} /></linearGradient></defs>
            {beam > 0 ? <><path d={`M 500 920 H 580 L ${lerp(580, 820, beam)} ${lerp(920, 1560, beam)} H ${lerp(500, 260, beam)} Z`} fill="url(#mlBeam)" /><ellipse cx={540} cy={1560} rx={280 * beam} ry={44 * beam} fill="#fff" opacity={0.35} /></> : null}
          </Svg>
          {/* comes up on the stage lift, so it never crosses the screen */}
            <div style={{ ...full, transform: `${z(30)}translateY(${lerp(1000, 0, Math.min(1.01, sp(tL, 15, 140, 0.8)))}px)` }}>
              <Svg>
                <defs><linearGradient id="mlLec" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8d8d8d" /><stop offset="1" stopColor="#3b3b3b" /></linearGradient></defs>
                <g transform="translate(540 1158) scale(0.8) translate(-540 -1098)"><path d="M 585 1225 Q 600 1150 562 1120" fill="none" stroke="#bdbdbd" strokeWidth={9} strokeLinecap="round" />
                <rect x={536} y={1098} width={40} height={26} rx={13} fill="#e8e8e8" transform="rotate(38 556 1111)" />
                <path d="M 400 1215 H 680 L 706 1262 H 374 Z" fill="#b5b5b5" /><path d="M 396 1262 H 684 L 656 1600 H 424 Z" fill="url(#mlLec)" />
                <text x={540} y={1430} textAnchor="middle" style={line(74, P)} fill={P}>Merck</text></g>
              </Svg>
            </div>
        </>
      ) : null}
      <Lbl y={935} text="not published yet" at={C.s10.number - 80} size={96} color={P} zz={90} />
    </Scene>
  );
};

// ── S11 + S12 (paper) ── the tube is at y 760; the heart sits 1400 lower and the camera cranes down to it
export const CRANE = 1400;
const HY = 790 + CRANE;
export const TubeToHeart: React.FC<Win> = ({ from, to }) => {
  const p3 = useP3();
  const RR = 400;
  return (
    <Scene from={from} to={to}>
      <Fall at={C.s11.measured} ox={540} oy={1150} soft={0.3}>
        <SoftShadow x={540} y={1140} w={420} o={0.4} />
        <Svg>
          <defs>
            <linearGradient id="mlTb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#cfd6da" /><stop offset="0.25" stopColor="#fff" /><stop offset="1" stopColor="#aab3b8" /></linearGradient>
            <linearGradient id="mlTbB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d0f19" /><stop offset="0.3" stopColor="#dd3540" /><stop offset="1" stopColor="#760b13" /></linearGradient>
          </defs>
          <path d="M 440 390 H 640 V 1050 A 100 100 0 0 1 440 1050 Z" fill="url(#mlTb)" stroke="#98a1a6" strokeWidth={4} />
          <path d="M 452 640 H 628 V 1050 A 88 88 0 0 1 452 1050 Z" fill="url(#mlTbB)" />
          <path d="M 474 420 V 1040" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.55} />
          <rect x={424} y={330} width={232} height={96} rx={20} fill="#5a5a5a" /><rect x={424} y={330} width={232} height={30} rx={15} fill="#8a8a8a" />
          <rect x={440} y={740} width={200} height={190} fill="#fff" />
          <text x={540} y={860} textAnchor="middle" style={line(84, K)} fill={K}>LDL</text>
        </Svg>
      </Fall>
      <Lbl y={1225} text="measured:" at={C.s11.measured + 260} size={84} color="#5f5f5f" />
      <Lbl y={1325} text="cholesterol" at={C.s11.chol + 60} size={140} color={K} />
      <div style={{ ...full, ...p3 }}>
        <Svg>
          <defs><radialGradient id="mlHt" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#ededed" /><stop offset="0.6" stopColor="#c2c2c2" /><stop offset="1" stopColor="#8b8b8b" /></radialGradient></defs>
          {/* this story's heart: coronary arteries on the surface, where a heart attack happens */}
          <g transform={`translate(540 ${HY - 40}) scale(0.92)`}>
            <path d="M -30 -150 C -40 -250 60 -290 96 -220 C 110 -190 104 -160 100 -130" fill="none" stroke="#a2a2a2" strokeWidth={50} strokeLinecap="round" />
            <path d="M 4 -262 V -306 M 52 -272 V -312" stroke="#a2a2a2" strokeWidth={22} strokeLinecap="round" />
            <path d="M -112 -120 V -236" stroke="#8c8c8c" strokeWidth={42} strokeLinecap="round" />
            <path d="M -20 -140 C -110 -190 -196 -120 -184 -10 C -172 100 -60 190 62 236 C 150 180 206 80 190 -30 C 178 -120 80 -176 -20 -140 Z" fill="url(#mlHt)" />
            <path d="M 34 -130 C 10 -50 30 60 62 200 M 22 -40 C -20 -10 -40 30 -44 84 M 30 40 C 76 50 104 84 108 120" fill="none" stroke="#6b6b6b" strokeWidth={13} strokeLinecap="round" />
            <path d="M -90 -134 C -130 -60 -120 20 -84 90 M -118 -20 C -146 0 -152 20 -150 44" fill="none" stroke="#6b6b6b" strokeWidth={11} strokeLinecap="round" />
            <path d="M 130 -90 Q 160 -50 158 0" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
          </g>
        </Svg>
        {/* its own trial: one ring, closed, from the camera side; Lipfendra alone inside it */}
        <Deep at={C.s11.separate - 60} z0={1100}>
          <Svg><circle cx={540} cy={HY} r={RR} fill="none" stroke={R} strokeWidth={34} /><Tablet x={540} y={HY + 290} s={0.62} /></Svg>
        </Deep>
        <Lbl y={HY + 470} text="not heart attacks" at={C.s11.heart + 260} size={104} color={K} out={C.s11.separate - 160} />
        <Lbl y={HY + 450} text="Heart attacks:" at={C.s11.separate + 340} size={84} color="#5f5f5f" />
        <Lbl y={HY + 550} text="a separate trial," at={C.s11.trial + 260} size={104} color={K} />
        <Lbl y={HY + 670} text="still running" at={C.s11.still + 160} size={104} color={R} />
      </div>
    </Scene>
  );
};
