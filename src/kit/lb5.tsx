// KIT · lb5 — chunk 5 (2:03–2:31, "Our view"): S19 a tall narrow "Size" column, then a wide "Width" slab stretches out under it,
// S20 the 80-bead tray returns (same seats, band now ink) and the tablet HOVERS over it (a test), S21 a label roll unrolls wide
// but hovers above the carton (still an if), S22 a sealed "Full data" envelope lands on a 2027 podium and stays sealed.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_GREY, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, SIDE_I, useVx, type Win } from "./lb";
import { Bead, beadXY, SIDE_W, Tablet, TRAY, TrayBase, TrayPlate } from "./lb1";

// ═ S19 ─ "In our view, the size of the effect is not the most interesting part. The width is."
const S19 = { x: 960, slabY: 780, slabH: 120, slabW: 1320, colW: 170, colH: 440 };
export const WidthSlab: React.FC<Win> = ({ from, to }) => {
  const { k, sp, z } = useVx();
  const tSize = c("size", from), tThe = c("The", c("part.", from));
  // a tall narrow "Size" column flies in from depth on "size" and stands; on "The width" a wide slab stretches out from under
  // its foot to both sides (one overshoot, stops): the width, not the height, is the story
  const col = sp(tSize - 200, 12, 160);
  const st = sp(tThe - 150, 10, 150);
  const slabTop = S19.slabY - S19.slabH / 2;
  return (
    <Scene from={from} to={to}>
      {col > 0.95 ? (
        <Layer zz={0}>
          <div style={shadow(S19.x, S19.slabY + S19.slabH / 2 + 6, S19.slabW * lerp(0.13, 1, Math.min(1, st)), 0.35)} />
          <div style={{ position: "absolute", inset: 0, transformOrigin: `${S19.x}px ${S19.slabY}px`, transform: `scaleX(${lerp(0.13, 1, st)})` }}>
            <Puck x={S19.x} y={S19.slabY} w={S19.slabW} h={S19.slabH} d={200} r={30} front={G_WHITE} side={SIDE_W} />
          </div>
          {/* the word sits on the slab face unscaled (no stretched type) */}
          <div style={{ ...abs(S19.x - 300, S19.slabY - 40), width: 600, height: 80, display: "flex", justifyContent: "center", alignItems: "center", transform: "translateZ(101px)", opacity: clamp01((st - 0.6) * 4) }}>
            <div style={label(COLORS.ink, 66)}>Width</div>
          </div>
        </Layer>
      ) : null}
      {col > 0 ? (
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(lerp(-2400, 0, Math.min(1.03, col))) }}>
          <div style={shadow(S19.x, slabTop + 4, S19.colW + 30, 0.35)} />
          <Puck x={S19.x} y={slabTop - S19.colH / 2} w={S19.colW} h={S19.colH} d={150} r={30} front={G_WHITE} side={SIDE_W}><div style={label(COLORS.ink, 44)}>Size</div></Puck>
        </div>
      ) : null}
    </Scene>
  );
};

// ═ S20 ─ "A trial that spans more than eighty genetic causes is a test of whether one drug can serve a group that has never had a
//        shared treatment."  (spine callback: the S2/S3 tray, same seats; K3: the band goes ink, the tablet's name takes the red)
export const TabletHovers: React.FC<Win> = ({ from, to }) => {
  const { k, sp, z } = useVx();
  const tEighty = c("eighty", from), tTest = c("test", from), tDrug = c("drug", from);
  const BW = TRAY.w + 16, BH = TRAY.h + 16;
  // the tray drops back into its seat with its band (now ink); "80+ genetic causes" docks on the rim on "eighty"; on "test" the
  // tablet comes down out of depth and HOVERS in front of the tray (gap + shadow on the beads): it is a test, not a result
  const fly = EASE(k(tTest, 800));
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={TRAY.x} floor={TRAY.y + BH / 2} h={700} dust={COLORS.paper}>
        <Layer zz={10}><TrayBase light /></Layer>
        <Layer zz={50}>{Array.from({ length: 80 }, (_, i) => { const [x, y] = beadXY(i); return <Bead key={i} x={x} y={y} i={i} />; })}</Layer>
        <Layer zz={90}>
          <div style={{ ...abs(TRAY.x - BW / 2, TRAY.y - BH / 2), width: BW, height: BH, borderRadius: 54, boxSizing: "border-box", border: "7px solid transparent",
            background: "linear-gradient(155deg,#bdbdbd,#8f8f8f 55%,#6a6a6a) border-box", WebkitMask: "linear-gradient(#000 0 0) padding-box, linear-gradient(#000 0 0)", WebkitMaskComposite: "xor",
            maskComposite: "exclude", filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.5))" }} />
          {/* the strap's buckle: it is a band round the group (S3), not a screen bezel */}
          <div style={{ ...abs(TRAY.x + 330, TRAY.y + BH / 2 - 26), width: 64, height: 46, borderRadius: 8, border: "7px solid #9a9a9a", boxSizing: "border-box", background: "rgba(0,0,0,0.25)" }}>
            <div style={{ position: "absolute", left: 22, top: 4, width: 6, height: 26, borderRadius: 3, background: "#9a9a9a" }} />
          </div>
        </Layer>
      </Fall>
      <TrayPlate t={tEighty} text="80+ genetic causes" zz={95} />
      {fly > 0 ? (
        <>
          <Layer zz={60}><div style={{ ...shadow(TRAY.x, TRAY.y - TRAY.h / 2 + 36, 190 * fly, 0.6 * fly), transform: "none" }} /></Layer>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(lerp(-1800, 0, fly)) }}>
            <Tablet x={TRAY.x} y={lerp(TRAY.y - TRAY.h / 2 - 600, TRAY.y - TRAY.h / 2 - 140, fly)} d={170} name={<Pop t={tDrug}><div style={label(COLORS.accent, 23)}>bexicaserin</div></Pop>} />
          </div>
        </>
      ) : null}
    </Scene>
  );
};

// ═ S21 ─ "If regulators accept that design, the label could be broad as well. That is still an if."
// NEW: label-hits-gate — the regulator's gate drops on "accept"; the carton drops on "label"; on "could be broad" its label unrolls
// out of the carton toward the gate, wider than the box, and STOPS against the shut gate (small recoil); "Still an if" lands on the gate
const S21 = { cx: 540, floor: 830, boxW: 280, boxH: 360, gx: 1420, gW: 380, gH: 500, stripH: 110 };
export const LabelHitsGate: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tAccept = c("accept", from), tLabel = c("label", from), tBe = c("be", tLabel), tStill = c("still", from);
  const sy = S21.floor - S21.boxH * 0.52;
  const left = S21.cx + S21.boxW / 2 - 6, stop = S21.gx - S21.gW / 2 - 80;
  const un = EASE_IO(k(tBe, 560));
  const right = lerp(left + 60, stop, un);
  const gTop = S21.floor - S21.gH;
  return (
    <Scene from={from} to={to}>
      <Fall t={tAccept + 300} x={S21.gx} floor={S21.floor} h={700} dust={COLORS.ink}>
        <Layer zz={0}>
          <div style={shadow(S21.gx, S21.floor + 4, S21.gW + 80, 0.35)} />
          {/* a gate: two posts, a solid shut panel, a padlock */}
          <Puck x={S21.gx} y={S21.floor - 40 - (S21.gH - 120) / 2} w={S21.gW - 100} h={S21.gH - 120} d={60} r={10} front="linear-gradient(160deg,#4a4a4a,#262626)" side="#151515">
            <div style={{ position: "absolute", left: (S21.gW - 100) / 2 - 30, top: 250, width: 60, height: 54, borderRadius: 10, background: "linear-gradient(160deg,#d8d8d8,#9a9a9a)" }} />
            <div style={{ position: "absolute", left: (S21.gW - 100) / 2 - 20, top: 222, width: 40, height: 44, borderRadius: "20px 20px 0 0", border: "8px solid #b8b8b8", borderBottom: "none", boxSizing: "border-box" }} />
          </Puck>
          {[-1, 1].map((sd) => <Puck key={sd} x={S21.gx + sd * (S21.gW / 2 - 25)} y={S21.floor - S21.gH / 2} w={50} h={S21.gH} d={70} r={14} front={G_INK} side={SIDE_I} />)}
        </Layer>
      </Fall>
      <Fall t={tLabel + 100} x={S21.cx} floor={S21.floor} h={700} dust={COLORS.ink}>
        <Layer zz={0}>
          <div style={shadow(S21.cx, S21.floor + 4, S21.boxW + 60, 0.3)} />
          <Puck x={S21.cx} y={S21.floor - S21.boxH / 2} w={S21.boxW} h={S21.boxH} d={200} r={18} front={G_WHITE} side={SIDE_W}>
            {/* the bexicaserin tablet printed on the box: it is the medicine's carton */}
            <div style={{ position: "absolute", left: S21.boxW / 2 - 55, top: 40, width: 110, height: 110, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%,#ffffff,#d6d6d6)", boxShadow: "0 0 0 6px #c4c4c4, 0 6px 10px rgba(0,0,0,0.2)" }}>
              <div style={{ position: "absolute", left: 14, right: 14, top: 53, height: 4, borderRadius: 2, background: "#b0b0b0" }} />
            </div>
          </Puck>
        </Layer>
      </Fall>
      {un > 0 ? (
        <Layer zz={110}>
          <div style={{ ...abs(left, sy - S21.stripH / 2), width: right - left, height: S21.stripH, borderRadius: 18, background: "linear-gradient(180deg,#ffffff,#ececec)",
            boxShadow: "0 10px 18px rgba(0,0,0,0.18)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
            {[16, S21.stripH - 22].map((y) => <div key={y} style={{ position: "absolute", left: 30, right: 60, top: y, height: 5, borderRadius: 3, background: "#d0d0d0" }} />)}
            <div style={{ ...label(COLORS.ink, 50), opacity: clamp01((un - 0.55) * 3), whiteSpace: "nowrap" }}>Broad label</div>
          </div>
          <Puck x={right} y={sy} w={56} h={S21.stripH + 30} d={56} r={28} front={G_WHITE} side={SIDE_W} />
        </Layer>
      ) : null}
      <Fall t={tStill} x={S21.gx} floor={gTop + 210} h={600}>
        <Layer zz={70}>
          <Puck x={S21.gx} y={gTop + 160} w={250} h={100} d={60} r={22} front={G_RED} side="#9e1119"><div style={label(COLORS.paper, 40)}>Still an if</div></Puck>
        </Layer>
      </Fall>
    </Scene>
  );
};

// ═ S22 ─ "And these are headline results. Full data come through scientific presentations in 2027, which is where the detail by
//        subgroup should appear."
// NEW: envelope-to-lectern — "Headline results" line; a lectern (mic + level shelf) rises on "Full data"; the sealed envelope flies
// out of depth on "presentations" and lands flush on the shelf on "2027,"; "subgroup detail expected" prints on it (hedged like the VO)
const S22 = { x: 960, floor: 860, bodyW: 380, bodyH: 300, shelfW: 500, shelfH: 34, envW: 400, envH: 250 };
export const EnvelopeLectern: React.FC<Win> = ({ from, to }) => {
  const { k, sp, z } = useVx();
  const tHead = c("headline", from), tFull = c("Full", from), tPres = c("presentations", from), t2027 = c("2027,", from), tSub = c("subgroup", from);
  const rise = sp(tFull, 11, 170);
  const ly = lerp(520, 0, Math.min(1.04, rise));
  const shelfTop = S22.floor - S22.bodyH - S22.shelfH;
  const fly = EASE(k(tPres, Math.max(400, t2027 - tPres)));
  const sq = 1;
  return (
    <Scene from={from} to={to}>
      <Say y={150} t={tHead} text="Headline results" size={58} color={COLORS.paper} out={tPres} />
      {rise > 0 ? (
        <Layer zz={0} style={{ transform: `translateY(${ly}px)`, opacity: clamp01(rise * 3) }}>
          <div style={shadow(S22.x, S22.floor + 6, S22.bodyW + 80, 0.45)} />
          {/* mic stem + head behind the shelf */}
          <div style={{ ...abs(S22.x + S22.shelfW / 2 - 20, shelfTop - 150), width: 10, height: 160, borderRadius: 5, background: "#8a8a8a" }} />
          <Puck x={S22.x + S22.shelfW / 2 - 15} y={shelfTop - 160} w={44} h={60} d={40} r={22} front={G_GREY} side={SIDE_W} />
          <Puck x={S22.x} y={S22.floor - S22.bodyH / 2} w={S22.bodyW} h={S22.bodyH} d={200} r="16px 16px 10px 10px" front={G_GREY} side={SIDE_W}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, lineHeight: 1 }}>
              <div style={label(COLORS.ink, 34)}>Presentations</div><div style={label(COLORS.ink, 64)}>2027</div>
            </div>
          </Puck>
          <Puck x={S22.x} y={shelfTop + S22.shelfH / 2} w={S22.shelfW} h={S22.shelfH} d={220} r={10} front={G_WHITE} side={SIDE_W} />
          <div style={shadow(S22.x, shelfTop + 4, S22.envW * 0.8, 0.35 * clamp01(fly * 2 - 1))} />
        </Layer>
      ) : null}
      {fly > 0 ? (
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(lerp(-2200, 30, fly)) }}>
          <div style={{ position: "absolute", inset: 0, transformOrigin: `${S22.x}px ${shelfTop}px`, transform: `scaleY(${sq})` }}>
            <Puck x={S22.x} y={lerp(shelfTop - 500, shelfTop - S22.envH / 2 - 55, fly)} w={S22.envW} h={S22.envH} d={30} r={16} front={G_WHITE} side={SIDE_W} clip>
              {/* the closed flap and the wax seal: sealed */}
              <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: S22.envH * 0.5, background: "linear-gradient(180deg,#f2f2f2,#dcdcdc)", clipPath: "polygon(0 0,100% 0,50% 100%)" }} />
              <div style={{ position: "absolute", left: S22.envW / 2 - 28, top: S22.envH * 0.5 - 32, width: 56, height: 56, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #ff5a62, #b5121b)", boxShadow: "0 4px 8px rgba(0,0,0,0.35)" }} />
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, lineHeight: 1 }}>
                <div style={label(COLORS.ink, 44)}>Full data</div>
                <Pop t={tSub}><div style={label("#666", 24)}>subgroup detail expected</div></Pop>
              </div>
            </Puck>
          </div>
        </div>
      ) : null}
    </Scene>
  );
};
