// KIT · si4 — chunk 4 (1:43.7–2:09.1, "Two more"): S16 the Arikayce nebulizer cup lands over chest X-ray footage and puffs once,
// S17 the same cup fills past its 2024 line, S18 the TPIP capsule travels into depth through three Phase gates and stops in
// Phase 3, S19 a dashed "if trials succeed" growth path draws beyond 2030 while the capsule waits "not approved".
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_GREY, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Scene, shadow, SIDE_I, useVx, DARK, type Win } from "./si";

const SIDE_W = "#9a9a9a";

// ═ the Arikayce nebulizer handset: a horizontal handset tube with a flared mouthpiece (open end) on the right, a medicine
//   reservoir standing on top (with a liquid window) and a short cord off the left end. `base` = the handset's underside.
const RES = (s: number) => ({ w: 170 * s, h: 220 * s, dx: -40 * s });
export const Cup: React.FC<{ x: number; base: number; s?: number; fill?: number; line?: number }> = ({ x, base, s = 1, fill = 0, line }) => {
  const tubeY = base - 55 * s, r = RES(s), resY = base - 110 * s - r.h / 2 + 10 * s;
  const win = { b: 0.12 * r.h, h: 0.7 * r.h };
  return (
    <>
      <div style={shadow(x, base + 6, 520 * s, 0.3)} />
      <svg width={300 * s} height={200 * s} style={{ position: "absolute", left: x - 470 * s, top: tubeY - 20 * s, overflow: "visible" }}>
        <path d={`M ${260 * s} ${20 * s} C ${160 * s} ${30 * s}, ${120 * s} ${150 * s}, ${10 * s} ${170 * s}`} stroke="#6a6a6a" strokeWidth={16 * s} fill="none" strokeLinecap="round" />
      </svg>
      <Puck x={x} y={tubeY} w={420 * s} h={110 * s} d={110 * s} r={55 * s} front="linear-gradient(180deg,#bdbdbd,#ffffff 40%,#d6d6d6)" side={SIDE_W} />
      <Puck x={x + 235 * s} y={tubeY} w={80 * s} h={170 * s} d={140 * s} r={36 * s} front="linear-gradient(180deg,#bdbdbd,#f4f4f4 45%,#cfcfcf)" side={SIDE_W}>
        <div style={{ width: 34 * s, height: 110 * s, borderRadius: 17 * s, background: "radial-gradient(ellipse at 50% 50%, #0d0d0d 0%, #3a3a3a 80%)" }} />
      </Puck>
      <Puck x={x + r.dx} y={resY} w={r.w} h={r.h} d={r.w * 0.8} r={30 * s} front="linear-gradient(90deg,#d8d8d8,#ffffff 40%,#e2e2e2)" side={SIDE_W}>
        <div style={{ position: "absolute", left: "20%", right: "20%", bottom: win.b, height: win.h, borderRadius: 12 * s, background: "rgba(40,40,40,0.18)", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${clamp01(fill) * 100}%`, background: "linear-gradient(180deg,#ff5a5f,#e3262d)" }} />
        </div>
        {line !== undefined ? <div style={{ position: "absolute", left: "8%", right: "8%", bottom: win.b + win.h * line - 3, height: 6, borderRadius: 3, background: COLORS.ink, opacity: 0.85 }} /> : null}
      </Puck>
      <Puck x={x + r.dx} y={resY - r.h / 2 - 12 * s} w={r.w * 0.8} h={30 * s} d={r.w * 0.6} r={12 * s} front={G_GREY} side="#5c5c5c" />
    </>
  );
};
/** where the mist leaves: the mouthpiece's open end */
const tip = (x: number, base: number, s = 1) => [x + 235 * s, base - 55 * s] as const;
/** the reservoir's liquid window, in frame px */
const resWin = (base: number, s: number) => { const r = RES(s), resY = base - 110 * s - r.h / 2 + 10 * s; const bottom = resY + r.h / 2 - 0.12 * r.h; return { bottom, h: 0.7 * r.h, left: r.dx - r.w / 2, right: r.dx + r.w / 2 }; };

// S16 ─ "Insmed also sells Arikayce, an inhaled antibiotic for a hard-to-treat lung infection called MAC lung disease."
const C16 = { x: 560, base: 760 };
export const CupPuffs: React.FC<Win> = ({ from, to }) => {
  const { ms } = useVx();
  const tAri = c("Arikayce,", from), tInh = c("inhaled", from), tMac = c("MAC", from);
  const [mx, my] = tip(C16.x, C16.base);
  return (
    <Scene from={from} to={to}>
      <Fall t={tAri} x={C16.x} floor={C16.base} h={900} dust={COLORS.paper}>
        <Layer zz={20}><Cup x={C16.x} base={C16.base} /></Layer>
      </Fall>
      {/* one puff of mist from the mouthpiece on "inhaled", then gone */}
      {ms >= tInh && ms < tInh + 1500 ? (
        <Layer zz={60}>
          {Array.from({ length: 10 }, (_, i) => {
            const p = clamp01((ms - tInh - i * 60) / 1200);
            if (p <= 0) return null;
            const r = lerp(18, 70 + i * 6, EASE(p));
            return <div key={i} style={{ ...abs(mx + 10 + p * ((i % 5) - 2) * 40 - r, my - 60 - p * (200 + (i % 4) * 60) - r), width: r * 2, height: r * 2, borderRadius: "50%", background: "rgba(255,255,255,0.9)", opacity: (1 - p) * 0.75, filter: "blur(6px)" }} />;
          })}
        </Layer>
      ) : null}
      <div style={{ ...abs(1080, 300), width: 760, display: "flex", flexDirection: "column", gap: 14, transform: "translateZ(60px)" }}>
        <Pop t={tAri}><div style={label(COLORS.paper, 96)}>Arikayce</div></Pop>
        <Pop t={tInh}><div style={label("#cfcfcf", 48)}>inhaled antibiotic</div></Pop>
      </div>
      <div style={{ ...abs(1080, 600), width: 760, display: "flex", flexDirection: "column", gap: 12, transform: "translateZ(60px)" }}>
        <Pop t={tMac}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ ...label(COLORS.paper, 56), background: G_RED, padding: "8px 24px", borderRadius: 14, alignSelf: "flex-start" }}>MAC lung disease</div>
            <div style={label("#cfcfcf", 38)}>a hard-to-treat lung infection</div>
          </div>
        </Pop>
      </div>
    </Scene>
  );
};

// S17 ─ "It made $433.8 million last year, up 19%."  (2024 = 433.8 / 1.19 ≈ 364.5)
const C17 = { x: 760, base: 840, s: 1.45 };
const MAXM = 500;
export const CupFills: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tMade = c("made", from), t433 = c("$433.8", from), tYear = c("year,", from);
  const show = EASE(k(from, 500));
  const fill = (433.8 / MAXM) * EASE_IO(k(t433, 1400));
  const rw = resWin(C17.base, C17.s);
  const yOf = (f: number) => rw.bottom - rw.h * f;
  const line = 364.5 / MAXM;
  return (
    <Scene from={from} to={to}>
      <Layer zz={20}>
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${(1 - show) * 600}px)` }}>
          <Cup x={C17.x} base={C17.base} s={C17.s} fill={fill} line={k(tMade, 1) > 0 ? line : undefined} />
        </div>
      </Layer>
      <div style={{ ...abs(C17.x + rw.left - 290, yOf(line) - 28), width: 250, display: "flex", justifyContent: "flex-end", transform: "translateZ(60px)" }}>
        <Pop t={tMade}><div style={label(COLORS.ink, 48)}>2024</div></Pop>
      </div>
      <div style={{ ...abs(C17.x + 330 * C17.s, yOf(433.8 / MAXM) - 60), width: 560, display: "flex", flexDirection: "column", gap: 8, transform: "translateZ(60px)" }}>
        <Pop t={t433}>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={label(COLORS.ink, 84)}>$433.8M</div>
            <div style={label("#555", 40)}>Arikayce sales, 2025</div>
          </div>
        </Pop>
        <Pop t={tYear}><div style={{ display: "flex" }}><div style={{ ...label(COLORS.paper, 50), background: G_RED, padding: "6px 20px", borderRadius: 12 }}>+19% on 2024</div></div></Pop>
      </div>
    </Scene>
  );
};

// ═ the TPIP capsule: a two-tone horizontal capsule with its name
export const Capsule: React.FC<{ x: number; y: number; s?: number; ink?: boolean }> = ({ x, y, s = 1, ink }) => (
  <Puck x={x} y={y} w={240 * s} h={100 * s} d={90 * s} r={50 * s} front={ink ? `linear-gradient(90deg, #3a3a3a 0%, #151515 49.5%, #f4f4f4 50.5%, #d9d9d9 100%)` : `linear-gradient(90deg, ${COLORS.accent} 0%, #c81e25 49.5%, #f4f4f4 50.5%, #d9d9d9 100%)`} side="#a0a0a0">
    <div style={{ position: "absolute", left: "52%", right: 0, top: 0, bottom: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={label(COLORS.ink, 30 * s)}>TPIP</div>
    </div>
  </Puck>
);

// S18 ─ "Then there is TPIP, an inhaled drug in late-stage trials for pulmonary hypertension."
// Nested on one vanishing line: Phase 1 is seen THROUGH Phase 2 seen through Phase 3. Each gate's world x is chosen so
// its centre lands on screen x SX at its depth (camera perspective 1500, origin 960,540); depths and height are set so
// no lintel overlaps the one behind it and every leg stays outside the openings behind it.
const PERSP = 1500, SX = 760;
const sAt = (z: number) => PERSP / (PERSP - z);
const xAt = (z: number) => 960 + (SX - 960) / sAt(z);
const GT = { base: 880, half: 260, h: 600, z: [-1800, -700, 0], font: [80, 64, 52] };
export const CapsuleGates: React.FC<Win> = ({ from, to }) => {
  const { k, ms, sp } = useVx();
  const tThen = c("Then", from), tTpip = c("TPIP,", from), tInh = c("inhaled drug", from), tTrials = c("trials", from), tPul = c("pulmonary", from);
  const rise = EASE(k(tThen, 700));
  const travel = EASE_IO(k(tInh, tTrials - tInh));
  const capZ = lerp(-2600, GT.z[2], travel);
  const capX = xAt(capZ); // on the gates' shared centreline at every depth
  const land = ms >= tTrials ? sp(tTrials, 8, 220) : 0;
  const sq = land > 0 ? 1 - 0.1 * Math.sin(Math.min(1, land) * Math.PI) : 1;
  const arrived = ms >= tTrials;
  return (
    <Scene from={from} to={to}>
      {GT.z.map((z, i) => (
        <Layer key={i} zz={z}>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", clipPath: `inset(0 0 ${1080 - GT.base}px 0)` }}>
            <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${(1 - rise) * (GT.h + 120)}px)` }}>
              {[-1, 1].map((sd) => <Puck key={sd} x={xAt(z) + sd * GT.half} y={GT.base - GT.h / 2} w={60} h={GT.h} d={60} r={20} front={G_WHITE} side={SIDE_W} />)}
              <Puck x={xAt(z)} y={GT.base - GT.h - 30} w={GT.half * 2 + 60} h={100} d={70} r={50} front={i === 2 && arrived ? G_RED : G_INK} side={i === 2 && arrived ? DARK : SIDE_I}>
                <div style={label(COLORS.paper, GT.font[i])}>Phase {i + 1}</div>
              </Puck>
            </div>
          </div>
        </Layer>
      ))}
      {travel > 0 ? (
        <Layer zz={capZ}>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${capX}px ${GT.base}px`, transform: `scale(${2 - sq}, ${sq})` }}>
            <div style={shadow(capX, GT.base + 4, 360, 0.3)} />
            <Capsule x={capX} y={GT.base - 66} s={1.2} />
          </div>
        </Layer>
      ) : null}
      <div style={{ ...abs(1150, 130), width: 700, transform: "translateZ(80px)" }}>
        <Pop t={tTpip}>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={label(COLORS.paper, 80)}>TPIP</div>
            <div style={label("#cfcfcf", 42)}>inhaled · late-stage trials</div>
          </div>
        </Pop>
      </div>
      <div style={{ ...abs(1150, 340), width: 640, transform: "translateZ(80px)" }}>
        <Pop t={tPul}><div style={{ ...label(COLORS.paper, 46), background: G_RED, padding: "8px 22px", borderRadius: 14, display: "inline-block" }}>pulmonary hypertension</div></Pop>
      </div>
    </Scene>
  );
};

// S19 ─ "It is not approved anywhere, but if the trials succeed, Sanofi says it could drive growth after 2030."
const AX = { x0: 560, x1: 1720, y: 740, t2030: 1080 };
export const GhostPath: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tNot = c("anywhere,", from), tIf = c("if", from), tSan = c("Sanofi", from), tGrowth = c("growth", from);
  const tAppr = c("approved", from);
  const axis = EASE(k(tIf, 500));
  const draw = EASE_IO(k(tGrowth, 800));
  const path = `M ${AX.t2030 + 80} ${AX.y - 34} C ${AX.t2030 + 300} ${AX.y - 34}, ${AX.x1 - 260} ${AX.y - 180}, ${AX.x1 - 40} ${AX.y - 470}`;
  return (
    <Scene from={from} to={to}>
      {/* the capsule from S18 waits at the start of the axis, "not approved anywhere" */}
      <Fall t={tAppr} x={360} floor={AX.y} h={900} dust={COLORS.paper}>
        <Layer zz={30}>
          <div style={shadow(360, AX.y + 4, 300, 0.3)} />
          <Capsule x={360} y={AX.y - 66} s={1.25} ink />
        </Layer>
      </Fall>
      <div style={{ ...abs(160, AX.y + 40), width: 400, display: "flex", justifyContent: "center", transform: "translateZ(60px)" }}>
        <Pop t={tNot}><div style={{ ...label(COLORS.accent, 44), background: COLORS.paper, padding: "8px 22px", borderRadius: 14 }}>not approved</div></Pop>
      </div>
      {axis > 0 ? (
        <Layer zz={20}>
          <div style={{ ...abs(AX.x0, AX.y - 6), width: (AX.x1 - AX.x0) * axis, height: 12, borderRadius: 6, background: COLORS.paper }} />
          <div style={{ ...abs(AX.t2030 - 6, AX.y - 14), width: 12, height: 44, borderRadius: 6, background: COLORS.paper, opacity: axis }} />
          <div style={{ ...abs(AX.t2030 - 100, AX.y + 40), width: 200, display: "flex", justifyContent: "center", opacity: axis }}><div style={label(COLORS.paper, 46)}>2030</div></div>
        </Layer>
      ) : null}
      {draw > 0 ? (
        <Layer zz={40}>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <defs><clipPath id="gp-reveal"><rect x={0} y={0} width={AX.t2030 + (AX.x1 - AX.t2030) * draw} height={1080} /></clipPath></defs>
            <path d={path} fill="none" stroke={COLORS.paper} strokeWidth={16} strokeLinecap="round" strokeDasharray="34 26" clipPath="url(#gp-reveal)" />
          </svg>
        </Layer>
      ) : null}
      <div style={{ ...abs(620, 200), width: 900, transform: "translateZ(80px)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <Pop t={tIf}><div style={label(COLORS.paper, 64)}>If the trials succeed</div></Pop>
          <Pop t={tSan}><div style={label(COLORS.ink, 42)}>Sanofi: could drive growth after 2030</div></Pop>
        </div>
      </div>
    </Scene>
  );
};
