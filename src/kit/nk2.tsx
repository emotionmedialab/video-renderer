// ─────────────────────────────────────────────────────────────────────────
// KIT · nk2 — Novartis Khondaya REEL (9:16), chunk 2, 2026-12-19. House style 11-16 (MOTION-RULES §0).
//  S4 (paper) "The drug is Novartis's Khondaya. It reduces B cells by blocking a protein they need to survive." → the red
//             Khondaya cap flies in from depth and hovers; a B cell rises with its receptor cup; on "blocking" the cap drops
//             and seats on the cup; on "protein" a protein ball falls at the cup, hits the cap and ricochets out of frame;
//             on "need" the cell sinks and greys: "fewer B cells".
//  S5–S7 moved to nk4 (rebuilt on Nel's watch notes).
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, type Cued, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { line } from "./inovio";
import { Scatter, useSpringX } from "./v2style";
import { Puck } from "./argenx1v2b";
import { G_RED } from "./summit1";
import { LineDrop } from "./jnjtype";
import { Centre, Shadow } from "./nk1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });

// ══════════════════════════════════════════════════════════════════════════
// S4 — THE B CELL. Cell centre (540, 1150) R 250; receptor cup on top (y 900); the cap hovers at y 560, seats at y 868.
// ══════════════════════════════════════════════════════════════════════════
export const CELL = { cx: 540, cy: 980, R: 250, cupY: 730, capHover: 440, capSeat: 722, capW: 280, capH: 104 };
export const CELL_CAM = { crane: { y: -120, z: 0 } };

export const BCell: React.FC<Win & { drug: Cued; novartis: Cued; name: Cued; bcells: Cued; blocking: Cued; protein: Cued; need: Cued }> = ({
  from, to, drug, novartis, name, bcells, blocking, protein, need,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const C = CELL;
  const tD = at(drug, 10720, from) - 300; //            the cap flies in from depth by "drug"
  const tN = at(novartis, 11110, from, tD + 300); //    "Novartis · ianalumab-bdux"
  const tK = at(name, 11900, from, tN + 300); //        the name prints on the cap
  const tB = at(bcells, 13760, from, tK + 600) - 350; //the cell rises by "B cells"
  const tBl = at(blocking, 14550, from, tB + 600); //   the cap drops and seats
  const tP = at(protein, 15260, from, tBl + 500); //    the protein ball falls, hits, ricochets
  const tS = at(need, 16020, from, tP + 600); //        the cell sinks + greys; "fewer B cells"
  if (ms > to + 320) return null;
  const capIn = ms < tD ? 0 : Math.min(1.06, sp(tD, 12, 140, 0.7));
  const seatFall = 300;
  const sf = clamp01((ms - tBl) / seatFall);
  const sq = ms < tBl + seatFall ? 0 : 1 - sp(tBl + seatFall, 6, 210, 0.6); // squash at the seat, settles (M2b)
  const capY = lerp(C.capHover, C.capSeat, sf * sf);
  const cellIn = ms < tB ? 0 : Math.min(1.05, sp(tB, 11, 150, 0.7));
  const sink = ms < tS ? 0 : sp(tS, 12, 120, 0.8);
  const retireN = clamp01((ms - tBl) / 300); //         the maker line retires once the cap acts (F4)
  // protein ball: falls from top right toward the cup, meets the cap's top at tP+420, then ricochets up-right and out
  const hitT = tP + 420;
  const ballXY = (): [number, number] | null => {
    if (ms < tP) return null;
    if (ms < hitT) { const k = (ms - tP) / 420; return [lerp(900, 600, k), lerp(120, C.capSeat - C.capH / 2 - 46, k * k)]; }
    const k = (ms - hitT) / 700; if (k > 1) return null;
    return [lerp(600, 1260, k), C.capSeat - C.capH / 2 - 46 - 520 * Math.sin(Math.PI * 0.5 * k) + 260 * k * k];
  };
  const ball = ballXY();
  const grey = sink;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ opacity: 1 - retireN }}><Centre y={1420}><LineDrop text="Novartis · ianalumab-bdux" t={tN} size={50} color={COLORS.ink} /></Centre></div>
      {cellIn > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${C.cx}px ${C.cy + C.R}px`, transform: `translateY(${lerp(1000, 0, Math.min(1, cellIn)) + 90 * sink}px)` }}>
          <Shadow x={C.cx} y={C.cy + C.R - 10} w={430} o={0.5} />
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <defs>
              <radialGradient id="nkCell" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor={grey > 0.5 ? "#f2f2f2" : "#ffffff"} /><stop offset="0.65" stopColor={grey > 0.5 ? "#c9c9c9" : "#bcbcbc"} /><stop offset="1" stopColor={grey > 0.5 ? "#a9a9a9" : "#7d7d7d"} /></radialGradient>
              <linearGradient id="nkCup" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5a5a5a" /><stop offset="1" stopColor="#1e1e1e" /></linearGradient>
            </defs>
            {/* the receptor: a stem out of the cell and a cup on top */}
            <rect x={C.cx - 16} y={C.cupY + 30} width={32} height={C.cy - C.R - C.cupY - 10} rx={10} fill="url(#nkCup)" />
            <path d={`M ${C.cx - 172} ${C.cupY - 40} Q ${C.cx - 172} ${C.cupY + 40} ${C.cx} ${C.cupY + 42} Q ${C.cx + 172} ${C.cupY + 40} ${C.cx + 172} ${C.cupY - 40}`}
              fill="none" stroke="url(#nkCup)" strokeWidth={22} strokeLinecap="round" />
            <circle cx={C.cx} cy={C.cy} r={C.R} fill="url(#nkCell)" opacity={1 - 0.6 * grey} />
          </svg>
          <div style={{ ...abs(C.cx - 200, C.cy - 40), width: 400, textAlign: "center", ...line(72, COLORS.ink) }}>B cell</div>
        </div>
      ) : null}
      {capIn > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: `${z(lerp(-2400, 0, Math.min(1, capIn)))}translateY(${(capY - C.capHover) + 90 * sink}px)` }}>
          <div style={{ position: "absolute", inset: 0, transformOrigin: `${C.cx}px ${C.capHover + C.capH / 2}px`, transform: `scale(${1 + 0.12 * sq}, ${1 - 0.16 * sq})`,
            ...p3, opacity: 1 }}>
            <Puck x={C.cx} y={C.capHover} w={C.capW} h={C.capH} d={44} r={C.capH / 2} front={G_RED} side="#9e1119">
              <div style={{ ...line(48, COLORS.paper), opacity: clamp01((ms - tK) / 200) }}>Khondaya</div>
            </Puck>
          </div>
        </div>
      ) : null}
      {ball ? (
        <div style={{ ...abs(ball[0] - 46, ball[1] - 46), width: 92, height: 92, borderRadius: "50%", transform: z(60) || undefined,
          background: "radial-gradient(circle at 35% 30%, #8a8a8a, #3a3a3a 70%, #1c1c1c)" }} />
      ) : null}
      <Scatter x={C.cx} y={C.capSeat + C.capH / 2} t={tBl + seatFall} seed={11} color={COLORS.ink} />
      <Scatter x={600} y={C.capSeat - C.capH / 2 - 10} t={hitT} seed={12} color={COLORS.accent} />
      <Centre y={1420}><LineDrop text="Blocks a protein B cells need" t={tP} size={50} color={COLORS.ink} /></Centre>
      <Centre y={1510}><LineDrop text="→ fewer B cells" t={tS} size={58} color={COLORS.accent} /></Centre>
    </AbsoluteFill>
  );
};

