// ─────────────────────────────────────────────────────────────────────────
// KIT · lilly1 — Lilly × LoQus23 SHORT (9:16), chunk 1, 2026-11-26. House style 11-16 (MOTION-RULES §0).
//  S1 brick (red)   "$725 million. In cash. For a drug still in preclinical." → an ink cash brick lands with $725M;
//                    an IN CASH band falls onto it and squashes; a small drug vial rises under it, PRECLINICAL prints.
//  S2 seat (ink)    "On November 23rd, Eli Lilly acquired LoQus23 … a Cambridge biotech founded in 2019." → NOV 23 drops;
//                    the ELI LILLY board springs in with an empty round socket; the red LoQus23 piece arcs in and seats.
//  S3 tablet (red)  "The lead asset — LQT-23 — is an oral small-molecule inhibitor" → a white tablet rolls in on its
//                    edge and rocks to rest; LQT-23 lands on its face; ORAL · SMALL-MOLECULE drops.
//  S4 repeat (paper) "MSH3, part of the DNA mismatch-repair machinery implicated in Huntington's CAG-repeat expansion."
//                    → the MSH3 clamp drops; the DNA strand threads through it; the red CAG run stretches out of it.
// Canvas 1080×1920; chrome band 0–112; key content above y 1632.
// On-screen limits (LoQus23 release, 2026-11-23, via the 11-25 caption): $725M IN CASH · Cambridge, UK · founded 2019 ·
// oral small-molecule MSH3 inhibitor · never dosed in a human · CTA expected by end of 2026.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { label, line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useEnt, useSpringX } from "./v2style";
import { G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, Vial, WType } from "./summit1";
import { LineDrop } from "./jnjtype";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => (
  <div style={{ ...abs(x - w / 2, y), width: w, height: 40, borderRadius: "50%", background: "rgba(0,0,0,0.24)", filter: "blur(12px)", opacity: o }} />
);
const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => (
  <div style={{ ...abs(0, y), width: 1080, display: "flex", justifyContent: "center" }}>{children}</div>
);

// ══════════════════════════════════════════════════════════════════════════
// S1 BRICK (red). Settled: the ink cash brick ($725M · IN CASH band) resting on a small drug vial (hero) · PRECLINICAL.
// The asymmetry IS the claim: a huge brick of money sitting on one small vial.
// ══════════════════════════════════════════════════════════════════════════
export const BRICK = { x: 540, y: 820, w: 780, h: 470, d: 150, bandY: 140, bandH: 120, vialH: 315, labelY: 1450 };
export const BRICK_CAM = { push: { z: 120 }, pull: { z: -40, y: -70 } };
const vialBase = BRICK.y + BRICK.h / 2 + BRICK.vialH; //  the brick rests on the vial's cap

/** the brick face (shared with the chunk-2 callback) */
export const BrickFace: React.FC<{ fig: React.ReactNode }> = ({ fig }) => (
  <div style={{ position: "relative", width: BRICK.w, height: BRICK.h }}>
    <div style={{ ...abs(0, 70), width: BRICK.w, display: "flex", justifyContent: "center" }}>{fig}</div>
  </div>
);

export const Brick: React.FC<Win & { arriveMs: number; fig: Cued; cash: Cued; drug: Cued; pre: Cued }> = ({ from, to, arriveMs, fig, cash, drug, pre }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const tF = at(fig, 120, from, arriveMs + 500); //     the figure lands once the brick is in (M1b)
  const tC = at(cash, 3300, from, tF + 800);
  const tD = at(drug, 4660, from, tC + 600);
  const tP = at(pre, 5730, from, tD + 500);
  if (ms < arriveMs || ms > to + 320) return null;
  const B = BRICK;
  const a = sp(arriveMs, 11, 120); //                    the brick flies in from deep z, one overshoot, then still
  const band = drop(tC - 340, 820, 340); //              pin leads "In cash" so the band LANDS on the word (M5)
  const dish = sp(tD, 11, 120); //                       the vial rises from below the frame on "For a drug"
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the drug vial: rises under the brick, which ends up resting on its cap */}
      {ms >= tD ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(900, 0, dish)}px)` }}>
          <Shadow x={B.x} y={vialBase - 10} w={300} />
          <Vial x={B.x} base={vialBase} name="" />
        </div>
      ) : null}
      {/* the brick + its band */}
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${B.x}px ${B.y}px`, transform: `${z(lerp(-2000, 0, Math.min(1, a)))}` }}>
        <Puck x={B.x} y={B.y} w={B.w} h={B.h} d={B.d} r={56} front={G_INK} side="#151515">
          <BrickFace fig={<WType text="$725M" t={tF} size={190} color={COLORS.paper} />} />
        </Puck>
        {band.on ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${B.x}px ${B.y + B.bandY + B.bandH / 2}px`,
            transform: `${z(B.d / 2 + 14)}translateY(${band.dy}px) scale(${band.sx}, ${band.sy})` }}>
            <Puck x={B.x} y={B.y + B.bandY} w={B.w + 40} h={B.bandH} d={28} r={30} front={G_WHITE} side="#a5a5a5">
              <div style={line(76, COLORS.ink)}>IN CASH</div>
            </Puck>
          </div>
        ) : null}
      </div>
      <Scatter x={B.x} y={B.y + B.bandY + B.bandH / 2} t={tC} seed={2} n={6} color={COLORS.paper} zz={B.d} />
      <Centre y={B.labelY}><Print t={tP}><div style={line(96, COLORS.paper)}>PRECLINICAL</div></Print></Centre>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S2 SEAT (ink). Settled: the ELI LILLY board with the red LoQus23 piece seated in its socket (hero) · NOV 23 · CAMBRIDGE, UK · FOUNDED 2019.
// ══════════════════════════════════════════════════════════════════════════
export const SEAT = { x: 540, y: 960, w: 800, h: 600, d: 100, sockY: 1040, sockD: 300, piece: 280, pieceD: 70, dateY: 380, tagY: 1360, startY: 330 };
export const SEAT_CAM = { crane: { y: -50, z: 90 } };

export const Seat: React.FC<Win & { nov: Cued; lilly: Cued; acquired: Cued; name: Cued; cambridge: Cued }> = ({ from, to, nov, lilly, acquired, name, cambridge }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const ent = useEnt();
  const tN = at(nov, 7010, from);
  const tL = at(lilly, 8380, from, tN + 600);
  const tA = at(acquired, 8950, from, tL + 400);
  const tName = at(name, 9550, from, tA + 400);
  const tC = at(cambridge, 11790, from, tName + 800);
  if (ms > to + 320) return null;
  const S = SEAT;
  const e = ent(tL - 250, 600); //                   pin leads "Eli Lilly": the board is in when its name is said
  const fly = sp(tA, 12, 100); //                      the piece arcs down from above and seats, one small overshoot
  const fl = Math.min(1, fly);
  const py = lerp(S.startY - 900, S.sockY, fly), px = S.x + Math.sin(fl * Math.PI) * 260, prz = lerp(-160, 0, fl);
  const pz = lerp(-900, S.d / 2 - 18, fl); //           ends sunk into the socket, face just proud of the board
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Centre y={S.dateY}><LineDrop text="NOV 23" t={tN} size={120} color={COLORS.paper} /></Centre>
      {ms >= tL - 250 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${S.x}px ${S.y}px`, transform: `${z(lerp(-1600, 0, Math.min(1, e)))}` }}>
          <Shadow x={S.x} y={S.y + S.h / 2 + 20} w={760} o={clamp01(e)} />
          <Puck x={S.x} y={S.y} w={S.w} h={S.h} d={S.d} r={70} front={G_WHITE} side="#9c9c9c">
            <div style={{ position: "relative", width: S.w, height: S.h }}>
              <div style={{ ...abs(0, 46), width: S.w, display: "flex", justifyContent: "center" }}>
                <div style={line(84, COLORS.ink)}>ELI LILLY</div>
              </div>
              {/* the empty socket: a dark recess */}
              <div style={{ ...abs(S.w / 2 - S.sockD / 2, S.sockY - (S.y - S.h / 2) - S.sockD / 2), width: S.sockD, height: S.sockD, borderRadius: "50%",
                background: "radial-gradient(circle at 50% 40%, #2a2a2a 0%, #161616 70%)", boxShadow: "inset 0 14px 26px rgba(0,0,0,0.6)" }} />
            </div>
          </Puck>
        </div>
      ) : null}
      {ms >= tA ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${S.x}px ${S.sockY}px`,
          transform: `${z(pz)}translate(${px - S.x}px, ${py - S.sockY}px) rotate(${prz}deg)` }}>
          <Puck x={S.x} y={S.sockY} w={S.piece} h={S.piece} d={S.pieceD} r="50%" front={G_RED} side="#8f0e15">
            <Print t={tName}><div style={line(58, COLORS.paper)}>LoQus23</div></Print>
          </Puck>
        </div>
      ) : null}
      <Scatter x={S.x} y={S.sockY + S.piece / 2} t={tA + 700} seed={4} n={6} color={COLORS.paper} zz={S.d} />
      <Centre y={S.tagY}><LineDrop text="CAMBRIDGE, UK · FOUNDED 2019" t={tC} size={52} color={COLORS.paper} /></Centre>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S3 TABLET (red). Settled: the white LQT-23 tablet (hero) · ORAL · SMALL-MOLECULE.
// It rolls in on its edge from off-frame left and rocks once to rest at centre (the camera holds, then pushes on "oral").
// ══════════════════════════════════════════════════════════════════════════
export const TAB = { x: 540, y: 860, D: 540, d: 120, startX: -400, plateY: 1330 };
export const TAB_CAM = { push: { z: 110, y: 40 } };

export const Tablet: React.FC<Win & { lead: Cued; name: Cued; oral: Cued }> = ({ from, to, lead, name, oral }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tL = at(lead, 15070, from);
  const tN = at(name, 16080, from, tL + 700);
  const tO = at(oral, 17730, from, tN + 800);
  if (ms < tL || ms > to + 320) return null;
  const T = TAB;
  const roll = sp(tL, 13, 70, 0.9); //                     rolls in, overshoots a hair and rocks back once
  const x = lerp(T.startX, T.x, roll);
  const rz = ((x - T.x) / (T.D / 2)) * (180 / Math.PI); //  rolling without slipping: angle = distance / radius
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Shadow x={x} y={T.y + T.D / 2 - 4} w={420} />
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.x}px ${T.y}px`, transform: `translateX(${x - T.x}px) rotate(${rz}deg)` }}>
        <Puck x={T.x} y={T.y} w={T.D} h={T.D} d={T.d} r="50%" front={G_WHITE} side="#a5a5a5">
          <div style={{ width: T.D - 70, height: T.D - 70, borderRadius: "50%", boxShadow: "inset 0 0 0 6px rgba(0,0,0,0.07)",
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <WType text="LQT-23" t={tN} size={118} color={COLORS.ink} />
          </div>
        </Puck>
      </div>
      <Centre y={T.plateY}><LineDrop text="ORAL · SMALL-MOLECULE" t={tO} size={64} color={COLORS.paper} /></Centre>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S4 REPEAT (paper). Settled: the ink MSH3 clamp on the DNA strand, its red CAG run stretched out of it (hero) ·
// DNA MISMATCH REPAIR · HUNTINGTON'S. "implicated in … expansion": the clamp acts on the strand and the repeat grows.
// ══════════════════════════════════════════════════════════════════════════
export const REP = { x: 420, y: 1000, cw: 260, ch: 300, cd: 120, bead: 70, gap: 82, red0: 3, red1: 7, kickY: 470, hdY: 1340 };
export const REP_CAM = { crane: { y: -60 }, pull: { z: -260, x: -120 } };

export const Repeat: React.FC<Win & { msh3: Cued; dna: Cued; machinery: Cued; hd: Cued; cag: Cued }> = ({ from, to, msh3, dna, machinery, hd, cag }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const tM = at(msh3, 20110, from);
  const tD = at(dna, 21560, from, tM + 700);
  const tMa = at(machinery, 23160, from, tD + 900);
  const tH = at(hd, 24690, from, tMa + 600);
  const tC = at(cag, 25580, from, tH + 500);
  if (ms > to + 320) return null;
  const R = REP;
  const cl = drop(tM - 340, 1000, 340); //                 pin leads "MSH3" so the clamp LANDS on the word
  const thread = EASE(k(tD, 900)); //                      the strand slides in from the right and through the clamp
  const grow = sp(tC, 14, 90, 0.9); //                     the red run lengthens: new red beads push out of the clamp
  const red = lerp(R.red0, R.red1, Math.min(1, grow));
  const off = (1 - thread) * 1500;
  const edge = R.x + R.cw / 2 + 20; //                      the clamp's right lip: red beads emerge here
  const beads: React.ReactNode[] = [];
  // left of the clamp: plain strand
  for (let i = 1; i <= 7; i++) beads.push(<Bead key={`l${i}`} x={R.x - R.cw / 2 + 30 - i * R.gap + R.bead / 2 + off} y={R.y} c="ink" />);
  // the red CAG run: count grows, each new bead slides out of the lip
  const nRed = Math.ceil(red);
  for (let i = 0; i < nRed; i++) {
    const s = clamp01(red - i); //                         0 = still inside the clamp, 1 = fully out
    beads.push(<Bead key={`r${i}`} x={edge + R.bead / 2 + (red - 1 - i) * R.gap + off} y={R.y} c="red" s={i >= R.red0 ? s : 1} />);
  }
  // right of the run: plain strand, pushed outward as the run grows
  for (let i = 0; i < 6; i++) beads.push(<Bead key={`g${i}`} x={edge + R.bead / 2 + (red + i) * R.gap + off} y={R.y} c="ink" />);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Centre y={R.kickY}><LineDrop text="DNA MISMATCH REPAIR" t={tMa} size={66} color={COLORS.ink} /></Centre>
      {/* the strand backbone + beads (behind the clamp) */}
      {ms >= tD ? (
        <div style={{ ...p3, position: "absolute", inset: 0 }}>
          <div style={{ ...abs(-400 + off, R.y - 8), width: 3000, height: 16, borderRadius: 8, background: "#cfcfcf" }} />
          {beads}
        </div>
      ) : null}
      {/* the MSH3 clamp */}
      {cl.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${R.x}px ${R.y + R.ch / 2}px`,
          transform: `${z(R.cd / 2 + 10)}translateY(${cl.dy}px) scale(${cl.sx}, ${cl.sy})` }}>
          <Shadow x={R.x} y={R.y + R.ch / 2 - 6} w={300} />
          <Puck x={R.x} y={R.y} w={R.cw} h={R.ch} d={R.cd} r={70} front={G_INK} side="#151515">
            <div style={line(74, COLORS.paper)}>MSH3</div>
          </Puck>
        </div>
      ) : null}
      <Scatter x={R.x} y={R.y + R.ch / 2} t={tM} seed={6} n={6} color={COLORS.ink} zz={R.cd} />
      <Centre y={R.hdY}><LineDrop text="HUNTINGTON'S" t={tH} size={96} color={COLORS.ink} /></Centre>
    </AbsoluteFill>
  );
};

const Bead: React.FC<{ x: number; y: number; c: "ink" | "red"; s?: number }> = ({ x, y, c, s = 1 }) => {
  const B = REP.bead * (0.4 + 0.6 * s);
  return (
    <div style={{ ...abs(x - B / 2, y - B / 2), width: B, height: B, borderRadius: "50%",
      background: c === "red" ? G_RED : "linear-gradient(155deg, #8a8a8a 0%, #5e5e5e 55%, #3b3b3b 100%)",
      boxShadow: "0 6px 10px rgba(0,0,0,0.18)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {c === "red" && s > 0.8 ? <div style={label(COLORS.paper, 26)}>CAG</div> : null}
    </div>
  );
};
