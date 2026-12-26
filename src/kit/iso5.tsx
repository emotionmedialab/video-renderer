// ─────────────────────────────────────────────────────────────────────────
// KIT · iso5 — Isomorphic Labs long-form, chunk 5 (1:58–2:25).
//  S18 Dated   (red)   — J&J (JAN 2026) drops on a rail; MSD (NOV 19) drops at the far end; on "two days" the
//                        $5B RAISE · NOV 17 post springs up just before it, a 2 DAYS mark printed on the rail between.
//  S19 Handoff (paper) — two TERMS envelopes drop; red seals thump on (TERMS NOT DISCLOSED); they retire; ISOMORPHIC
//                        (DESIGNS) and PARTNER (DEVELOPS) blocks fly in; a molecule pops out of ISOMORPHIC and hops
//                        across to the partner.
//  S20 Plinth  (ink)   — a WHAT INVESTORS ARE BUYING plinth lands, OUR VIEW prints; a RESULT trophy lands on it; a crane
//                        lowers the IsoDDE engine (the S9 engine, same rotor + name) and knocks the trophy away.
//  S21 Lever   (paper) — a lever on an ODDS A DRUG SUCCEEDS fulcrum; the molecule flies onto its right end; on "raise
//                        the" an AI weight drops on the left end and tips the molecule up; UNPROVEN drops in front.
// Claim limits: J&J/MSD terms NOT DISCLOSED; no success-rate number anywhere.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { label } from "./inovio";
import { Print } from "./ryb1b";
import { useP3, useZ } from "./camera";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_INK, G_STONE, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, shadow } from "./summit1";
import { Rotor } from "./iso2";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });

/** a small ball-and-stick molecule, drawn centred on (x, y) */
export const Molecule: React.FC<{ x: number; y: number; s?: number; rot?: number; core?: string; id?: string; atom?: string }> = ({ x, y, s = 1, rot = 0, core, id = "m", atom }) => (
  <svg width={200} height={150} viewBox="-100 -75 200 150" style={{ ...abs(x - 100, y - 75), transform: `scale(${s}) rotate(${rot}deg)`, overflow: "visible" }}>
    <defs>
      <radialGradient id={`molR${id}`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff7a80" /><stop offset="1" stopColor="#b3101a" /></radialGradient>
      <radialGradient id={`molG${id}`} cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#8a8a8a" /><stop offset="1" stopColor="#262626" /></radialGradient>
    </defs>
    <g stroke={atom ? "#bdbdbd" : "#555"} strokeWidth={10} strokeLinecap="round">
      <line x1={0} y1={0} x2={-62} y2={-34} /><line x1={0} y1={0} x2={60} y2={-38} /><line x1={0} y1={0} x2={8} y2={52} /><line x1={60} y1={-38} x2={84} y2={14} />
    </g>
    <circle cx={-62} cy={-34} r={22} fill={atom ?? `url(#molG${id})`} /><circle cx={60} cy={-38} r={22} fill={atom ?? `url(#molG${id})`} />
    <circle cx={8} cy={52} r={20} fill={atom ?? `url(#molG${id})`} /><circle cx={84} cy={14} r={16} fill={atom ?? `url(#molG${id})`} />
    <circle cx={0} cy={0} r={32} fill={core ?? `url(#molR${id})`} />
  </svg>
);

// ══════════════════════════════════════════════════════════════════════════
// S18 (red) — "Johnson and Johnson signed in January 2026, and MSD on November 19th, two days after the raise."
// Settled: MSD (NOV 19) beside the RAISE post (NOV 17), 2 DAYS between them (hero) / J&J (JAN 2026).
// ══════════════════════════════════════════════════════════════════════════
export const DATED = { floor: 820, railY: 850, railW: 1500, bw: 300, bh: 260, jx: 520, mx: 1480, px: 1120, postH: 300 };

export const Dated: React.FC<Win & { jj: Cued; msd: Cued; days: Cued }> = ({ from, to, jj, msd, days }) => {
  const ms = useMs();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tJ = at(jj, 117640, from);
  const tM = at(msd, 121250, from, tJ + 1500);
  const tD = at(days, 123150, from, tM + 800);
  if (ms < from || ms > to + 320) return null;

  const J = drop(tJ, 600, 400);
  const M = drop(tM - 360, 700, 360);
  const post = ms < tD ? 0 : sp(tD, 10, 170, 0.7);
  const block = (x: number, name: string, date: string, D: { on: boolean; dy: number; sx: number; sy: number }) =>
    D.on ? (
      <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${x}px ${DATED.floor}px`, transform: `${z(20)}translateY(${D.dy}px) scale(${D.sx}, ${D.sy})` }}>
        <div style={shadow(x, DATED.floor + 4, DATED.bw * 1.1, 0.4)} />
        <Puck x={x} y={DATED.floor - DATED.bh / 2} w={DATED.bw} h={DATED.bh} d={180} r={40} front={G_WHITE} side="#8f8f8f">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
            <div style={label(COLORS.ink, 76)}>{name}</div>
            <div style={label(COLORS.ink, 26)}>{date}</div>
          </div>
        </Puck>
      </div>
    ) : null;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      <Puck x={960} y={DATED.railY} w={DATED.railW} h={60} d={160} r={20} front={G_INK} side="#151515">
        <div style={{ position: "relative", width: DATED.railW, height: 60 }}>
          {ms >= tD ? (
            <div style={{ ...abs((DATED.px + DATED.mx - DATED.bw / 2) / 2 - (960 - DATED.railW / 2) - 100, 12), width: 200, display: "flex", justifyContent: "center" }}>
              <Print t={tD + 200}><div style={label(COLORS.paper, 28)}>2 DAYS</div></Print>
            </div>
          ) : null}
        </div>
      </Puck>
      {block(DATED.jx, "J&J", "JAN 2026", J)}
      {block(DATED.mx, "MSD", "NOV 19", M)}
      {/* the raise: a post springs up from the rail just before MSD, its plate reading $5B RAISE · NOV 17 */}
      {post > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${DATED.px}px ${DATED.floor}px`, transform: `${z(30)}scale(${post})` }}>
          <Puck x={DATED.px} y={DATED.floor - DATED.postH / 2} w={24} h={DATED.postH} d={24} r={12} front={G_INK} side="#151515" />
          <Puck x={DATED.px} y={DATED.floor - DATED.postH - 40} w={250} h={96} d={40} r={24} front={G_INK} side="#151515">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <div style={label(COLORS.paper, 32)}>$5B RAISE</div>
              <div style={label("rgba(255,255,255,0.7)", 22)}>NOV 17</div>
            </div>
          </Puck>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S19 (paper) — "Neither disclosed terms. In both, Isomorphic designs the molecules, and the partner develops them."
// Settled: the molecule on the PARTNER block (hero) / ISOMORPHIC · DESIGNS / PARTNER · DEVELOPS.
// ══════════════════════════════════════════════════════════════════════════
export const HAND = { floor: 820, ex: [700, 1220], ew: 400, eh: 250, ey: 520, ix: 560, px: 1360, bw: 400, bh: 300, molDy: 80 };

export const Handoff: React.FC<Win & { env: Cued; seal: Cued; out: Cued; blocks: Cued; pop: Cued; hop: Cued }> = ({ from, to, env, seal, out, blocks, pop, hop }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tE = at(env, 125000, from);
  const tS = at(seal, 125810, from, tE + 500);
  const tO = at(out, 126800, from, tS + 600);
  const tB = at(blocks, 127566, from, tO + 500);
  const tP = at(pop, 128190, from, tB + 600);
  const tH = at(hop, 129860, from, tP + 800);
  if (ms < from || ms > to + 320) return null;

  const gone = EASE(k(tO, 400));
  const top = HAND.floor - HAND.bh;
  const popP = ms < tP ? 0 : sp(tP, 10, 170, 0.7);
  const hopP = EASE(k(tH, 600));
  const mx = lerp(HAND.ix, HAND.px, hopP);
  const my = top - HAND.molDy + 60 * (1 - Math.min(1, popP)) - 280 * Math.sin(Math.PI * hopP);
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the two terms envelopes: drop, get sealed, then fly back into depth (retired) */}
      {gone < 1
        ? HAND.ex.map((x, i) => {
            const D = drop(tE + i * 140, 600, 400);
            const s = ms < tS + i * 140 ? 0 : sp(tS + i * 140, 9, 220, 0.6);
            if (!D.on) return null;
            return (
              <div key={i} style={{ position: "absolute", inset: 0, ...p3, opacity: 1 - clamp01((gone - 0.5) / 0.5),
                transformOrigin: `${x}px ${HAND.ey + HAND.eh / 2}px`, transform: `translateZ(${-1500 * gone}px) translateY(${D.dy}px) scale(${D.sx}, ${D.sy})` }}>
                <Puck x={x} y={HAND.ey} w={HAND.ew} h={HAND.eh} d={30} r={18} front={G_WHITE} side="#9a9a9a" clip>
                  <svg width={HAND.ew} height={HAND.eh} style={{ position: "absolute", inset: 0 }}>
                    <path d={`M0 0 L${HAND.ew / 2} ${HAND.eh * 0.55} L${HAND.ew} 0`} fill="none" stroke="#bdbdbd" strokeWidth={4} />
                  </svg>
                  <div style={{ position: "absolute", left: 0, right: 0, top: HAND.eh * 0.62, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                    <div style={label(COLORS.ink, 34)}>{i === 0 ? "J&J TERMS" : "MSD TERMS"}</div>
                    {s > 0 ? <div style={label(COLORS.accent, 18)}>NOT DISCLOSED</div> : null}
                  </div>
                </Puck>
                {s > 0 ? (
                  <div style={{ ...abs(x - 36, HAND.ey - HAND.eh / 2 + HAND.eh * 0.55 - 36), width: 72, height: 72, borderRadius: "50%",
                    background: "radial-gradient(circle at 35% 30%, #ff6a72, #b3101a)", transform: `${z(30)}scale(${lerp(1.8, 1, Math.min(1, s))})`, boxShadow: "0 4px 10px rgba(0,0,0,0.3)" }} />
                ) : null}
              </div>
            );
          })
        : null}

      {/* the two blocks fly in from depth (one action): ISOMORPHIC designs · PARTNER develops */}
      {[HAND.ix, HAND.px].map((x, i) => {
        const p = EASE(k(tB + i * 150, 450));
        if (p <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", inset: 0, ...p3, transform: `translateZ(${lerp(-1600, 0, p)}px)` }}>
            <div style={shadow(x, HAND.floor + 4, HAND.bw * 1.1, 0.25 * p)} />
            <Puck x={x} y={HAND.floor - HAND.bh / 2} w={HAND.bw} h={HAND.bh} d={200} r={44} front={i === 0 ? G_INK : G_STONE} side={i === 0 ? "#151515" : "#8a8a8a"}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={label(i === 0 ? COLORS.paper : COLORS.ink, 46)}>{i === 0 ? "ISOMORPHIC" : "PARTNER"}</div>
                {i === 1 ? <div style={label(COLORS.ink, 22)}>J&J · MSD</div> : null}
                <div style={label(i === 0 ? "rgba(255,255,255,0.7)" : COLORS.accent, 28)}>{i === 0 ? "DESIGNS" : "DEVELOPS"}</div>
              </div>
            </Puck>
          </div>
        );
      })}

      {/* the molecule: pops up out of ISOMORPHIC, then hops across to the partner */}
      {popP > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(140) || undefined }}>
          <Molecule x={mx} y={my} s={Math.min(1.08, popP)} rot={-25 * hopP} />
        </div>
      ) : null}
      {ms >= tH + 600 ? <Scatter x={HAND.px} y={top} t={tH + 600} seed={61} n={5} color={COLORS.accent} zz={150} /> : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S20 (ink §bet) — "What are investors buying, then? In our view, not a result. An engine."
// Settled: the IsoDDE engine standing on the plinth (hero) / WHAT INVESTORS ARE BUYING · OUR VIEW / the crane cable.
// ══════════════════════════════════════════════════════════════════════════
export const PLIN = { x: 960, top: 700, w: 660, h: 230, ew: 400, eh: 380, rotorR: 100 };

export const Plinth: React.FC<Win & { plinth: Cued; view: Cued; trophy: Cued; engine: Cued }> = ({ from, to, plinth, view, trophy, engine }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tPl = at(plinth, 132060, from);
  const tV = at(view, 133660, from, tPl + 600);
  const tT = at(trophy, 134860, from, tV + 500);
  const tE = at(engine, 135450, from, tT + 300);
  if (ms < from || ms > to + 320) return null;

  const P = drop(tPl - 360, 700, 360);
  const T = drop(tT - 450, 700, 360);
  const eStart = tE - 550; //                              the crane leads the voice so the engine lands ON "engine"
  const e = ms < eStart ? 0 : sp(eStart, 13, 120, 0.9);
  const ey = lerp(-1000, 0, e);
  const knock = clamp01((e - 0.55) / 0.35); //             the engine's descent knocks the trophy back into depth (rides it)
  const eTop = PLIN.top - PLIN.eh;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {P.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${PLIN.x}px ${PLIN.top + PLIN.h}px`, transform: `translateY(${P.dy}px) scale(${P.sx}, ${P.sy})` }}>
          <Puck x={PLIN.x} y={PLIN.top + PLIN.h / 2} w={PLIN.w} h={PLIN.h} d={260} r={30} front={G_STONE} side="#7d7d7d">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={label(COLORS.ink, 32)}>WHAT INVESTORS ARE BUYING</div>
              <div style={{ height: 34 }}>{ms >= tV ? <Print t={tV}><div style={label(COLORS.accent, 30)}>OUR VIEW</div></Print> : null}</div>
            </div>
          </Puck>
        </div>
      ) : null}

      {/* the RESULT trophy */}
      {T.on && knock < 1 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, opacity: 1 - knock, transformOrigin: `${PLIN.x}px ${PLIN.top}px`,
          transform: `${z(60)}translateZ(${-1400 * knock}px) translateX(${260 * knock}px) translateY(${T.dy}px) scale(${T.sx}, ${T.sy})` }}>
          <svg width={240} height={250} viewBox="0 0 240 250" style={{ ...abs(PLIN.x - 120, PLIN.top - 250) }}>
            <defs><linearGradient id="troph" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#a9a9a9" /></linearGradient></defs>
            <path d="M40 10 H200 V60 Q200 140 120 150 Q40 140 40 60 Z" fill="url(#troph)" />
            <path d="M40 30 Q0 30 6 70 Q12 100 48 104" fill="none" stroke="#bdbdbd" strokeWidth={12} />
            <path d="M200 30 Q240 30 234 70 Q228 100 192 104" fill="none" stroke="#bdbdbd" strokeWidth={12} />
            <rect x={104} y={148} width={32} height={40} fill="#bdbdbd" />
            <rect x={50} y={186} width={140} height={60} rx={12} fill="#e9e9e9" />
          </svg>
          <div style={{ ...abs(PLIN.x - 70, PLIN.top - 60), width: 140, textAlign: "center", ...label(COLORS.ink, 26) }}>RESULT</div>
        </div>
      ) : null}

      {/* the crane: a cable from above the frame lowers the IsoDDE engine (S9's housing, rotor and name) onto the plinth */}
      {e > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: `${z(40)}translateY(${ey}px)` }}>
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <line x1={PLIN.x} y1={-1400} x2={PLIN.x} y2={eTop - 40} stroke="#bdbdbd" strokeWidth={6} />
            <path d={`M${PLIN.x - 40} ${eTop} Q ${PLIN.x - 40} ${eTop - 50} ${PLIN.x} ${eTop - 50} Q ${PLIN.x + 40} ${eTop - 50} ${PLIN.x + 40} ${eTop}`}
              fill="none" stroke="#d9d9d9" strokeWidth={10} strokeLinecap="round" />
          </svg>
          <div style={shadow(PLIN.x, PLIN.top + 4, PLIN.ew, 0.4 * e)} />
          <Puck x={PLIN.x} y={PLIN.top - PLIN.eh / 2} w={PLIN.ew} h={PLIN.eh} d={160} r={56} front={G_WHITE} side="#8f8f8f">
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 34, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <div style={label(COLORS.ink, 34)}>ISODDE</div>
              <div style={label(COLORS.grayText, 18)}>DESIGN ENGINE</div>
            </div>
          </Puck>
          <div style={{ position: "absolute", inset: 0, transform: "translateZ(82px)" }}>
            <Rotor x={PLIN.x} y={PLIN.top - PLIN.eh / 2 - 50} r={PLIN.rotorR} rot={0} />
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S21 (paper) — "The bet is that AI can help design better molecules, faster, and raise the odds that a drug
// succeeds. That is still unproven."
// Settled: the lever tipped, molecule end up (hero) / the AI weight / UNPROVEN in front.
// ══════════════════════════════════════════════════════════════════════════
export const LEV = { px: 960, py: 480, beamW: 1000, beamH: 50, end: 440, fw: 280, fh: 270, tilt: -11, aiW: 200, aiH: 150, plateY: 820 };

export const Lever: React.FC<Win & { bet: Cued; mol: Cued; raise: Cued; unproven: Cued }> = ({ from, to, bet, mol, raise, unproven }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tB = at(bet, 136920, from);
  const tM = at(mol, 138700, from, tB + 700);
  const tR = at(raise, 140470, from, tM + 800);
  const tU = at(unproven, 143740, from, tR + 1300);
  if (ms < from || ms > to + 320) return null;

  const L = drop(tB, 600, 400); //                         fulcrum + beam land as one piece
  const m = EASE(k(tM, 500)); //                           the molecule flies onto the right end from depth
  const A = drop(tR - 360, 700, 360); //                   the AI weight drops on the left end…
  const tip = ms < tR ? 0 : sp(tR, 9, 140, 0.8); //       …and the beam tips, molecule end up
  const U = drop(tU - 360, 700, 360);
  const beamTop = LEV.py - LEV.beamH / 2;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {L.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${LEV.px}px ${LEV.py + LEV.fh}px`, transform: `translateY(${L.dy}px) scale(${L.sx}, ${L.sy})` }}>
          <div style={shadow(LEV.px, LEV.py + LEV.fh + 4, LEV.fw * 1.3, 0.22)} />
          <Puck x={LEV.px} y={LEV.py + LEV.fh / 2} w={LEV.fw} h={LEV.fh} d={200} r={36} front={G_INK} side="#151515">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, paddingTop: 20 }}>
              <div style={label(COLORS.paper, 30)}>ODDS A DRUG</div>
              <div style={label(COLORS.paper, 30)}>SUCCEEDS</div>
            </div>
          </Puck>
          {/* the beam and everything riding it rotate about the pivot */}
          <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${LEV.px}px ${LEV.py}px`, transform: `${z(110)}rotate(${LEV.tilt * tip}deg)` }}>
            <Puck x={LEV.px} y={LEV.py} w={LEV.beamW} h={LEV.beamH} d={90} r={25} front={G_STONE} side="#8a8a8a" />
            <div style={{ ...abs(LEV.px - 22, LEV.py - 22), width: 44, height: 44, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #ff6a72, #b3101a)", transform: "translateZ(50px)" }} />
            {m > 0 ? (
              <div style={{ position: "absolute", inset: 0, ...p3, transform: `translateZ(${lerp(-1400, 40, m)}px)` }}>
                <Molecule x={LEV.px + LEV.end} y={beamTop - 72} s={1} />
              </div>
            ) : null}
            {A.on ? (
              <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${LEV.px - LEV.end}px ${beamTop}px`, transform: `translateZ(40px) translateY(${A.dy}px) scale(${A.sx}, ${A.sy})` }}>
                <Puck x={LEV.px - LEV.end} y={beamTop - LEV.aiH / 2} w={LEV.aiW} h={LEV.aiH} d={140} r={30} front={G_INK} side="#151515">
                  <div style={label(COLORS.paper, 72)}>AI</div>
                </Puck>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}

      {/* UNPROVEN: a red plate drops straight down in front of the fulcrum's foot and stays level */}
      {U.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${LEV.px}px ${LEV.plateY + 55}px`, transform: `${z(160)}translateY(${U.dy}px) scale(${U.sx}, ${U.sy})` }}>
          <Puck x={LEV.px} y={LEV.plateY} w={480} h={110} d={60} r={28} front={G_RED} side="#9e1119">
            <div style={label(COLORS.paper, 56)}>UNPROVEN</div>
          </Puck>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
