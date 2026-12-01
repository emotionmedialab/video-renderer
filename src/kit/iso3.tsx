// ─────────────────────────────────────────────────────────────────────────
// KIT · iso3 — Isomorphic Labs long-form, chunk 3 (1:00–1:31, "Where are the drugs").
//  S10+S11 Stage (ink)  — an empty HUMAN TRIALS stage; a spotlight swings across it and finds nothing. Below it the
//                         PRECLINICAL bench: its POSITIVE RESULTS label prints; a rope drops in front of the stage
//                         ("before any testing in people"); three flasks land (CANCER / IMMUNOLOGY / PARTNERS);
//                         on "sets the stage" stairs assemble from the bench up to the stage, nobody climbs.
//  S12 Registry (paper) — the CLINICALTRIALS.GOV cabinet lands; its SPONSOR: ISOMORPHIC drawer shoots out toward
//                         the camera; a red 0 STUDIES tab flips up out of it.
//  S13 Signs    (red)   — a 2025 signpost springs up, arm toward the right; the CLINICAL DEVELOPMENT flag plants far
//                         off; a 2026 post springs up with its arm pointing up; on "names" the arm swings to the flag.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { label, line } from "./inovio";
import { Print } from "./ryb1b";
import { useP3, useZ } from "./camera";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_INK, G_STONE, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, shadow } from "./summit1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });

// ══════════════════════════════════════════════════════════════════════════
// S10 (ink) — "So where are the drugs?"  ·  S11 (ink, same block) — "The company reports positive preclinical results,
// meaning results from before any testing in people, in its own cancer and immunology programs and with partners.
// It says that sets the stage for clinical entry."
// Settled S10: the empty stage in the spotlight (hero). Settled S11: the stairs up to the roped stage (hero) /
// the bench with its three flasks / the rope tag.
// ══════════════════════════════════════════════════════════════════════════
export const STG = { x: 1310, top: 560, w: 760, h: 210, floor: 930, lampX: 220, lampY: 120,
  benchX: 420, benchTop: 760, benchW: 500, flaskXs: [285, 420, 555], flaskH: 190, flaskNames: ["CANCER", "IMMUNOLOGY", "PARTNERS"],
  posts: [990, 1170], postH: 120, steps: 4 };

const Flask: React.FC<{ x: number; base: number; h: number; name: string }> = ({ x, base, h, name }) => (
  <div style={{ ...abs(x - 60, base - h), width: 120, height: h }}>
    <svg width={120} height={h} viewBox="0 0 120 190" preserveAspectRatio="none" style={{ position: "absolute", inset: 0 }}>
      <defs><linearGradient id={`fl${name}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#bdbdbd" /></linearGradient></defs>
      <path d="M44 6 H76 V62 L112 160 Q116 184 92 186 H28 Q4 184 8 160 L44 62 Z" fill={`url(#fl${name})`} stroke="#8a8a8a" strokeWidth={3} />
      <path d="M22 130 H98 L108 160 Q110 178 92 180 H28 Q10 178 12 160 Z" fill="#F4212D" />
      <rect x={38} y={0} width={44} height={12} rx={5} fill="#555" />
    </svg>
    <div style={{ ...abs(-40, h + 8), width: 200, textAlign: "center", ...label(COLORS.paper, 22) }}>{name}</div>
  </div>
);

export const Stage: React.FC<Win & { where: Cued; prec: Cued; before: Cued; f1: Cued; f2: Cued; f3: Cued; sets: Cued }> = ({
  from, to, where, prec, before, f1, f2, f3, sets,
}) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tW = at(where, 60430, from);
  const tP = at(prec, 63610, from, tW + 1200);
  const tB = at(before, 65860, from, tP + 600);
  const tF = [at(f1, 68120, from, tB + 600), at(f2, 68780, from, tB + 1200), at(f3, 70420, from, tB + 1800)];
  const tS = at(sets, 72480, from, tF[2] + 700);
  if (ms < from || ms > to + 320) return null;

  // the spotlight swings from the empty floor on the left to the stage and stops
  const swing = EASE(k(tW, 900));
  const tx = lerp(420, STG.x, swing);
  const ty = STG.top;
  const beamW = 420;
  const R = drop(tB - 380, 700, 380); //                the rope + its posts drop in front of the stage
  const benchTopY = STG.benchTop;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the stage: a deep platform with HUMAN TRIALS on its front face */}
      <div style={{ position: "absolute", inset: 0, ...p3, transform: z(-20) || undefined }}>
        <Puck x={STG.x} y={STG.top + STG.h / 2} w={STG.w} h={STG.h} d={260} r={30} front={G_INK} side="#151515">
          <div style={label(COLORS.paper, 46)}>HUMAN TRIALS</div>
        </Puck>
        <Puck x={STG.x} y={STG.top + STG.h + (STG.floor - STG.top - STG.h) / 2} w={STG.w - 40} h={STG.floor - STG.top - STG.h} d={240} r={10} front="#1a1a1a" side="#0d0d0d" />
      </div>

      {/* the spotlight: a lamp at the top-left, its beam, and the pool of light on the stage top */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, transform: z(40) || undefined }}>
        <defs>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity={0.32} /><stop offset="1" stopColor="#fff" stopOpacity={0.08} /></linearGradient>
        </defs>
        <polygon points={`${STG.lampX},${STG.lampY} ${tx - beamW / 2},${ty} ${tx + beamW / 2},${ty}`} fill="url(#beam)" />
        <ellipse cx={tx} cy={ty} rx={beamW / 2} ry={34} fill="#fff" opacity={0.22} />
      </svg>
      <div style={{ ...abs(STG.lampX - 60, STG.lampY - 40), width: 120, height: 80, borderRadius: 30, background: "linear-gradient(155deg, #6a6a6a, #2a2a2a)",
        transformOrigin: "50% 50%", transform: `${z(50)}rotate(${(Math.atan2(ty - STG.lampY, tx - STG.lampX) * 180) / Math.PI - 90}deg)`, boxShadow: "0 0 30px rgba(255,255,255,0.25)" }} />

      {/* the PRECLINICAL bench: its label prints on "preclinical"; its flasks land one per program */}
      <Puck x={STG.benchX} y={benchTopY + (STG.floor - benchTopY) / 2} w={STG.benchW} h={STG.floor - benchTopY} d={200} r={26} front={G_STONE} side="#7d7d7d">
        <div style={{ height: 40 }}>{ms >= tP ? <Print t={tP}><div style={label(COLORS.ink, 30)}>PRECLINICAL · POSITIVE RESULTS</div></Print> : null}</div>
      </Puck>
      {STG.flaskXs.map((x, i) => {
        const D = drop(tF[i] - 360, 700, 360);
        if (!D.on) return null;
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${x}px ${benchTopY}px`, transform: `${z(60)}translateY(${D.dy}px) scale(${D.sx}, ${D.sy})` }}>
              <Flask x={x} base={benchTopY} h={STG.flaskH} name={STG.flaskNames[i]} />
            </div>
            <Scatter x={x} y={benchTopY} t={tF[i]} seed={20 + i} n={5} color="#F4212D" zz={80} />
          </React.Fragment>
        );
      })}

      {/* the stairs: four steps fly in from depth, one after another (one action), bench → stage; nobody climbs */}
      {Array.from({ length: STG.steps }, (_, i) => {
        const p = EASE(k(tS - 300 + i * 110, 380));
        if (p <= 0) return null;
        const x0 = STG.benchX + STG.benchW / 2, x1 = STG.x - STG.w / 2;
        const sw = (x1 - x0) / STG.steps;
        const sx = x0 + sw * (i + 0.5);
        const stepTop = lerp(benchTopY, STG.top, (i + 1) / STG.steps);
        const h = STG.floor - stepTop;
        return (
          <div key={i} style={{ position: "absolute", inset: 0, ...p3, transform: `translateZ(${lerp(-1400, 0, p)}px)` }}>
            <Puck x={sx} y={stepTop + h / 2} w={sw + 2} h={h} d={180} r={8} front={i === STG.steps - 1 ? G_WHITE : G_STONE} side="#8a8a8a" />
          </div>
        );
      })}

      {/* the rope: two posts on the stage edge and a red rope between them, its tag hanging under it */}
      {R.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: `${z(100)}translateY(${R.dy}px)` }}>
          {STG.posts.map((x) => (
            <React.Fragment key={x}>
              <div style={{ ...abs(x - 9, STG.top - STG.postH), width: 18, height: STG.postH, borderRadius: 9, background: "linear-gradient(90deg, #d9d9d9, #8a8a8a)" }} />
              <div style={{ ...abs(x - 22, STG.top - STG.postH - 22), width: 44, height: 44, borderRadius: "50%", background: G_WHITE }} />
            </React.Fragment>
          ))}
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
            <path d={`M${STG.posts[0] + 18} ${STG.top - STG.postH + 6} Q ${(STG.posts[0] + STG.posts[1]) / 2} ${STG.top - STG.postH + 70} ${STG.posts[1] - 18} ${STG.top - STG.postH + 6}`}
              fill="none" stroke="#F4212D" strokeWidth={14} strokeLinecap="round" />
          </svg>
          <div style={{ ...abs((STG.posts[0] + STG.posts[1]) / 2 - 170, STG.top - STG.postH - 120), width: 340, display: "flex", justifyContent: "center" }}>
            <div style={{ padding: "8px 18px", borderRadius: 20, background: COLORS.paper, ...label(COLORS.ink, 24), boxShadow: "0 6px 14px rgba(0,0,0,0.4)" }}>NOT IN PEOPLE YET</div>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S12 (paper) — "We checked ClinicalTrials.gov, the U.S. registry. No trial lists Isomorphic as sponsor."
// Settled: the SPONSOR: ISOMORPHIC drawer pulled out toward the camera (hero) / the red 0 STUDIES tab / the cabinet.
// ══════════════════════════════════════════════════════════════════════════
export const REG = { x: 960, w: 620, top: 300, h: 600, drawerH: 150, rows: [420, 600, 780], out: 260 };

export const Registry: React.FC<Win & { cab: Cued; drawer: Cued; zero: Cued }> = ({ from, to, cab, drawer, zero }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tC = at(cab, 75470, from);
  const tD = at(drawer, 78200, from, tC + 900);
  const tZ = at(zero, 79410, from, tD + 600);
  if (ms < from || ms > to + 320) return null;

  const C = drop(tC - 400, 900, 400);
  const out = ms < tD ? 0 : sp(tD, 10, 170, 0.7);
  const tab = EASE(k(tZ, 380));
  const floor = REG.top + REG.h;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {C.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${REG.x}px ${floor}px`, transform: `translateY(${C.dy}px) scale(${C.sx}, ${C.sy})` }}>
          <div style={shadow(REG.x, floor + 6, REG.w * 1.05, 0.25)} />
          {/* the cabinet body, its name on a plate at the top */}
          <Puck x={REG.x} y={REG.top + REG.h / 2} w={REG.w} h={REG.h} d={220} r={36} front={G_INK} side="#151515" style={{ alignItems: "flex-start" }} />
          <Puck x={REG.x} y={REG.top - 52} w={REG.w - 40} h={96} d={60} r={26} front={G_INK} side="#151515">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <div style={label(COLORS.paper, 36)}>CLINICALTRIALS.GOV</div>
              <div style={label("rgba(255,255,255,0.6)", 20)}>U.S. REGISTRY</div>
            </div>
          </Puck>
          {REG.rows.map((y, i) => {
            const isIt = i === 1;
            const zz = 112 + (isIt ? REG.out * out : 0);
            return (
              <div key={i} style={{ position: "absolute", inset: 0, ...p3, transform: z(zz) || undefined }}>
                {/* the drawer's body (visible once it is out), then its front panel */}
                {isIt && out > 0.05 ? (
                  <div style={{ position: "absolute", inset: 0, ...p3, transform: `translateZ(${-REG.out * out / 2}px)` }}>
                    <Puck x={REG.x} y={y} w={REG.w - 80} h={REG.drawerH - 20} d={REG.out * out} r={10} front="#2a2a2a" side="#3a3a3a" />
                  </div>
                ) : null}
                <Puck x={REG.x} y={y} w={REG.w - 60} h={REG.drawerH} d={24} r={20} front={G_STONE} side="#8a8a8a">
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                    {isIt ? <div style={label(COLORS.ink, 32)}>SPONSOR: ISOMORPHIC</div> : <div style={{ width: 120, height: 14, borderRadius: 7, background: "#bdbdbd" }} />}
                    <div style={{ width: 90, height: 16, borderRadius: 8, background: "#555" }} />
                  </div>
                </Puck>
                {/* the result tab flips up out of the drawer's top edge */}
                {isIt && tab > 0 ? (
                  <div style={{ ...abs(REG.x - 150, y - REG.drawerH / 2 - 92), width: 300, height: 92, transformOrigin: "50% 100%", transform: `${z(2)}rotateX(${lerp(-90, 0, tab)}deg)` }}>
                    <div style={{ width: 300, height: 92, borderRadius: "22px 22px 6px 6px", background: G_RED, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 -6px 14px rgba(0,0,0,0.2)" }}>
                      <div style={line(48, COLORS.paper)}>0 STUDIES</div>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S13 (red) — "Back in March 2025, Hassabis said that round would help advance its own programs into clinical
// development. Now, the new release names the same destination."
// Settled: the far CLINICAL DEVELOPMENT flag (hero) / the 2025 sign / the 2026 sign, both arms pointing at it.
// ══════════════════════════════════════════════════════════════════════════
export const SIGNS = { floor: 860, posts: [{ x: 430, y: 330, t: "MAR 2025", s: "HASSABIS, ON THE ROUND" }, { x: 820, y: 470, t: "NOV 2026", s: "THE NEW RELEASE" }],
  postH: 600, armW: 380, armH: 110, flagX: 1530, flagZ: -360, flagTop: 300 };

const Arm: React.FC<{ x: number; y: number; title: string; sub: string; rot: number }> = ({ x, y, title, sub, rot }) => (
  <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${x}px ${y}px`, transform: `rotate(${rot}deg)` }}>
    <svg width={SIGNS.armW + 70} height={SIGNS.armH} style={abs(x - 20, y - SIGNS.armH / 2)}>
      <defs><linearGradient id={`arm${title.replace(/\W/g, "")}`} x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#f1f1f1" /><stop offset="1" stopColor="#cfcfcf" /></linearGradient></defs>
      <path d={`M14 0 H${SIGNS.armW} L${SIGNS.armW + 62} ${SIGNS.armH / 2} L${SIGNS.armW} ${SIGNS.armH} H14 Q0 ${SIGNS.armH} 0 ${SIGNS.armH - 14} V14 Q0 0 14 0 Z`} fill={`url(#arm${title.replace(/\W/g, "")})`} />
    </svg>
    <div style={{ ...abs(x - 4, y - SIGNS.armH / 2), width: SIGNS.armW, height: SIGNS.armH, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 4 }}>
      <div style={line(42, COLORS.ink)}>{title}</div>
      <div style={label(COLORS.grayText, 20)}>{sub}</div>
    </div>
  </div>
);

export const Signs: React.FC<Win & { p1: Cued; flag: Cued; p2: Cued; names: Cued }> = ({ from, to, p1, flag, p2, names }) => {
  const ms = useMs();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tP1 = at(p1, 81700, from);
  const tFl = at(flag, 86160, from, tP1 + 900);
  const tP2 = at(p2, 87760, from, tFl + 700);
  const tN = at(names, 89210, from, tP2 + 600);
  if (ms < from || ms > to + 320) return null;

  const rise = (t: number) => (ms < t - 250 ? 0 : sp(t - 250, 10, 170, 0.7));
  const F = drop(tFl - 380, 900, 380);
  // the 2026 arm starts pointing up (-70°) and swings down to the flag with one overshoot
  const sw = ms < tN ? 0 : sp(tN, 9, 150, 0.8);
  const rot2 = lerp(-70, 0, sw);
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the far flag: a pole planted on a far mound, CLINICAL DEVELOPMENT on the cloth */}
      {F.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: `translateZ(${SIGNS.flagZ}px)` }}>
          <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${SIGNS.flagX}px ${SIGNS.floor}px`, transform: `translateY(${F.dy}px) scale(${F.sx}, ${F.sy})` }}>
            <Puck x={SIGNS.flagX} y={SIGNS.floor + 30} w={420} h={120} d={160} r="50% 50% 20px 20px / 100% 100% 20px 20px" front={G_WHITE} side="#9a9a9a" />
            <div style={{ ...abs(SIGNS.flagX - 9, SIGNS.flagTop), width: 18, height: SIGNS.floor - SIGNS.flagTop, borderRadius: 9, background: "linear-gradient(90deg, #ffffff, #9a9a9a)" }} />
            <Puck x={SIGNS.flagX + 9 + 170} y={SIGNS.flagTop + 85} w={340} h={170} d={14} r={14} front={G_INK} side="#151515">
              <div style={{ ...label(COLORS.paper, 34), textAlign: "center", lineHeight: 1.15 }}>CLINICAL<br />DEVELOPMENT</div>
            </Puck>
          </div>
        </div>
      ) : null}
      <Scatter x={SIGNS.flagX} y={SIGNS.floor} t={tFl} seed={30} n={6} color={COLORS.paper} zz={-300} />

      {/* the two signposts: posts spring up out of the floor; arm 1 already points right, arm 2 swings on "names" */}
      {SIGNS.posts.map((p, i) => {
        const r = rise(i === 0 ? tP1 : tP2);
        if (r <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${p.x}px ${SIGNS.floor}px`, transform: `${z(20 + i * 30)}translateY(${lerp(700, 0, Math.min(1, r))}px)` }}>
            <div style={shadow(p.x, SIGNS.floor + 4, 160, 0.3)} />
            <Puck x={p.x} y={(p.y + SIGNS.floor) / 2} w={34} h={SIGNS.floor - p.y + 40} d={34} r={17} front={G_WHITE} side="#9a9a9a" />
            <div style={{ position: "absolute", inset: 0, ...p3, transform: z(24) || undefined }}>
              <Arm x={p.x} y={p.y} title={p.t} sub={p.s} rot={i === 0 ? 0 : rot2} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
