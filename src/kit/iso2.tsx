// ─────────────────────────────────────────────────────────────────────────
// KIT · iso2 — Isomorphic Labs long-form, chunk 2 (0:31–1:00, "The money" continued).
//  S6 Track     (ink)   — the three rounds stand along a receding track painted with 20 month ticks; on "under"
//                         the camera flies down it to the last round; the red $7.7B · BY OUR MATH plate lands.
//  S7 CoLead    (red)   — a CO-LED bracket springs up; GREENOAKS and SEQUOIA chips drop into its sockets; the a16z
//                         chip swings in from the right carrying NEW INVESTOR.
//  S8 Backers   (ink)   — ALPHABET and every existing backer drop onto the SERIES C tray; a VALUATION plate lands
//                         and its figure field flips to NOT DISCLOSED.
//  S9 Engine    (paper) — the IsoDDE engine assembles and its rotor turns once; a globe rises; a conveyor runs out
//                         to a shut HUMAN TRIALS door; red candidate capsules ride it and stop at the threshold.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { label, line } from "./inovio";
import { Print } from "./ryb1b";
import { camPoseAt, useP3, useZ, type CamKey } from "./camera";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_INK, G_STONE, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, shadow } from "./summit1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });

// ══════════════════════════════════════════════════════════════════════════
// S6 (ink) — "Three outside rounds in under 20 months. By our math, $7.7 billion."
// Settled: the red $7.7B plate (hero) / the $5B column behind it / the month-ticked track.
// ══════════════════════════════════════════════════════════════════════════
export const TRACK = { floor: 830, w: 700, len: 2700, seg: 270, perB: 70, colW: 220, flyZ: 1950, plateZ: 1830, plateY: 300,
  cols: [{ x: 620, z: 420, v: 0.6, fig: "$600M" }, { x: 1300, z: 1300, v: 2.1, fig: "$2.1B" }, { x: 960, z: 2280, v: 5, fig: "$5B" }] };
export const TRACK_CAM = (from: number, fly: number): CamKey[] => [{ at: from, dur: 0, y: -40 }, { at: fly, dur: 1700, y: -40, z: TRACK.flyZ }];

export const Track: React.FC<Win & { three: Cued; under: Cued; total: Cued; cam: CamKey[] }> = ({ from, to, three, under, total, cam }) => {
  const ms = useMs();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tTh = at(three, 31650, from);
  const tU = at(under, 33120, from, tTh + 800);
  const tTo = at(total, 35980, from, tU + 1700);
  if (ms < from || ms > to + 320) return null;
  const camZ = camPoseAt(cam, ms).z;
  const near = (z: number) => camZ - z > 450;  //   passed the camera: unmount (CSS 3D renders inside-out past it)

  const nSeg = Math.ceil(TRACK.len / TRACK.seg);
  const P = drop(tTo - 380, 900, 380);
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the track: floor segments receding into -z, each painted with its month ticks (20 in all) */}
      {Array.from({ length: nSeg }, (_, i) => {
        const z0 = i * TRACK.seg;
        if (near(z0 + TRACK.seg)) return null;
        const ticks = Array.from({ length: 20 }, (_, m) => (m + 1) * (TRACK.len / 21)).filter((tz) => tz >= z0 && tz < z0 + TRACK.seg);
        return (
          <div key={i} style={{ ...abs(960 - TRACK.w / 2, TRACK.floor), width: TRACK.w, height: TRACK.seg, transformOrigin: "50% 0",
            transform: `translateZ(${-z0}px) rotateX(-90deg)`, background: "linear-gradient(90deg, #1a1a1a 0%, #2b2b2b 50%, #1a1a1a 100%)" }}>
            {ticks.map((tz, j) => (
              <div key={j} style={{ ...abs(TRACK.w / 2 - 150, tz - z0 - 5), width: 300, height: 10, borderRadius: 5, background: "#d9d9d9" }} />
            ))}
          </div>
        );
      })}
      {/* the three rounds pop up along it (uniform scale from the base: one action, staggered) */}
      {TRACK.cols.map((c, i) => {
        if (near(c.z)) return null;
        const s = ms < tTh + i * 140 ? 0 : sp(tTh + i * 140, 11, 170);
        if (s <= 0) return null;
        const h = c.v * TRACK.perB;
        return (
          <div key={i} style={{ position: "absolute", inset: 0, ...p3, transform: `translateZ(${-c.z}px)` }}>
            <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${c.x}px ${TRACK.floor}px`, transform: `scale(${s})` }}>
              <Puck x={c.x} y={TRACK.floor - h / 2} w={TRACK.colW} h={h} d={80} r={Math.min(36, h / 2)} front={G_STONE} side="#7d7d7d">
                {h > 120 ? <div style={line(70, COLORS.ink)}>{c.fig}</div> : null}
              </Puck>
              {h <= 120 ? <div style={{ ...abs(c.x - 160, TRACK.floor - h - 92), width: 320, display: "flex", justifyContent: "center" }}><div style={line(64, COLORS.paper)}>{c.fig}</div></div> : null}
            </div>
          </div>
        );
      })}
      {/* the total: a red plate drops in just in front of the last round */}
      {P.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: `translateZ(${-TRACK.plateZ}px)` }}>
          <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `960px ${TRACK.plateY + 120}px`, transform: `translateY(${P.dy}px) scale(${P.sx}, ${P.sy})` }}>
            <Puck x={960} y={TRACK.plateY} w={760} h={240} d={60} r={44} front={G_RED} side="#8f0e15">
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={line(124, COLORS.paper)}>$7.7B</div>
                <div style={label(COLORS.paper, 30)}>3 ROUNDS · BY OUR MATH</div>
              </div>
            </Puck>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ── a chip: a round white token with a name on its face ──
export const Chip: React.FC<{ x: number; y: number; r: number; name: string; sub?: string; tone?: "white" | "ink" }> = ({ x, y, r, name, sub, tone = "white" }) => (
  <Puck x={x} y={y} w={r * 2} h={r * 2} d={36} r="50%" front={tone === "white" ? G_WHITE : G_INK} side={tone === "white" ? "#8f8f8f" : "#151515"}>
    <div style={{ width: r * 1.7, height: r * 1.7, borderRadius: "50%", border: `${Math.max(3, r * 0.04)}px dashed ${tone === "white" ? "rgba(0,0,0,0.18)" : "rgba(255,255,255,0.25)"}`,
      boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, textAlign: "center" }}>
      <div style={{ ...label(tone === "white" ? COLORS.ink : COLORS.paper, r * 0.2), lineHeight: 1.1, whiteSpace: "pre-line" }}>{name}</div>
      {sub ? <div style={label(tone === "white" ? COLORS.grayText : "#bbb", r * 0.13)}>{sub}</div> : null}
    </div>
  </Puck>
);

// ══════════════════════════════════════════════════════════════════════════
// S7 (red) — "The new round was co-led by Greenoaks and Sequoia Capital. Andreessen Horowitz came in new."
// Settled: the CO-LED bracket holding GREENOAKS + SEQUOIA (hero) / the a16z chip with NEW INVESTOR.
// ══════════════════════════════════════════════════════════════════════════
export const COLEAD = { bx: 800, by: 760, bw: 860, bh: 120, sock: [590, 1010], chipY: 560, r: 165, ax: 1540, ay: 560, ar: 150 };

export const CoLead: React.FC<Win & { bracket: Cued; g: Cued; s: Cued; a: Cued }> = ({ from, to, bracket, g, s, a }) => {
  const ms = useMs();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const tB = at(bracket, 38720, from);
  const tG = at(g, 39780, from, tB + 700);
  const tS = at(s, 40620, from, tG + 500);
  const tA = at(a, 41700, from, tS + 700);
  if (ms < from || ms > to + 320) return null;

  const rise = ms < tB ? 0 : sp(tB, 11, 160);
  const G = drop(tG - 380, 800, 380);
  const S = drop(tS - 380, 800, 380);
  // a16z swings in on an arc from off the right edge, spinning one whole turn so its face lands upright
  const SW = 700;
  const aP = clamp01((ms - (tA - SW)) / SW);
  const aE = EASE(aP);
  const ax = lerp(2300, COLEAD.ax, aE);
  const ay = COLEAD.ay - 260 * Math.sin(Math.PI * aE);
  const aSq = ms >= tA ? 1 - sp(tA, 7, 210, 0.6) : 0;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the bracket: an ink bar with two sockets, CO-LED on its face */}
      {rise > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: `translateY(${lerp(500, 0, rise)}px)` }}>
          <Puck x={COLEAD.bx} y={COLEAD.by} w={COLEAD.bw} h={COLEAD.bh} d={120} r={36} front={G_INK} side="#151515">
            <div style={label(COLORS.paper, 40)}>CO-LED</div>
          </Puck>
          {COLEAD.sock.map((x, i) => (
            <Puck key={i} x={x} y={COLEAD.by - COLEAD.bh / 2 - 14} w={200} h={28} d={120} r={14} front="#2a2a2a" side="#111" />
          ))}
        </div>
      ) : null}
      {[{ D: G, x: COLEAD.sock[0], n: "GREENOAKS", t: tG }, { D: S, x: COLEAD.sock[1], n: "SEQUOIA\nCAPITAL", t: tS }].map((c, i) =>
        c.D.on ? (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${c.x}px ${COLEAD.chipY + COLEAD.r}px`, transform: `${z(30)}translateY(${c.D.dy}px) scale(${c.D.sx}, ${c.D.sy})` }}>
              <Chip x={c.x} y={COLEAD.chipY} r={COLEAD.r} name={c.n} />
            </div>
            <Scatter x={c.x} y={COLEAD.chipY + COLEAD.r} t={c.t} seed={11 + i} n={6} color={COLORS.paper} zz={60} />
          </React.Fragment>
        ) : null,
      )}
      {aP > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${ax}px ${ay + COLEAD.ar}px`, transform: `${z(30)}scale(${1 + 0.16 * aSq}, ${1 - 0.2 * aSq})` }}>
          <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${ax}px ${ay}px`, transform: `rotateZ(${-360 * (1 - aE)}deg)` }}>
            <Chip x={ax} y={ay} r={COLEAD.ar} name="a16z" sub="ANDREESSEN HOROWITZ" tone="ink" />
          </div>
          {/* NEW INVESTOR: a white tab on the chip's base, riding the chip */}
          <div style={{ ...abs(ax - 130, ay + COLEAD.ar - 10), width: 260, display: "flex", justifyContent: "center", transform: z(26) || undefined, opacity: k(tA - 150, 150) }}>
            <div style={{ padding: "8px 22px", borderRadius: 22, background: COLORS.paper, boxShadow: "0 6px 14px rgba(0,0,0,0.3)" }}>
              <div style={label(COLORS.ink, 26)}>NEW INVESTOR</div>
            </div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S8 (ink) — "Alphabet, and every existing backer, invested again. The valuation was not disclosed."
// Settled: the VALUATION plate reading NOT DISCLOSED (hero) / the SERIES C tray with ALPHABET + the backers.
// ══════════════════════════════════════════════════════════════════════════
export const BACK = { trayX: 800, trayY: 580, trayW: 900, trayH: 150, alphaR: 140, smallR: 62, smallXs: [420, 510, 600, 1000, 1090, 1180],
  plateX: 1530, plateW: 520, plateH: 300, floor: 655 };

export const Backers: React.FC<Win & { alpha: Cued; every: Cued; again: Cued; val: Cued; not: Cued }> = ({ from, to, alpha, every, again, val, not }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const drop = useDropX();
  const tA = at(alpha, 44400, from);
  const tE = at(every, 44990, from, tA + 500);
  const tAg = at(again, 46220, from, tE + 800);
  const tV = at(val, 47510, from, tAg + 600);
  const tN = at(not, 48210, from, tV + 500);
  if (ms < from || ms > to + 320) return null;

  const trayTop = BACK.trayY - BACK.trayH / 2;
  const A = drop(tA - 360, 800, 360);
  const V = drop(tV - 380, 900, 380);
  const flip = EASE(k(tN, 460));
  const plateY = BACK.floor - BACK.plateH / 2;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the SERIES C tray, on stage from the scene's start */}
      <Puck x={BACK.trayX} y={BACK.trayY} w={BACK.trayW} h={BACK.trayH} d={200} r={40} front={G_STONE} side="#7d7d7d">
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={label(COLORS.ink, 40)}>SERIES C</div>
          <div style={{ height: 34 }}>{ms >= tAg ? <Print t={tAg}><div style={label(COLORS.grayText, 28)}>EVERY EXISTING BACKER · AGAIN</div></Print> : null}</div>
        </div>
      </Puck>
      {/* the existing backers: six small chips drop as one row (one action, 60ms apart) */}
      {BACK.smallXs.map((x, i) => {
        const D = drop(tE - 360 + i * 60, 700, 360);
        if (!D.on) return null;
        const y = trayTop - BACK.smallR;
        return (
          <div key={i} style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${x}px ${trayTop}px`, transform: `${z(20)}translateY(${D.dy}px) scale(${D.sx}, ${D.sy})` }}>
            <Puck x={x} y={y} w={BACK.smallR * 2} h={BACK.smallR * 2} d={26} r="50%" front={G_WHITE} side="#8f8f8f" />
          </div>
        );
      })}
      {A.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${BACK.trayX}px ${trayTop}px`, transform: `${z(30)}translateY(${A.dy}px) scale(${A.sx}, ${A.sy})` }}>
          <Chip x={BACK.trayX} y={trayTop - BACK.alphaR} r={BACK.alphaR} name="ALPHABET" />
        </div>
      ) : null}
      <Scatter x={BACK.trayX} y={trayTop} t={tA} seed={14} n={6} color={COLORS.paper} zz={60} />

      {/* the VALUATION plate: lands on the floor; its figure field flips over to NOT DISCLOSED */}
      {V.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${BACK.plateX}px ${BACK.floor}px`, transform: `${z(40)}translateY(${V.dy}px) scale(${V.sx}, ${V.sy})` }}>
          <div style={shadow(BACK.plateX, BACK.floor + 4, BACK.plateW * 1.02, 0.5)} />
          <Puck x={BACK.plateX} y={plateY} w={BACK.plateW} h={BACK.plateH} d={60} r={40} front={G_RED} side="#8f0e15" style={{ alignItems: "flex-start" }}>
            <div style={{ position: "relative", width: BACK.plateW, height: BACK.plateH }}>
              <div style={{ ...abs(0, 40), width: BACK.plateW, textAlign: "center", ...label(COLORS.paper, 38) }}>VALUATION</div>
              <div style={{ ...abs(50, 110), width: BACK.plateW - 100, height: 140, perspective: 800 }}>
                <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `rotateX(${flip < 0.5 ? 180 * flip : 180 * flip - 180}deg)`,
                  borderRadius: 26, background: flip < 0.5 ? "rgba(0,0,0,0.28)" : COLORS.paper, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {flip < 0.5 ? <div style={line(80, "rgba(255,255,255,0.55)")}>$ — —</div> : <div style={line(52, COLORS.ink)}>NOT DISCLOSED</div>}
                </div>
              </div>
            </div>
          </Puck>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S9 (paper) — "The money goes to its drug design engine, called IsoDDE, to global infrastructure, and to the clinical
// development infrastructure it needs to move drug candidates into trials."
// Settled (after the truck): the conveyor with three red capsules at the shut HUMAN TRIALS door (hero) / the engine's
// edge / the door's label. The globe leaves the frame with the truck (retired, F2).
// ══════════════════════════════════════════════════════════════════════════
export const ENG = { x: 560, y: 595, w: 440, h: 410, rotorR: 112, floor: 800, globeX: 1080, globeY: 330, globeR: 110,
  beltX0: 780, beltX1: 1500, beltY: 760, doorX: 1640, doorW: 270, doorH: 470, capXs: [1150, 1290, 1430] };

export const Rotor: React.FC<{ x: number; y: number; r: number; rot: number }> = ({ x, y, r, rot }) => (
  <svg width={r * 2} height={r * 2} viewBox="-100 -100 200 200" style={{ ...abs(x - r, y - r), transform: `rotate(${rot}deg)` }}>
    <circle r={98} fill="#1c1c1c" />
    {Array.from({ length: 6 }, (_, i) => (
      <path key={i} d="M0 -18 C 30 -30, 60 -70, 22 -92 C 8 -60, 0 -40, 0 -18 Z" fill={i % 2 ? "#e9e9e9" : "#bdbdbd"} transform={`rotate(${i * 60})`} />
    ))}
    <circle r={22} fill="#F4212D" />
  </svg>
);

export const Engine: React.FC<Win & { engine: Cued; name: Cued; globe: Cued; belt: Cued; door: Cued; caps: Cued }> = ({ from, to, engine, name, globe, belt, door, caps }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const tE = at(engine, 51630, from);
  const tN = at(name, 52510, from, tE + 600);
  const tG = at(globe, 53430, from, tN + 700);
  const tB = at(belt, 55520, from, tG + 600);
  const tD = at(door, 56710, from, tB + 800);
  const tC = at(caps, 58460, from, tD + 600);
  if (ms < from || ms > to + 320) return null;

  // assembly: the housing flies in from deep z, the rotor flies in after it and docks on the face (one action)
  const hP = EASE(k(tE - 700, 520));
  const rP = EASE(k(tE - 380, 380));
  const spin = 360 * EASE(k(tN, 900)); //               one full turn on "IsoDDE", then still
  const gR = ms < tG - 250 ? 0 : sp(tG - 250, 11, 160);
  const gOut = EASE(k(tB, 500)); //                     the globe sinks away as the belt runs out (retired, rides the belt's action)
  const bP = EASE(k(tB, 800));
  const dR = ms < tD - 250 ? 0 : sp(tD - 250, 10, 170);
  const cP = EASE(k(tC, 800));
  const beltEnd = lerp(ENG.beltX0, ENG.beltX1, bP);
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the globe rises behind the engine */}
      {gR > 0 && gOut < 1 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: `${z(-60)}translateY(${lerp(420, 0, gR) + 700 * gOut * gOut}px)` }}>
          {/* a lit sphere with curved meridians + parallels, so it reads as a globe (a flat grid read as a tile, 11-25) */}
          <Puck x={ENG.globeX} y={ENG.globeY} w={ENG.globeR * 2} h={ENG.globeR * 2} d={50} r="50%" side="#7d7d7d"
            front="radial-gradient(circle at 35% 30%, #ffffff 0%, #e6e6e6 45%, #a9a9a9 100%)">
            <svg width={ENG.globeR * 2} height={ENG.globeR * 2} viewBox="-100 -100 200 200" style={{ position: "absolute", inset: 0 }}>
              <g fill="none" stroke="#3a3a3a" strokeWidth={4} opacity={0.75}>
                <circle r={96} />
                {[30, 62, 88].map((rx) => <ellipse key={rx} rx={rx} ry={96} />)}
                <line x1={0} y1={-96} x2={0} y2={96} />
                {[-60, -30, 0, 30, 60].map((y) => <line key={y} x1={-Math.sqrt(96 * 96 - y * y)} y1={y} x2={Math.sqrt(96 * 96 - y * y)} y2={y} />)}
              </g>
            </svg>
          </Puck>
          {/* the label sits on its own white plate under the globe, clear of the engine */}
          <Puck x={ENG.globeX} y={ENG.globeY + ENG.globeR + 44} w={420} h={56} d={20} r={28} front={G_INK} side="#151515">
            <div style={label(COLORS.paper, 26)}>GLOBAL INFRASTRUCTURE</div>
          </Puck>
        </div>
      ) : null}

      {/* the conveyor: grows out of the engine toward the door */}
      {bP > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(10) || undefined }}>
          <Puck x={(ENG.beltX0 + beltEnd) / 2} y={ENG.beltY} w={beltEnd - ENG.beltX0} h={44} d={120} r={22} front={G_INK} side="#151515">
            <div style={{ width: "100%", height: 10, background: "repeating-linear-gradient(90deg, #777 0 18px, transparent 18px 46px)", borderRadius: 5 }} />
          </Puck>
          <div style={{ ...abs(ENG.beltX0 + 40, ENG.beltY + 40), width: 700, ...label(COLORS.grayText, 26) }}>{bP > 0.6 ? "CLINICAL DEVELOPMENT INFRASTRUCTURE" : ""}</div>
        </div>
      ) : null}

      {/* the door: springs up at the belt's end, shut */}
      {dR > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${ENG.doorX}px ${ENG.floor}px`, transform: `${z(10)}scale(${dR})` }}>
          <div style={shadow(ENG.doorX, ENG.floor + 4, ENG.doorW * 1.3, 0.25)} />
          <Puck x={ENG.doorX} y={ENG.floor - ENG.doorH / 2} w={ENG.doorW + 60} h={ENG.doorH + 30} d={90} r={40} front={G_INK} side="#151515" />
          <Puck x={ENG.doorX} y={ENG.floor - ENG.doorH / 2 + 15} w={ENG.doorW} h={ENG.doorH} d={110} r={30} front={G_STONE} side="#9a9a9a">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ ...label(COLORS.ink, 34), textAlign: "center", lineHeight: 1.15 }}>HUMAN<br />TRIALS</div>
              <div style={{ width: 26, height: 26, borderRadius: "50%", background: "#333", marginTop: 30 }} />
            </div>
          </Puck>
        </div>
      ) : null}

      {/* the engine: housing + rotor, the name on the housing */}
      {hP > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: `translateZ(${lerp(-2200, 0, hP)}px)` }}>
          <div style={shadow(ENG.x, ENG.floor, ENG.w * 1.05, 0.25 * hP)} />
          <Puck x={ENG.x} y={ENG.y} w={ENG.w} h={ENG.h} d={160} r={60} front={G_INK} side="#151515" />
          {/* the name sits on the housing face BELOW the rotor (it was hidden behind it, 11-25) */}
          <div style={{ ...abs(ENG.x - ENG.w / 2, ENG.y + ENG.h / 2 - 96), width: ENG.w, height: 80, display: "flex", justifyContent: "center", transform: z(82) || undefined }}>
            {ms >= tN ? <Print t={tN}><div style={{ ...label(COLORS.paper, 40), textAlign: "center", lineHeight: 1.1 }}>ISODDE<br /><span style={{ fontSize: 22, opacity: 0.7 }}>DESIGN ENGINE</span></div></Print> : null}
          </div>
          {rP > 0 ? (
            <div style={{ position: "absolute", inset: 0, ...p3, transform: `translateZ(${lerp(900, 85, rP)}px)` }}>
              <Rotor x={ENG.x} y={ENG.y - 62} r={ENG.rotorR} rot={spin} />
            </div>
          ) : null}
        </div>
      ) : null}

      {/* the candidates: three red capsules ride the belt and stop at the door's threshold */}
      {cP > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(70) || undefined }}>
          {ENG.capXs.map((x, i) => {
            const cx = lerp(ENG.x + 120 + i * 40, x, cP);
            return (
              <div key={i} style={{ ...abs(cx - 56, ENG.beltY - 22 - 50), width: 112, height: 50, borderRadius: 25, overflow: "hidden", display: "flex", boxShadow: "0 6px 12px rgba(0,0,0,0.3)" }}>
                <div style={{ flex: 1, background: G_RED }} /><div style={{ flex: 1, background: G_WHITE }} />
              </div>
            );
          })}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
