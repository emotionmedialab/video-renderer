// ─────────────────────────────────────────────────────────────────────────
// KIT · spr4 — Sanofi pipeline reset REEL (9:16), chunk 4, 2026-12-15. House style 11-16.
//  S11 piece (red)   "The biggest outside piece is already agreed. In November, Sanofi agreed to buy Insmed for about $41 billion,
//                     adding respiratory medicines to its immunology and rare disease work." → a board holds Immunology and Rare
//                     diseases with a socket between them; an Insmed piece arcs in and stops just short, hovering over it.
//  S12 locks (paper) "That deal has not closed. It still needs Insmed shareholders and regulators, and Sanofi expects completion in
//                     the first half of 2027." → under the hovering piece, two padlocks land with their shackles OPEN
//                     (Shareholders · Regulators); an "Expected H1 2027" tag drops.
//  S13 tower (ink)   "… a number Sanofi chose for itself. Today it counts 14 Phase III programs … ambition for 2030 is 20 to 25."
//                     → slabs stack one by one into a tower of 14, the count ticking with them; a red 20–25 band hovers above
//                     the tower top, with a gap (an ambition, not reached).
// On-screen limits (FACTS.md): "~$41bn" · "Agreed Nov 2026" · not closed (pending, never landed) · "Expected H1 2027" · 14 today ·
// 20–25 is a 2030 ambition.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, clamp01, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE_IO, fadeOut } from "./plusone";
import { line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_GREY, G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, WType } from "./summit1";
import { Centre, Shadow } from "./ab1";
import { Reg } from "./reg";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const GREY_TXT = "#5c5c5c";
const WHITE_SOFT = "rgba(255,255,255,0.86)";

/** the board: Immunology · socket · Rare diseases, on one slab (S11, and S12's callback) */
export const BOARD = { x: 540, y: 1480, w: 920, slabH: 70, dx: 325, pw: 230, ph: 170 };
const Board: React.FC<{ y?: number; cards?: boolean; w?: number }> = ({ y = BOARD.y, cards = true, w = BOARD.w }) => {
  const B = BOARD;
  const top = y - B.slabH / 2;
  return (
    <>
      <Shadow x={B.x} y={y + B.slabH / 2 + 10} w={w - 80} o={0.35} />
      <Puck x={B.x} y={y} w={w} h={B.slabH} d={120} r={26} front={G_WHITE} side="#8a8a8a" />
      {/* the socket: an open seat cut into the slab top */}
      <Puck x={B.x} y={top + 10} w={B.pw + 20} h={24} d={60} r={10} front={G_INK} side="#111" />
      {cards && [-1, 1].map((s) => (
        <Puck key={s} x={B.x + s * B.dx} y={top - B.ph / 2} w={B.pw} h={B.ph} d={100} r={30} front={G_WHITE} side="#8a8a8a">
          <div style={{ textAlign: "center" }}>{(s < 0 ? ["Immunology"] : ["Rare", "diseases"]).map((l) => <div key={l} style={line(30, COLORS.ink)}>{l}</div>)}</div>
        </Puck>
      ))}
    </>
  );
};
const Piece: React.FC<{ x: number; y: number; resp?: number }> = ({ x, y, resp }) => (
  <Puck x={x} y={y} w={BOARD.pw} h={BOARD.ph} d={100} r={30} front={G_INK} side="#111">
    <div style={{ textAlign: "center" }}>
      <div style={line(44, COLORS.paper)}>Insmed</div>
      {resp != null ? <div style={{ clipPath: `inset(0 ${100 - 100 * resp}% 0 0)` }}><div style={line(28, WHITE_SOFT)}>Respiratory</div></div> : null}
    </div>
  </Puck>
);

// ══════════════════════════════════════════════════════════════════════════
// S11 PIECE (red). Down the axis: figure → hovering Insmed piece → the board. Settled: the piece hovering over the socket (hero) ·
// "~$41bn / agreed Nov 2026".
// ══════════════════════════════════════════════════════════════════════════
export const PIECE_HOVER = 115; //                            gap between the piece's bottom and the socket: it has not landed
export const PIECE_CAM = { crane: { y: -50 } };
export const PieceHover: React.FC<Win & { outside: Cued; agreed: Cued; bn: Cued; resp: Cued }> = ({ from, to, outside, agreed, bn, resp }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const k = useK();
  const B = BOARD;
  const tOut = at(outside, 103890, from);
  const tAg = at(agreed, 104870, from, tOut + 700);
  const tBn = at(bn, 108730, from, tAg + 1500);
  const tResp = at(resp, 110445, from, tBn + 800);
  if (ms < from - 100 || ms > to + 320) return null;
  const rise = sp(from, 12, 120);
  const hoverY = B.y - B.slabH / 2 - B.ph / 2 - PIECE_HOVER;
  // the piece swings in from top-right on "outside piece", then on "agreed" arcs over to the socket and STOPS SHORT
  const enter = EASE_IO(k(tOut - 200, 600));
  const arc = EASE_IO(k(tAg - 250, 750));
  const settle = ms >= tAg + 500 ? sp(tAg + 500, 8, 200) : 0;
  const parkX = 860, parkY = 850;
  const px = lerp(lerp(1400, parkX, enter), B.x, arc);
  const py = lerp(lerp(-200, parkY, enter), hoverY, arc) - Math.sin(Math.PI * arc) * 160 + (ms >= tAg + 500 ? (1 - settle) * -18 : 0);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={540} cy={600} tx={960} ty={250}>
      <Centre y={520} z={z(30)}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
          <WType text="~$41bn" t={tBn} size={150} color={COLORS.paper} />
          <Print t={tBn + 300}><div style={line(46, WHITE_SOFT)}>Agreed Nov 2026</div></Print>
        </div>
      </Centre>
      </Reg>
      <Reg cx={540} cy={1250} tx={960} ty={660} s={1.05}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-600, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        <Board />
        {/* the piece's shadow on the socket: it hovers, it has not seated */}
        {arc > 0.6 ? <Shadow x={B.x} y={B.y - B.slabH / 2 + 2} w={300} o={0.6 * clamp01((arc - 0.6) / 0.4)} /> : null}
      </div>
      {ms >= tOut - 200 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(40) || undefined }}>
          <Piece x={px} y={py} resp={ms >= tResp ? EASE_IO(k(tResp, 380)) : undefined} />
        </div>
      ) : null}
      </Reg>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S12 LOCKS (paper). Down the axis: the piece hovering over its socket (callback, still labelled) → two open padlocks
// (Shareholders · Regulators) → the date tag. Settled: the open padlocks (hero) · piece over socket · "Expected H1 2027".
// ══════════════════════════════════════════════════════════════════════════
export const LOCK = { y: 1230, dx: 210, w: 330, h: 200, shackleW: 170, shackleH: 150, open: 60, tagY: 1500 };
export const LOCK_CAM = { push: { z: 80, y: 20 } };
const Padlock: React.FC<{ x: number; label: string; t: number; open: number }> = ({ x, label, t, open }) => {
  const L = LOCK;
  const bodyTop = L.y - L.h / 2;
  return (
    <>
      {/* the shackle: a U standing on the body; open = lifted while falling, snapped shut (legs inside the body) on landing */}
      <div style={{ ...abs(x - L.shackleW / 2, bodyTop - L.shackleH + 30 - open), width: L.shackleW, height: L.shackleH, boxSizing: "border-box",
        border: "26px solid #9aa0a3", borderBottom: "none", borderRadius: `${L.shackleW / 2}px ${L.shackleW / 2}px 0 0` }} />
      <Shadow x={x} y={L.y + L.h / 2 + 12} w={240} o={0.25} />
      <Puck x={x} y={L.y} w={L.w} h={L.h} d={90} r={34} front={G_INK} side="#111">
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 26, height: 40, borderRadius: 13, background: "#5a5a5a", margin: "0 auto 14px" }} />
          <Print t={t}><div style={line(36, COLORS.paper)}>{label}</div></Print>
        </div>
      </Puck>
    </>
  );
};
export const Locks: React.FC<Win & { notClosed: Cued; holders: Cued; regulators: Cued; expects: Cued }> = ({ from, to, notClosed, holders, regulators, expects }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const B = BOARD;
  const L = LOCK;
  const tNC = at(notClosed, 115400, from);
  const tSh = at(holders, 117360, from, tNC + 700);
  const tRg = at(regulators, 118280, from, tSh + 500);
  const tEx = at(expects, 119720, from, tRg + 700);
  if (ms < from - 100 || ms > to + 320) return null;
  const rise = sp(from, 12, 120);
  const boardY = 760;
  const hoverY = boardY - B.slabH / 2 - B.ph / 2 - PIECE_HOVER;
  const locks = drop(tNC - 380, 900, 380);
  const shut = ms >= tNC ? Math.min(1, sp(tNC, 9, 260)) : 0; // the shackles snap SHUT on landing: the deal is held, pending
  const swing = ms >= tEx - 300 ? sp(tEx - 300, 5, 90) : 0; // the date tag swings down on its strings and hangs straight
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={540} cy={700} tx={540} ty={540} s={0.8}>
      {/* callback: the same Insmed piece, still hovering over the same socket (K1: named on its face) */}
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-600, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        <Board y={boardY} />
        <Shadow x={B.x} y={boardY - B.slabH / 2 + 2} w={300} o={0.5} />
        <Piece x={B.x} y={hoverY} />
      </div>
      </Reg>
      <Reg cx={540} cy={1360} tx={1390} ty={560} s={0.93}>
      {ms >= tNC - 380 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(30)}translateY(${locks.dy}px)` }}>
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `540px ${L.y + L.h / 2}px`, transform: `scale(${locks.sx}, ${locks.sy})` }}>
            <Padlock x={540 - L.dx} label="Shareholders" t={tSh} open={L.open * (1 - shut)} />
            <Padlock x={540 + L.dx} label="Regulators" t={tRg} open={L.open * (1 - shut)} />
          </div>
        </div>
      ) : null}
      {ms >= tEx - 300 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(50) || undefined }}>
          <div style={{ position: "absolute", left: 0, top: L.y + L.h / 2, width: 1080, height: 400, transformOrigin: "540px 0px",
            transform: `rotate(${(1 - swing) * 70}deg)`, opacity: clamp01(swing * 5) }}>
            {/* two strings from the padlocks' inner corners to the tag's eyelet: the date hangs off both locks */}
            <svg width={1080} height={400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              {[-1, 1].map((s) => <line key={s} x1={540 + s * (L.dx - L.w / 2 + 30)} y1={0} x2={540} y2={L.tagY - L.y - L.h / 2 - 40} stroke="#8a8a8a" strokeWidth={4} />)}
            </svg>
            <div style={{ ...abs(540 - 230, L.tagY - L.y - L.h / 2 - 55), width: 460, height: 120, background: "#ffffff", border: `4px solid ${COLORS.ink}`,
              borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", gap: 14,
              boxShadow: "0 10px 18px rgba(0,0,0,0.14)" }}>
              <div style={{ ...abs(230 - 11, 10), width: 22, height: 22, borderRadius: 11, border: `4px solid ${COLORS.ink}`, boxSizing: "border-box" }} />
              <div style={{ display: "flex", gap: 14, alignItems: "baseline", marginTop: 18 }}>
                <div style={line(36, GREY_TXT)}>Expected</div><div style={line(52, COLORS.accent)}>H1 2027</div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
      <Scatter x={540} y={L.y + L.h / 2} t={tNC} seed={31} n={6} color="#bdbdbd" zz={80} />
      </Reg>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S13 TOWER (ink). Down the axis: figure → the 20–25 band hovering → the gap → the 14-slab tower → base.
// Settled: tower of 14 under the hovering band (hero) · "14 Phase III programs today" · the band's own label.
// ══════════════════════════════════════════════════════════════════════════
export const TOWER = { x: 540, base: 1660, w: 300, slab: 30, step: 38, n: 14 };
export const TOWER_CAM = { close: { z: 250, y: -170 }, wide: { z: -350, y: 0 } }; // open tight on the stack, pull back as the band drops (12-16)
export const Tower: React.FC<Win & { number: Cued; fourteen: Cued; ambition: Cued; year: Cued }> = ({ from, to, number, fourteen, ambition, year }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const T = TOWER;
  const tNum = at(number, 124930, from);
  const t14 = at(fourteen, 128540, from, tNum + 2500);
  const tAmb = at(ambition, 132430, from, t14 + 1500);
  const tYr = at(year, 133360, from, tAmb + 400);
  if (ms < from - 100 || ms > to + 320) return null;
  const rise = sp(from, 12, 120);
  // 14 slabs drop one after another from "number" so the 14th lands ON "14"
  const gap = (t14 - 150 - tNum) / (T.n - 1);
  const landed = Array.from({ length: T.n }, (_, i) => tNum + i * gap + 150);
  const count = landed.filter((t) => ms >= t).length;
  const slabY = (i: number) => T.base - T.slab / 2 - i * T.step - Math.floor(i / 5) * 14; // a thin gap after every 5th slab
  const y20 = slabY(19), y25 = slabY(24);
  const band = ms >= tAmb - 300 ? sp(tAmb - 300, 10, 120) : 0;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={540} cy={340} tx={620} ty={540} s={1.1}>
      <Centre y={300} z={z(30)}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          {count > 0 ? <div style={line(150, count >= T.n ? COLORS.paper : WHITE_SOFT)}>{count}</div> : null}
          <Print t={tNum + 150}><div style={line(44, WHITE_SOFT)}>Phase III today · core areas</div></Print>
        </div>
      </Centre>
      </Reg>
      <Reg cx={540} cy={1180} tx={1250} ty={530}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-600, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        <Shadow x={T.x} y={T.base + 30} w={T.w + 120} o={0.6} />
        <Puck x={T.x} y={T.base + 20} w={T.w + 120} h={40} d={90} r={20} front={G_GREY} side="#3d3d3d" />
        {Array.from({ length: T.n }, (_, i) => {
          const t = tNum + i * gap;
          if (ms < t) return null;
          const fall = clamp01((ms - t) / 150);
          return <Puck key={i} x={T.x} y={slabY(i) - (1 - fall * fall) * 500} w={T.w} h={T.slab} d={110} r={10} front={G_WHITE} side="#7f7f7f" />;
        })}
      </div>
      {/* the ambition: a red band from slab 20 to slab 25, hovering above the tower top with a clear gap */}
      {ms >= tAmb - 300 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(20)}translateY(${(1 - Math.min(1, band)) * -700}px)` }}>
          <Shadow x={T.x} y={slabY(T.n - 1) - 4} w={T.w - 20} o={0.55} />
          <Puck x={T.x} y={(y20 + y25) / 2} w={T.w + 160} h={y20 - y25 + T.slab} d={70} r={24} front={G_RED} side="#7c0d14">
            <div style={{ textAlign: "center" }}>
              <div style={line(76, COLORS.paper)}>20–25</div>
              <Print t={tYr}><div style={line(44, WHITE_SOFT)}>2030 ambition</div></Print>
            </div>
          </Puck>
        </div>
      ) : null}
      </Reg>
    </AbsoluteFill>
  );
};
