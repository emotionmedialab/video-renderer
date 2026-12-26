// ─────────────────────────────────────────────────────────────────────────
// KIT · nk4 — Novartis Khondaya REEL (9:16), Nel's watch notes, 2026-12-19: S5 "improve the visual presentation of the skin";
// S6, S7, S11 "plain, change it". Patients (Bust) carry S6, S7 and S11.
//  S5  (paper) a skin cutaway (surface with hairs, dermis, fat lobules); the needle goes through, the dose spreads in the fat.
//  S6  (red)   one ink frame closes around two shelves; the moderate, then the severe patients arrive on their words.
//  S7  (red)   the frame's header flips to "FDA approval" and its foot shoots up to hold the severe shelf only; moderate drops out.
//  S11 (red)   the S2 wall at the end of a floor; a "?" stands in the lit doorway; the patients gather in front of it.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, type Cued, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { line } from "./inovio";
import { Scatter, useSpringX } from "./v2style";
import { G_GREY, G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { LineDrop } from "./jnjtype";
import { Centre, Shadow, WallDoor } from "./nk1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const full: React.CSSProperties = { position: "absolute", inset: 0 };
const svgFull: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ── a patient: head and shoulders, 150×190, standing on `foot`. `v` picks the hair so a row is not one stamp repeated ──
type Tone = "ink" | "white" | "grey";
const TONES: Record<Tone, [string, string, string]> = { ink: ["#6a6a6a", "#3a3a3a", "#1b1b1b"], white: ["#ffffff", "#ececec", "#b9b9b9"], grey: ["#a9a9a9", "#8b8b8b", "#666666"] };
export const Bust: React.FC<{ x: number; foot: number; v: number; tone: Tone; s?: number; body?: number; rear?: boolean }> = ({ x, foot, v, tone, s = 1, body = 0, rear = false }) => {
  const [a, b, c] = TONES[tone];
  const id = `nkBust-${tone}`;
  return (
    <svg width={150 * s} height={190 * s} viewBox="0 0 150 190" style={{ ...abs(x - 75 * s, foot - 190 * s), overflow: "visible" }}>
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1={15} y1={0} x2={135} y2={190}><stop offset="0" stopColor={a} /><stop offset="0.5" stopColor={b} /><stop offset="1" stopColor={c} /></linearGradient></defs>
      {v % 3 === 1 && !rear ? <path d="M 33 52 Q 32 4 75 4 Q 118 4 117 52 L 121 106 Q 75 122 29 106 Z" fill={c} /> : null}
      {v % 3 === 2 && !rear ? <circle cx={75} cy={9} r={17} fill={c} /> : null}
      <path d={`M 4 ${190 + body} V 158 Q 4 112 54 106 L 58 88 H 92 L 96 106 Q 146 112 146 158 V ${190 + body} Z`} fill={`url(#${id})`} />
      <ellipse cx={75} cy={54} rx={36} ry={42} fill={`url(#${id})`} />
      {rear ? ( // seen from behind: ears, then the hair over the back of the head
        <>
          <circle cx={38} cy={58} r={8} fill={b} /><circle cx={112} cy={58} r={8} fill={b} />
          {v % 3 === 1 ? <path d="M 36 52 Q 34 6 75 6 Q 116 6 114 52 L 120 124 Q 75 140 30 124 Z" fill={c} stroke={a} strokeWidth={1.5} />
            : <path d="M 38 56 Q 36 8 75 8 Q 114 8 112 56 Q 108 88 75 90 Q 42 88 38 56 Z" fill={c} />}
          {v % 3 === 2 ? <circle cx={75} cy={6} r={18} fill={c} /> : null}
        </>
      ) : <path d="M 57 98 Q 75 111 93 98" fill="none" stroke={c} strokeWidth={5} strokeLinecap="round" />}
    </svg>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S5 — UNDER THE SKIN. Block x 130–950: surface y 890–985, front layers to y 1440. Needle enters at the cut edge (y 985), tip rests at y 1297.
// ══════════════════════════════════════════════════════════════════════════
export const SKIN = { x0: 130, x1: 950, back: 890, front: 985, derm: 1040, fat: 1180, foot: 1440, tipHover: 965, tipIn: 1297, labelY: 1500 };
export const SKIN_CAM = { push: { x: 0, y: -130, z: 160 } };
const SK = SKIN;
/** a wavy boundary from x0 to x1 at y, amplitude a, n waves */
const wave = (y: number, a: number, n: number) => {
  const w = (SK.x1 - SK.x0) / n;
  return Array.from({ length: n }, (_, i) => `Q ${SK.x0 + w * (i + 0.5)} ${y + (i % 2 ? -a : a) * 2} ${SK.x0 + w * (i + 1)} ${y}`).join(" ");
};
const layer = (y: number, a: number, n: number) => `M ${SK.x0} ${y} ${wave(y, a, n)} V ${SK.foot - 36} Q ${SK.x1} ${SK.foot} ${SK.x1 - 36} ${SK.foot} H ${SK.x0 + 36} Q ${SK.x0} ${SK.foot} ${SK.x0} ${SK.foot - 36} Z`;
const HAIRS = [[235, 925], [350, 955], [655, 950], [745, 918], [855, 948]];
const FOLLICLES = [290, 405, 690, 820];
const LOBULES = Array.from({ length: 27 }, (_, i) => {
  const row = Math.floor(i / 9);
  return { x: 180 + (i % 9) * 92 + (row % 2 ? 42 : 0), y: 1245 + row * 76, rx: 49 + ((i * 7) % 5) * 2, ry: 40 + ((i * 5) % 4) * 2 };
});
const DOSE = [[0, 0, 74], [-76, 22, 50], [78, 14, 54], [-34, 58, 46], [44, 60, 44], [-124, 50, 28], [128, 48, 30]];

export const Needle: React.FC<Win & { under: Cued; skin: Cued; every: Cued }> = ({ from, to, under, skin, every }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tIn = from + 60; //                                the block + syringe arrive on the scene change ("injection" is spoken before it)
  const tU = at(under, 18090, from, tIn + 500) - 200; //   the needle goes through by "under"
  const tS = at(skin, 18680, from, tU + 400); //           the plunger presses, the dose spreads
  const tE = at(every, 19054, from, tS + 250);
  if (ms < from - 50 || ms > to + 320) return null;
  const blockIn = Math.min(1, sp(tIn, 14, 150, 0.7));
  const syrIn = ms < tIn + 180 ? 0 : Math.min(1, sp(tIn + 180, 14, 140, 0.7));
  const dip = ms < tU ? 0 : Math.min(1.02, sp(tU, 14, 220, 0.6));
  const press = clamp01((ms - tS) / 480);
  const tipY = lerp(SK.tipHover, SK.tipIn, dip);
  const len = 340, barrel = 260, bw = 96;
  const bTop = tipY - len - barrel;
  const rodTop = bTop - 110 + 90 * press;
  const dent = 16 * clamp01((tipY - 975) / 80); //         the surface gives where the needle goes in
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...full, ...p3, transform: z(lerp(-2400, 0, blockIn)) || undefined }}>
        <Shadow x={540} y={SK.foot - 8} w={780} o={0.5} />
        <svg width={1080} height={1920} style={svgFull}>
          <defs>
            <linearGradient id="skTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6d3c5" /><stop offset="1" stopColor="#e2a893" /></linearGradient>
            <linearGradient id="skEpi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cf8a76" /><stop offset="1" stopColor="#bb715f" /></linearGradient>
            <linearGradient id="skDerm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#efb9aa" /><stop offset="1" stopColor="#e19d8d" /></linearGradient>
            <linearGradient id="skFat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6c89c" /><stop offset="1" stopColor="#cfa873" /></linearGradient>
            <radialGradient id="skLob" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff4dc" /><stop offset="0.6" stopColor="#f6dfb6" /><stop offset="1" stopColor="#e3c18c" /></radialGradient>
            <radialGradient id="skDose" gradientUnits="userSpaceOnUse" cx={505} cy={1267} r={190}><stop offset="0" stopColor="#ff767c" /><stop offset="0.5" stopColor="#F4212D" /><stop offset="1" stopColor="#c8141f" /></radialGradient>
            <clipPath id="skClip"><path d={layer(SK.fat, 9, 8)} /></clipPath>
          </defs>
          {/* the surface, seen from above, with its hairs' far row */}
          <path d={`M ${SK.x0} ${SK.front} L ${SK.x0 + 70} ${SK.back} H ${SK.x1 - 70} L ${SK.x1} ${SK.front} Z`} fill="url(#skTop)" stroke="url(#skTop)" strokeWidth={10} strokeLinejoin="round" />
          <ellipse cx={540} cy={985} rx={58} ry={dent} fill="#b86f5c" opacity={0.75} />
          {HAIRS.map(([x, y], i) => <path key={i} d={`M ${x} ${y} q ${i % 2 ? 4 : 12} -34 ${i % 2 ? 24 : 34} -56`} fill="none" stroke="#5b4038" strokeWidth={4} strokeLinecap="round" />)}
          {/* the cut face: epidermis, dermis, fat */}
          <path d={layer(SK.front, 3, 6)} fill="url(#skEpi)" />
          <path d={layer(SK.derm, 7, 14)} fill="url(#skDerm)" />
          {FOLLICLES.map((x) => (
            <g key={x}>
              <path d={`M ${x} ${SK.front + 8} q -5 70 -18 112`} fill="none" stroke="#bb715f" strokeWidth={18} strokeLinecap="round" />
              <path d={`M ${x} ${SK.front + 4} q -5 70 -18 112`} fill="none" stroke="#5b4038" strokeWidth={4} strokeLinecap="round" />
              <circle cx={x - 18} cy={SK.front + 120} r={13} fill="#a85f4e" />
            </g>
          ))}
          <path d={layer(SK.fat, 9, 8)} fill="url(#skFat)" />
          <g clipPath="url(#skClip)">
            {LOBULES.map((l, i) => <ellipse key={i} cx={l.x} cy={l.y} rx={l.rx} ry={l.ry} fill="url(#skLob)" stroke="#d9b580" strokeWidth={3} />)}
          </g>
          {/* the dose: spreads out from the needle tip between the fat lobules, the far drops last */}
          {DOSE.map(([dx, dy, r], i) => {
            const k = ms < tS + 60 + i * 45 ? 0 : Math.min(1, sp(tS + 60 + i * 45, 14, 130, 0.7));
            return <circle key={i} cx={540 + dx * k} cy={SK.tipIn + dy * k} r={r * k} fill="url(#skDose)" />;
          })}
          {/* it seeps around the fat lobules: their outlines stay visible through it */}
          <clipPath id="skSeep">{DOSE.map(([dx, dy, r], i) => { const k = ms < tS + 60 + i * 45 ? 0 : Math.min(1, sp(tS + 60 + i * 45, 14, 130, 0.7)); return <circle key={i} cx={540 + dx * k} cy={SK.tipIn + dy * k} r={r * k} />; })}</clipPath>
          <g clipPath="url(#skSeep)">{LOBULES.map((l, i) => <ellipse key={i} cx={l.x} cy={l.y} rx={l.rx} ry={l.ry} fill="#ffd9c4" fillOpacity={0.16} stroke="#9e0f18" strokeOpacity={0.55} strokeWidth={3} />)}</g>
        </svg>
      </div>
      {syrIn > 0 ? (
        <div style={{ ...full, transform: z(lerp(-2400, 30, syrIn)) || undefined }}>
          <svg width={1080} height={1920} style={svgFull}>
            <defs>
              <linearGradient id="nkBarrel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#dcdcdc" /><stop offset="0.35" stopColor="#ffffff" /><stop offset="1" stopColor="#b5b5b5" /></linearGradient>
              <linearGradient id="nkRod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5a5a5a" /><stop offset="1" stopColor="#222" /></linearGradient>
              <linearGradient id="nkSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#f2f2f2" /><stop offset="1" stopColor="#6d6d6d" /></linearGradient>
            </defs>
            <rect x={470} y={rodTop - 26} width={140} height={26} rx={12} fill="url(#nkRod)" />
            <rect x={528} y={rodTop} width={24} height={bTop - rodTop + 40} fill="url(#nkRod)" />
            <rect x={460} y={bTop - 8} width={160} height={22} rx={10} fill="#9a9a9a" />
            <rect x={540 - bw / 2} y={bTop} width={bw} height={barrel} rx={22} fill="url(#nkBarrel)" stroke="#8f8f8f" strokeWidth={3} />
            <rect x={540 - bw / 2 + 10} y={bTop + 30 + (barrel - 44) * press} width={bw - 20} height={(barrel - 44) * (1 - press)} rx={10} fill="#F4212D" opacity={0.88} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={562} y={bTop + 60 + i * 46} width={18} height={4} fill="#7a7a7a" />)}
            <path d={`M 522 ${bTop + barrel} H 558 L 547 ${bTop + barrel + 28} H 533 Z`} fill="#9a9a9a" />
            <path d={`M 536 ${bTop + barrel + 28} H 544 V ${tipY - 14} L 538 ${tipY} L 536 ${tipY - 4} Z`} fill="url(#nkSteel)" />
          </svg>
        </div>
      ) : null}
      <Centre y={SK.labelY}><LineDrop text="Every 4 weeks" t={tE} size={72} color={COLORS.ink} /></Centre>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S6 + S7 — WHO WAS IN, WHO IS COVERED. Two equal shelves of four patients (never sized by share): severe above moderate.
// The frame x 90–990 runs from y 470 to 1375 (both shelves), then to 1000 (severe only).
// ══════════════════════════════════════════════════════════════════════════
export const FRAME = { x0: 90, x1: 990, top: 470, head: 150, bar: 30, footAll: 1375, footSevere: 1000, d: 60, shelfW: 720, shelfH: 84, feet: [845, 1225] };
export const SEV_CAM = { start: { y: 90, z: 0 }, crane: { y: 0, z: 0 }, push: { x: 0, y: -15, z: 50 } };
const F = FRAME;
const PX = [285, 455, 625, 795];

const Frame: React.FC<{ foot: number }> = ({ foot }) => {
  const z = useZ();
  const { x0, x1, top, head, bar } = F;
  const r = 34, i = 20;
  const d = `M ${x0 + r} ${top} H ${x1 - r} Q ${x1} ${top} ${x1} ${top + r} V ${foot - r} Q ${x1} ${foot} ${x1 - r} ${foot} H ${x0 + r} Q ${x0} ${foot} ${x0} ${foot - r} V ${top + r} Q ${x0} ${top} ${x0 + r} ${top} Z `
    + `M ${x0 + bar + i} ${top + head} H ${x1 - bar - i} Q ${x1 - bar} ${top + head} ${x1 - bar} ${top + head + i} V ${foot - bar - i} Q ${x1 - bar} ${foot - bar} ${x1 - bar - i} ${foot - bar} H ${x0 + bar + i} Q ${x0 + bar} ${foot - bar} ${x0 + bar} ${foot - bar - i} V ${top + head + i} Q ${x0 + bar} ${top + head} ${x0 + bar + i} ${top + head} Z`;
  const n = 10;
  return (
    <>
      {Array.from({ length: n + 1 }, (_, k) => (
        <svg key={k} width={1080} height={1920} style={{ ...svgFull, transform: z(-F.d / 2 + (k * F.d) / n) || undefined }}>
          {k === n ? <defs><linearGradient id="nkFrame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#585858" /><stop offset="0.5" stopColor="#383838" /><stop offset="1" stopColor="#202020" /></linearGradient></defs> : null}
          <path d={d} fillRule="evenodd" fill={k === n ? "url(#nkFrame)" : "#141414"} />
        </svg>
      ))}
    </>
  );
};

export const Severity: React.FC<Win & {
  catchW: Cued; both: Cued; trials: Cued; moderate: Cued; severe: Cued; approval: Cued; covers: Cued; only: Cued;
}> = ({ from, to, catchW, both, trials, moderate, severe, approval, covers, only }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tC = at(catchW, 20650, from) + 100;
  const tB = at(both, 21304, from, tC + 400) - 150; //     the frame closes around both shelves
  const tT = at(trials, 21960, from, tB + 400); //         the two trial names print
  const tM = at(moderate, 22970, from, tT + 400) - 150; // the moderate patients arrive
  const tS = at(severe, 23750, from, tM + 400) - 150; //   the severe patients arrive
  const tA = at(approval, 25228, from, tS + 600) - 50; //  the header flips to "FDA approval"
  const tCov = at(covers, 25760, from, tA + 300); //       the frame's foot shoots up under the severe shelf
  const tO = at(only, 26240, from, tCov + 300) - 250; //   the moderate shelf drops out and greys
  if (ms > to + 320) return null;
  const shelfIn = Math.min(1, sp(from + 40, 13, 160, 0.7));
  const fr = ms < tB ? 0 : Math.min(1, sp(tB, 15, 170, 0.8));
  const flip = ms < tA ? 0 : 180 * sp(tA, 12, 170, 0.6);
  const back = flip > 90; //                               faces swap edge-on; the back is counter-rotated so it never reads mirrored
  const up = ms < tCov ? 0 : Math.min(1.03, sp(tCov, 12, 190, 0.7));
  const out = ms < tO ? 0 : sp(tO, 9, 170, 0.7);
  const hy = F.top + F.head / 2;
  const shelf = (i: number, name: string, t: number, tone: Tone) => (
    <div style={{ ...full, ...p3, transform: i === 1 ? `${z(-120 * out)}translateY(${105 * out}px)` : undefined }}>
      <Shadow x={540} y={F.feet[i] + F.shelfH - 4} w={690} o={0.5} />
      {PX.map((x, k) => {
        const s = ms < t + k * 55 ? 0 : Math.min(1, sp(t + k * 55, 14, 170, 0.7)); // one row, arriving left to right from depth
        return s > 0 ? <div key={k} style={{ ...full, transform: z(lerp(-1900, 0, s)) || undefined }}><Bust x={x} foot={F.feet[i] + 2} v={k + i * 2} tone={tone} /></div> : null;
      })}
      <Puck x={540} y={F.feet[i] + F.shelfH / 2} w={F.shelfW} h={F.shelfH} d={70} r={22} front={i === 1 && out > 0.3 ? G_GREY : G_WHITE} side="#8f8f8f">
        <div style={{ ...line(56, COLORS.ink), opacity: clamp01((ms - t - 150) / 130) }}>{name}</div>
      </Puck>
    </div>
  );
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ opacity: 1 - clamp01((ms - tB) / 200) }}><Centre y={520}><LineDrop text="The catch" t={tC} size={120} color={COLORS.paper} /></Centre></div>
      <div style={{ ...full, ...p3, transform: z(lerp(-2200, 0, shelfIn)) || undefined }}>
        {shelf(0, "severe", tS, "white")}
        {shelf(1, "moderate", tM, out > 0.3 ? "grey" : "white")}
      </div>
      {/* comes from the camera side, so it passes over the shelves and closes around them */}
      {fr > 0 ? (
        <div style={{ ...full, ...p3, opacity: clamp01((ms - tB) / 90), transform: z(lerp(1000, 0, fr)) || undefined }}>
          <Frame foot={lerp(F.footAll, F.footSevere, up)} />
          <div style={{ ...full, ...p3, transformOrigin: `540px ${hy}px`, transform: `${z(F.d / 2 + 22)}rotateX(${back ? flip - 180 : flip}deg)` }}>
            <div style={{ ...abs(F.x0 + 24, F.top + 16), width: F.x1 - F.x0 - 48, height: F.head - 32, borderRadius: 24, background: back ? G_WHITE : G_INK,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
              {back ? <div style={line(76, COLORS.ink)}>FDA approval</div> : (
                <>
                  <div style={line(58, COLORS.paper)}>Both Phase 3 trials</div>
                  <div style={{ ...line(34, "#d8d8d8"), opacity: clamp01((ms - tT) / 130) }}>NEPTUNUS-1 · NEPTUNUS-2</div>
                </>
              )}
            </div>
          </div>
        </div>
      ) : null}
      <div style={{ opacity: clamp01((out - 0.2) * 3) }}><Centre y={1455}><div style={line(60, COLORS.paper)}>not approved</div></Centre></div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S11 — THE OPEN QUESTION. Callback: the S2 wall (scaled 0.72 about its top, seated at y 470–1147) at the end of a floor. The door opens
// and its light falls down the floor; a solid "?" drops into the doorway; the patients gather in front, then the crowd fills in behind.
// ══════════════════════════════════════════════════════════════════════════
export const Q = { s: 0.72, dy: -90, floor: 1147, titleY: 330 };
export const Q_CAM = { push: { x: 0, y: 44, z: 420 }, pull: { x: 0, y: 0, z: 0 } };
// we stand behind them: the near row first, then two rows fill in between it and the door (bodies run off the frame's foot)
const ROWS: { foot: number; s: number; xs: number[] }[] = [
  { foot: 1860, s: 1.8, xs: [20, 280, 540, 800, 1060] },
  { foot: 1690, s: 1.45, xs: [150, 410, 670, 930] },
  { foot: 1530, s: 1.15, xs: [60, 250, 440, 640, 830, 1020] },
];

export const OpenQuestion: React.FC<Win & { first: Cued; question: Cued; who: Cued; how: Cued }> = ({ from, to, first, question, who, how }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tIn = from + 80;
  const tF = at(first, 40910, from, tIn + 400); //         the door swings open, its light runs down the floor
  const tQ = at(question, 43450, from, tF + 800) - 300; // the "?" drops into the doorway, landing on "question"
  const tW = at(who, 43950, from, tQ + 400); //            the first row of patients steps in (the camera pulls back with them)
  const tH = at(how, 45840, from, tW + 600); //            the crowd fills in; the question changes
  if (ms > to + 320) return null;
  const fin = Math.min(1, sp(tIn, 13, 160, 0.7));
  const open = ms < tF ? 0 : Math.min(1.04, sp(tF, 9, 120, 0.7));
  const beam = clamp01((ms - tF - 80) / 420);
  const fall = clamp01((ms - tQ) / 300);
  const sq = ms < tQ + 300 ? 0 : 1 - sp(tQ + 300, 7, 230, 0.6);
  const beamY = lerp(Q.floor, 1640, beam);
  const row = (r: number, t: number) => {
    const { foot, s, xs } = ROWS[r];
    return xs.map((x, k) => {
      const i = ms < t + k * 45 ? 0 : Math.min(1, sp(t + k * 45, 15, 150, 0.7)); // they come in from the camera side, up from the frame's foot
      return i > 0 ? <div key={`${r}-${k}`} style={{ ...full, transform: `translateY(${lerp(1000, 0, i)}px)` }}><Bust x={x} foot={foot} v={k * 2 + r} tone="ink" s={s} body={500} rear /></div> : null;
    });
  };
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the floor, and the doorway's light lying on it */}
      <div style={{ ...abs(-500, Q.floor), width: 2080, height: 1300, background: "linear-gradient(180deg, #b3111b 0%, #d81a25 45%, #F4212D 100%)" }} />
      <svg width={1080} height={1920} style={svgFull}>
        <defs><linearGradient id="nkBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity={0.95} /><stop offset="1" stopColor="#ffffff" stopOpacity={0} /></linearGradient></defs>
        {beam > 0 ? <path d={`M 476 ${Q.floor} H 604 L ${lerp(604, 830, beam)} ${beamY} H ${lerp(476, 250, beam)} Z`} fill="url(#nkBeam)" /> : null}
      </svg>
      <div style={{ ...full, ...p3, transform: z(lerp(-2600, 0, fin)) || undefined }}>
        <div style={{ ...full, ...p3, transformOrigin: "540px 560px", transform: `translateY(${Q.dy}px) scale(${Q.s})` }}>
          <WallDoor open={open * 2.35} red={0} sign={1} />
          {ms >= tQ ? (
            <div style={{ ...full, ...p3, transformOrigin: "540px 1484px", transform: `translateY(${lerp(-1300, 0, fall * fall)}px) scale(${1 + 0.05 * sq}, ${1 - 0.08 * sq})` }}>
              {Array.from({ length: 9 }, (_, k) => (
                <div key={k} style={{ ...abs(390, 1484 - 247), width: 300, textAlign: "center", ...line(270, k === 8 ? "#3a3a3a" : "#0f0f0f"), lineHeight: "270px", transform: z(40 + k * 5) || undefined }}>?</div>
              ))}
            </div>
          ) : null}
          <Scatter x={540} y={1484} t={tQ + 300} seed={51} color={COLORS.paper} />
        </div>
      </div>
      {row(2, tH + 120)}
      {row(1, tH)}
      {row(0, tW)}
      {ms < tH ? <Centre y={Q.titleY}><LineDrop text="Who counts as severe?" t={tW + 250} size={70} color={COLORS.paper} /></Centre>
        : <Centre y={Q.titleY}><LineDrop text="How many of the 1–4 million?" t={tH} size={70} color={COLORS.paper} /></Centre>}
    </AbsoluteFill>
  );
};
