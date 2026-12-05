// KIT · lb1 — chunk 1 (0:00–0:35.5, "No shared medicine"): S1 short and tall pawns drop, one plate splits into six different tags,
// S2 eighty beads pour into a tray, S3 the tray returns and a red band cinches round it (DEEs), S4 a bottle tips over: empty,
// S5 the tablet stands on Lundbeck's slab, the Phase 3 barrier lifts and it rolls through.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, Face, G_GREY, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, SIDE_I, useVx, DARK, type Win } from "./lb";

export const SIDE_W = "#9a9a9a";

// ═ a patient pawn: rounded body + round head (centre x, floor y, total height h)
export const Pawn: React.FC<{ x: number; floor: number; h: number; front?: string; side?: string }> = ({ x, floor, h, front = G_WHITE, side = SIDE_W }) => {
  const head = h * 0.34, bodyH = h - head * 0.85, bodyW = h * 0.52;
  return (
    <>
      <div style={shadow(x, floor + 4, bodyW * 1.2, 0.3)} />
      <Puck x={x} y={floor - bodyH / 2} w={bodyW} h={bodyH} d={bodyW * 0.5} r={`${bodyW / 2}px ${bodyW / 2}px ${bodyW * 0.12}px ${bodyW * 0.12}px`} front={front} side={side} />
      <Puck x={x} y={floor - bodyH - head * 0.38} w={head} h={head} d={head * 0.6} r="50%" front={front} side={side} />
    </>
  );
};

// ═ S1 ─ "The children and adults in this trial did not share one diagnosis."
const S1 = { floor: 720, xs: [560, 690, 820, 1080, 1230, 1380], hs: [170, 150, 180, 250, 270, 240], plateY: 330, tagY: 470 };
// six tags, each a DIFFERENT mark (no words): the "one diagnosis" plate breaks into them
const MARKS: ((s: number) => React.ReactNode)[] = [
  (s) => <div style={{ width: s, height: s, borderRadius: "50%", background: COLORS.ink }} />,
  (s) => <div style={{ width: s, height: s, borderRadius: 6, background: COLORS.ink }} />,
  (s) => <div style={{ width: 0, height: 0, borderLeft: `${s / 2}px solid transparent`, borderRight: `${s / 2}px solid transparent`, borderBottom: `${s}px solid ${COLORS.ink}` }} />,
  (s) => <div style={{ width: s * 1.1, height: s, background: COLORS.ink, clipPath: "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)" }} />,
  (s) => <div style={{ width: s, height: s, borderRadius: "50%", border: `${s * 0.2}px solid ${COLORS.ink}`, boxSizing: "border-box" }} />,
  (s) => <div style={{ width: s * 0.72, height: s * 0.72, borderRadius: 4, background: COLORS.ink, transform: "rotate(45deg)" }} />,
];
export const OneDiagnosis: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tKid = c("children", from), tAdult = c("adults", from), tOne = c("one", from), tDiag = c("diagnosis.", from);
  // the plate drops in on "one", then on "diagnosis." breaks into six tags that spring out over each pawn
  const split = sp(tDiag, 11, 150);
  const plateIn = sp(tOne - 300, 12, 170);
  return (
    <Scene from={from} to={to}>
      {S1.xs.map((x, i) => (
        <Fall key={i} t={(i < 3 ? tKid : tAdult) + 260 + (i % 3) * 110} x={x} floor={S1.floor} h={800} dust={i === 2 || i === 5 ? COLORS.paper : undefined}>
          <Layer zz={20}><Pawn x={x} floor={S1.floor} h={S1.hs[i]} /></Layer>
        </Fall>
      ))}
      {plateIn > 0 && split < 0.02 ? (
        <Layer zz={80}>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${lerp(-500, 0, Math.min(1, plateIn))}px)` }}>
            <Puck x={960} y={S1.plateY} w={820} h={120} d={40} r={24} front={G_WHITE} side={SIDE_W}><div style={label(COLORS.ink, 60)}>One diagnosis</div></Puck>
          </div>
        </Layer>
      ) : null}
      {split >= 0.02 ? S1.xs.map((x, i) => {
        const p = Math.min(1.08, split);
        const tx = lerp(960 - 342 + i * 137, x, p), ty = lerp(S1.plateY, S1.floor - S1.hs[i] - 110, p);
        return (
          <Layer key={i} zz={80}>
            <Puck x={tx} y={ty} w={lerp(137, 104, clamp01(p))} h={lerp(120, 104, clamp01(p))} d={34} r={20} front={G_WHITE} side={SIDE_W}>
              <div style={{ opacity: clamp01(p * 2) }}>{MARKS[i](40)}</div>
            </Puck>
          </Layer>
        );
      }) : null}
      <Say y={810} t={tDiag + 500} text="No single diagnosis" size={52} color={COLORS.paper} />
    </Scene>
  );
};

// ═ the 80-bead tray (shared by S2, S3, S8, S20: same seats)
export const TRAY = { x: 960, y: 470, w: 820, h: 600, cols: 10, rows: 8, cell: 58, bead: 44 };
export const beadXY = (i: number): [number, number] => {
  const col = i % TRAY.cols, row = Math.floor(i / TRAY.cols);
  return [TRAY.x - ((TRAY.cols - 1) * TRAY.cell) / 2 + col * TRAY.cell, TRAY.y - 22 - ((TRAY.rows - 1) * TRAY.cell) / 2 + row * TRAY.cell];
};
const SHADES = ["radial-gradient(circle at 35% 30%, #8a8a8a, #2e2e2e)", "radial-gradient(circle at 35% 30%, #bdbdbd, #5e5e5e)", "radial-gradient(circle at 35% 30%, #e6e6e6, #8c8c8c)",
  "radial-gradient(circle at 35% 30%, #6a6a6a, #161616)", "radial-gradient(circle at 35% 30%, #d2d2d2, #747474)"];
export const beadShade = (i: number) => SHADES[(i * 7 + Math.floor(i / 10) * 3) % 5];
export const Bead: React.FC<{ x: number; y: number; i: number; bg?: string; d?: number }> = ({ x, y, i, bg, d = TRAY.bead }) => (
  <div style={{ ...abs(x - d / 2, y - d / 2), width: d, height: d, borderRadius: "50%", background: bg ?? beadShade(i), boxShadow: "0 6px 8px rgba(0,0,0,0.3)" }} />
);
export const TrayBase: React.FC<{ light?: boolean; children?: React.ReactNode }> = ({ light, children }) => (
  <>
    <div style={shadow(TRAY.x, TRAY.y + TRAY.h / 2 + 18, TRAY.w * 0.95, 0.35)} />
    <Puck x={TRAY.x} y={TRAY.y} w={TRAY.w} h={TRAY.h} d={60} r={48} front={light ? "linear-gradient(155deg,#f4f4f4,#d9d9d9)" : "linear-gradient(155deg,#4a4a4a,#2a2a2a)"} side={light ? SIDE_W : SIDE_I}>
      <div style={{ position: "absolute", inset: 18, borderRadius: 34, boxShadow: light ? "inset 0 8px 16px rgba(0,0,0,0.18)" : "inset 0 8px 16px rgba(0,0,0,0.55)" }} />
      {children}
    </Puck>
  </>
);

// ═ a nameplate docked flush on the tray's front rim (C9: on a solid face), dropping in on its word
export const TrayPlate: React.FC<{ t: number; text: string; zz?: number }> = ({ t, text, zz = 70 }) => {
  const { sp } = useVx();
  const p = sp(t - 260, 12, 170);
  if (p <= 0) return null;
  return (
    <Layer zz={zz}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${lerp(-300, 0, Math.min(1, p))}px)`, opacity: clamp01(p * 4) }}>
        <Puck x={TRAY.x} y={TRAY.y + TRAY.h / 2 - 22} w={540} h={60} d={30} r={16} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 40)}>{text}</div></Puck>
      </div>
    </Layer>
  );
};

// ═ S2 ─ "Among those with a known genetic cause, more than eighty different genes were involved."
export const EightyGenes: React.FC<Win> = ({ from, to }) => {
  const { ms, drop } = useVx();
  const tTray = c("known", from), tEighty = c("eighty", from), tGenes = c("genes", from);
  // the beads pour row by row: the first lands ~1.4s before "eighty", the LAST lands ON "eighty" (M5)
  const first = tEighty - 1400;
  return (
    <Scene from={from} to={to}>
      <Fall t={tTray - 200} x={TRAY.x} floor={TRAY.y + TRAY.h / 2} h={700} dust={COLORS.ink}>
        <Layer zz={10}><TrayBase light /></Layer>
      </Fall>
      <Layer zz={50}>
        {Array.from({ length: 80 }, (_, i) => {
          const [x, y] = beadXY(i);
          const land = first + i * (1400 / 79);
          const d = drop(land - 340, 520, 340);
          if (!d.on) return null;
          return <div key={i} style={{ position: "absolute", inset: 0, transformOrigin: `${x}px ${y + 23}px`, transform: `translateY(${d.dy}px) scale(${d.sx}, ${d.sy})` }}><Bead x={x} y={y} i={i} /></div>;
        })}
      </Layer>
      <TrayPlate t={tGenes} text="80+ different genes" />
      {ms < 0 ? null : null}
    </Scene>
  );
};

// ═ S3 ─ "What they did share was a group of severe epilepsies called developmental and epileptic encephalopathies, or DEEs.
//        Seizures, and delayed development."
export const BandCinch: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tShare = c("share", from), tGroup = c("group", from), tDev = c("developmental", from), tDees = c("DEEs.", from), tSeiz = c("Seizures,", from);
  // the tray is already in place (it carried over from S2 through the wipe); the red band drops from depth over the whole tray
  // on "group" and cinches (scale 1.25 → 1 with one overshoot)
  const band = sp(tGroup - 250, 9, 140);
  const plate = sp(tDees - 300, 11, 170);
  const nameOut = EASE_IO(k(tDees - 200, 300));
  const BW = TRAY.w + 70, BH = TRAY.h + 70;
  return (
    <Scene from={from} to={to}>
      <Layer zz={10}><TrayBase light /></Layer>
      <Layer zz={50}>{Array.from({ length: 80 }, (_, i) => { const [x, y] = beadXY(i); return <Bead key={i} x={x} y={y} i={i} />; })}</Layer>
      {band > 0 ? (
        <Layer zz={90}>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${TRAY.x}px ${TRAY.y}px`,
            transform: `translateZ(${lerp(700, 0, Math.min(1, band))}px) scale(${lerp(1.25, 1, band)})`, opacity: clamp01(band * 4) }}>
            {Array.from({ length: 8 }, (_, j) => (
              <div key={j} style={{ ...abs(TRAY.x - BW / 2, TRAY.y - BH / 2), width: BW, height: BH, borderRadius: 70, boxSizing: "border-box",
                border: `28px solid ${j === 7 ? "transparent" : "#9e1119"}`, transform: `translateZ(${-20 + j * 6}px)` }} />
            ))}
            <div style={{ ...abs(TRAY.x - BW / 2, TRAY.y - BH / 2), width: BW, height: BH, borderRadius: 70, boxSizing: "border-box", border: "28px solid transparent",
              background: "linear-gradient(155deg,#ff6a71,#F4212D 55%,#b5121b) border-box", WebkitMask: "linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor",
              maskComposite: "exclude", transform: "translateZ(28px)", filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.5))" }} />
          </div>
        </Layer>
      ) : null}
      {nameOut < 1 ? <div style={{ opacity: 1 - nameOut }}><Say y={850} t={tDev} text="Developmental and epileptic encephalopathies" size={50} color={COLORS.paper} /></div> : null}
      {plate > 0 ? (
        <Layer zz={110}>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${lerp(-420, 0, Math.min(1, plate))}px)` }}>
            <Puck x={TRAY.x} y={TRAY.y + BH / 2 + 24 + 62} w={720} h={124} d={46} r={28} front={G_WHITE} side={SIDE_W}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, lineHeight: 1 }}>
                <div style={label(COLORS.ink, 64)}>DEEs</div>
                <Pop t={tSeiz}><div style={label("#555", 34)}>Seizures and delayed development</div></Pop>
              </div>
            </Puck>
          </div>
        </Layer>
      ) : null}
      {tShare < 0 ? null : null}
    </Scene>
  );
};

// ═ a round ribbed screw cap
const RIBS = "repeating-linear-gradient(90deg, #3a3a3a 0 9px, #161616 9px 17px)";
const Cap: React.FC<{ x: number; y: number }> = ({ x, y }) => <Puck x={x} y={y} w={230} h={74} d={150} r="20px 20px 14px 14px" front={RIBS} side="#222" />;

// ═ the medicine bottle, upright (centre x, bottom y): plain white body with a red band, grey neck; open (no cap) → a dark round mouth
const Bottle: React.FC<{ x: number; base: number; open?: boolean }> = ({ x, base, open }) => (
  <>
    <Puck x={x} y={base - 200} w={300} h={400} d={140} r={60} front={G_WHITE} side={SIDE_W}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ width: 190, height: 14, borderRadius: 7, background: COLORS.accent }} />
        <div style={{ width: 150, height: 10, borderRadius: 5, background: "#cfcfcf" }} />
        <div style={{ width: 150, height: 10, borderRadius: 5, background: "#cfcfcf" }} />
      </div>
    </Puck>
    <Puck x={x} y={base - 420} w={200} h={44} d={120} r={12} front={G_GREY} side={SIDE_W} />
    {open ? <div style={{ ...abs(x - 80, base - 452), width: 160, height: 26, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 60%, #000 0%, #1a1a1a 70%, #444 100%)", transform: "translateZ(62px)" }} />
      : <Cap x={x} y={base - 470} />}
  </>
);

// ═ S4 ─ "Today, no seizure medicine is approved to treat seizures across all DEEs."
const S4 = { x: 600, floor: 830, dishX: 1060 };
export const BottleTips: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tMed = c("medicine", from), tApproved = c("approved", from), tAcross = c("across", from), tAll = c("all", from);
  // the bottle drops on "medicine" beside an empty dish; its cap pops off on "approved" and lands on the floor at the left;
  // on "across" the open bottle swings up and over the dish, mouth down (125°, square overshoot-free): nothing falls out
  const cap = sp(tApproved, 10, 140);
  const tip = sp(tAcross - 200, 14, 120);
  const ang = lerp(0, 125, Math.min(1, tip));
  const cx = lerp(S4.x, S4.dishX - 205, Math.min(1, tip)), cy = lerp(S4.floor - 220, S4.floor - 330, Math.min(1, tip));
  // the bottle's mouth after the 125° turn sits at centre + (190, 133); three pills drop from it into TWO of the seven cells
  const mouthX = S4.dishX - 15, mouthY = S4.floor - 197;
  const ORG = { x: S4.dishX + 40, w: 600, h: 64, n: 7 };
  const cellX = (i: number) => ORG.x - ORG.w / 2 + 16 + ((ORG.w - 32) / ORG.n) * (i + 0.5);
  const PILLS = [{ cell: 2, dx: -12, t: tAcross + 250 }, { cell: 3, dx: 0, t: tAcross + 380 }, { cell: 2, dx: 14, t: tAcross + 510 }];
  return (
    <Scene from={from} to={to}>
      {/* a seven-cell pill organiser (one cell per DEE) drops in; most cells stay empty */}
      <Fall t={tMed - 300} x={ORG.x} floor={S4.floor} h={600}>
        <Layer zz={0}>
          <div style={shadow(ORG.x, S4.floor + 4, ORG.w + 20, 0.3)} />
          <Puck x={ORG.x} y={S4.floor - ORG.h / 2} w={ORG.w} h={ORG.h} d={200} r="12px 12px 22px 22px" front={G_WHITE} side={SIDE_W}>
            {Array.from({ length: ORG.n }, (_, i) => (
              <div key={i} style={{ ...abs(cellX(i) - (ORG.x - ORG.w / 2) - 32, 10), width: 64, height: 40, borderRadius: 10, background: "linear-gradient(180deg,#bdbdbd,#e2e2e2)", boxShadow: "inset 0 6px 8px rgba(0,0,0,0.25)" }} />
            ))}
          </Puck>
        </Layer>
      </Fall>
      {PILLS.map((p, j) => {
        const f = k(p.t, 320);
        if (f <= 0) return null;
        const g = f * f; // gravity
        const x = lerp(mouthX, cellX(p.cell) + p.dx, f), y = lerp(mouthY, S4.floor - ORG.h + 22, g);
        return <Layer key={j} zz={25}><div style={{ ...abs(x - 22, y - 12), width: 44, height: 24, borderRadius: 12, background: "radial-gradient(ellipse at 35% 30%, #ff7a80, #c8121c)", boxShadow: "0 3px 5px rgba(0,0,0,0.3)", transform: `translateZ(112px) rotate(${lerp(-40, 8 * (j - 1), f)}deg)` }} /></Layer>;
      })}
      <Fall t={tMed} x={S4.x} floor={S4.floor} h={900} dust={COLORS.ink}>
        <Layer zz={20}>
          <div style={shadow(cx, S4.floor + 6, lerp(340, 200, Math.min(1, tip)), lerp(0.3, 0.15, Math.min(1, tip)))} />
          {/* the whole bottle turns about its own centre while that centre travels over the dish */}
          <div style={{ position: "absolute", inset: 0, transform: `translate(${cx - S4.x}px, ${cy - (S4.floor - 220)}px)` }}>
            {/* pivot = the bottle centre (x, floor-220) */}
            <div style={{ position: "absolute", inset: 0, transformOrigin: `${S4.x}px ${S4.floor - 220}px`, transform: `rotate(${ang}deg)` }}>
              <Bottle x={S4.x} base={S4.floor} open={cap > 0} />
            </div>
          </div>
        </Layer>
      </Fall>
      {cap > 0 ? (
        <Layer zz={30}>
          {cap >= 0.98 ? <div style={shadow(S4.x - 300, S4.floor + 4, 240, 0.3)} /> : null}
          <div style={{ position: "absolute", inset: 0, transform: `translate(${lerp(0, -300, Math.min(1, cap))}px, ${lerp(0, 433, Math.min(1, cap)) - 260 * Math.sin(Math.min(1, cap) * Math.PI)}px)` }}>
            <Cap x={S4.x} y={S4.floor - 470} />
          </div>
        </Layer>
      ) : null}
      <Say y={190} t={tAll} text="No seizure medicine approved across all DEEs" size={56} color={COLORS.ink} />
    </Scene>
  );
};

// ═ the tablet standing on its edge (a disc seen face-on): white, embossed name
export const Tablet: React.FC<{ x: number; y: number; d?: number; name?: React.ReactNode; spin?: number }> = ({ x, y, d = 240, name, spin = 0 }) => (
  <Puck x={x} y={y} w={d} h={d} d={d * 0.26} r="50%" front="radial-gradient(circle at 36% 30%, #ffffff 0%, #f2f2f2 50%, #c9c9c9 100%)" side="#b4b4b4">
    <div style={{ position: "absolute", inset: d * 0.06, borderRadius: "50%", boxShadow: "inset 0 5px 8px rgba(255,255,255,0.9), inset 0 -6px 10px rgba(0,0,0,0.18)" }} />
    <div style={{ transform: `rotate(${spin}deg)` }}>{name}</div>
  </Puck>
);


// ═ S5 ─ "Now the Danish drugmaker Lundbeck says its pill, bexicaserin, has passed a phase three trial built across that whole group."
const S5 = { slabY: 840, x: 960, d: 280, farZ: -1100, nearZ: 160, frameW: 640, lintelY: 300 };
export const BurstsThrough: React.FC<Win> = ({ from, to }) => {
  const { k, sp, z } = useVx();
  const tLund = c("Lundbeck", from), tPill = c("pill,", from), tName = c("bexicaserin,", from), tHas = c("has", from), tPassed = c("passed", from);
  const R = S5.d / 2, ty = S5.slabY - 60 - R;
  // the tablet flies in from the far distance to a far seat on "pill," (name prints on "bexicaserin,"); the Phase 3 frame drops in
  // front of it and its paper rises (hiding it) on "has"; on "passed" the tablet bursts THROUGH the paper toward the camera and lands
  // on the slab (thump); the two paper halves fall flat forward and are gone
  const arrive = sp(tPill - 500, 13, 130);
  const tz0 = lerp(-4000, S5.farZ, Math.min(1, arrive));
  const burst = EASE(k(tPassed, 420));
  const tz = lerp(tz0, S5.nearZ, burst);
  const thump = sp(tPassed + 420, 7, 230);
  const bob = burst >= 1 ? -18 * Math.sin(Math.min(1, thump) * Math.PI) * (1 - Math.min(1, thump)) : 0;
  const paperUp = EASE(k(tHas - 150, 350));
  const tear = k(tPassed + 120, 520);
  const PW = S5.frameW - 60, PH = S5.slabY - 60 - S5.lintelY - 40, PT = S5.lintelY + 40;
  return (
    <Scene from={from} to={to}>
      {arrive > 0 ? (
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `${z(tz)}translateY(${bob}px)` }}>
          <div style={shadow(S5.x, S5.slabY - 44, S5.d * 0.8, 0.3 * burst)} />
          <Tablet x={S5.x} y={ty} d={S5.d} name={<Pop t={tName}><div style={label(COLORS.ink, 38)}>bexicaserin</div></Pop>} />
        </div>
      ) : null}
      {/* the Phase 3 frame: two posts and a lintel standing on the slab; the paper fills the opening */}
      <Fall t={tLund + 150} x={S5.x} floor={S5.slabY - 60} h={700}>
        <Layer zz={0}>
          <div style={shadow(S5.x, S5.slabY - 54, S5.frameW + 160, 0.35)} />
          {[-1, 1].map((s) => <Puck key={s} x={S5.x + (s * S5.frameW) / 2} y={(S5.lintelY + S5.slabY - 60) / 2} w={46} h={S5.slabY - 60 - S5.lintelY} d={46} r={14} front={G_WHITE} side={SIDE_W} />)}
          <Puck x={S5.x} y={S5.lintelY - 14} w={S5.frameW + 80} h={118} d={50} r={22} front={G_WHITE} side={SIDE_W}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, lineHeight: 1 }}>
              <div style={label(COLORS.ink, 46)}>Phase 3</div><div style={label("#666", 28)}>Lundbeck · Denmark</div>
            </div>
          </Puck>
        </Layer>
      </Fall>
      {paperUp > 0 ? [0, 1].map((h) => {
        const fall = tear > 0 ? EASE(clamp01((tear - h * 0.15) / 0.85)) : 0;
        return (
          <Layer key={h} zz={4}>
            <div style={{ ...abs(S5.x - PW / 2 + (h * PW) / 2, PT + PH * (1 - paperUp)), width: PW / 2, height: PH * paperUp, background: "linear-gradient(180deg,#3c3c3c,#1c1c1c)",
              borderRadius: h === 0 ? "10px 0 0 10px" : "0 10px 10px 0", boxShadow: "0 8px 20px rgba(0,0,0,0.25)", transformOrigin: h === 0 ? "0% 50%" : "100% 50%",
              transform: `rotateY(${(h === 0 ? 62 : -62) * fall}deg)`,
              clipPath: h === 0 ? "polygon(0 0, 100% 0, 88% 22%, 100% 46%, 86% 70%, 100% 100%, 0 100%)" : "polygon(0 0, 100% 0, 100% 100%, 0 100%, 14% 70%, 0 46%, 12% 22%)" }} />
          </Layer>
        );
      }) : null}
    </Scene>
  );
};
