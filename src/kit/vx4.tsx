// KIT · vx4 — chunk 4 (1:32–1:56): S12 shutters roll up on the rivals, S13 the clamp plugs two targets, S14 one scanner, then the kidney drains.
import React from "react";
import { abs, c, clamp01, COLORS, DARK, EASE_IO, Face, Fall, G_INK, G_RED, G_STONE, G_WHITE, KIDNEY, label, Layer, lerp, PathSolid, Puck, Say, Scene, shadow, SIDE_I, SIDE_W, useVx, Vial, type Win } from "./vx";
import { Print } from "./ryb1b";
import { Scatter } from "./v2style";

// S12 (ink) ─ "Now look at the competition. Otsuka's Voyxact has had accelerated approval since November 2025. Vera's Trutakna got its own this July,"
const B12 = { xs: [560, 1360], w: 560, top: 150, floor: 880 };
export const Shutters: React.FC<Win> = ({ from, to }) => {
  const { ms, k, z } = useVx();
  const tComp = c("competition.", from);
  const up = [c("Voyxact has", from), c("Trutakna got", from)], acc = [c("accelerated approval", from), c("got its", from)], dt = [c("November 2025", from), c("this July", from) - 260];
  return (
    <Scene from={from} to={to}>
      {B12.xs.map((x, i) => {
        const r = EASE_IO(k(up[i] - 420, 560)), H = B12.floor - B12.top - 90;
        return (
          <Fall key={i} t={tComp + i * 150} x={x} floor={B12.floor} dust={COLORS.paper}>
            <Puck x={x} y={B12.top + 45 + H / 2} w={B12.w} h={H + 40} d={30} r={20} front="linear-gradient(180deg,#2b2b2b,#1b1b1b)" side="#0d0d0d" />
            <Layer zz={30}><Vial x={x} base={590} name={["Voyxact", "Trutakna"][i]} s={1.06} />
              <Puck x={x} y={690} w={B12.w - 70} h={200} d={60} r={24} front={G_STONE} side={SIDE_W}><Face rows={[[ms >= acc[i] - 60 ? "ACCELERATED APPROVAL" : " ", 34], [ms >= dt[i] - 60 ? ["NOV 2025", "JUL 2026"][i] : " ", 76, COLORS.accent]]} gap={14} /></Puck></Layer>
            {r < 1 ? <Layer zz={78}><div style={{ ...abs(x - B12.w / 2 + 12, B12.top + 60), width: B12.w - 24, height: H, transformOrigin: "50% 0%", transform: `scaleY(${1 - 0.97 * r})`, borderRadius: 10, background: "repeating-linear-gradient(180deg, #f2f2f2 0 46px, #b9b9b9 46px 54px)" }}>
              {r < 0.05 ? <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ background: "#f2f2f2", padding: "24px 44px", borderRadius: 20 }}><div style={label(COLORS.ink, 76)}>{`RIVAL ${i + 1}`}</div></div></div> : null}</div></Layer> : null}
            <Puck x={x} y={B12.top + 30} w={B12.w + 50} h={100} d={150} r={26} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 50)}>{ms >= up[i] - 300 ? ["OTSUKA", "VERA"][i] : ""}</div></Puck>
            <Puck x={x - B12.w / 2 - 4} y={(B12.top + B12.floor) / 2 + 30} w={34} h={B12.floor - B12.top - 60} d={120} r={12} front={G_INK} side={SIDE_I} />
            <Puck x={x + B12.w / 2 + 4} y={(B12.top + B12.floor) / 2 + 30} w={34} h={B12.floor - B12.top - 60} d={120} r={12} front={G_INK} side={SIDE_I} />
          </Fall>
        );
      })}
      <div style={{ transform: z(0) || undefined }} />
    </Scene>
  );
};

// S13 (red) ─ "and it blocks the same two targets as povetacicept, BAFF and APRIL."
const S13 = { x: 960, y: 250, arm: 440, socks: [600, 1320], sy: 625 };
export const TwoTargets: React.FC<Win> = ({ from, to }) => {
  const { ms, sp } = useVx();
  const tBl = c("same two", from) - 60, tTg = c("targets as", from), tPo = c("povetacicept, BAFF", from), tB = c("BAFF, and", from), tA = c("APRIL.", from);
  const dock = [tB, tA].map((t) => (ms < t - 200 ? 0 : sp(t - 200, 12, 170)));
  const reach = Math.atan2(S13.socks[1] - S13.x - 110, S13.sy - 90 - S13.y) * (180 / Math.PI);
  return (
    <Scene from={from} to={to}>
      {S13.socks.map((x, i) => {
        const p = ms < tTg - 120 + i * 120 ? 0 : sp(tTg - 120 + i * 120, 11, 160);
        return p > 0 ? <Layer key={i} style={{ transform: `translateY(${lerp(560, 0, p)}px)` }}>
          <Puck x={x} y={S13.sy + 90} w={420} h={300} d={150} r="210px 210px 30px 30px" front={dock[i] > 0.6 ? "linear-gradient(155deg,#5a5a5a,#2b2b2b 60%,#181818)" : G_WHITE} side={dock[i] > 0.6 ? SIDE_I : SIDE_W}>
            <div style={{ marginTop: 60 }}><Face rows={[[["BAFF", "APRIL"][i], 86], [dock[i] > 0.6 ? "BLOCKED" : " ", 44]]} color={dock[i] > 0.6 ? COLORS.paper : COLORS.ink} gap={14} /></div></Puck></Layer> : null;
      })}
      <Fall t={tBl} x={S13.x} floor={S13.y + 100} h={700}>
        {[-1, 1].map((s, i) => (
          <Layer key={s} zz={90}><div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${S13.x + s * 120}px ${S13.y + 20}px`, transform: `rotate(${s * lerp(-84, -reach * 0.78, dock[i])}deg)` }}>
            <Puck x={S13.x + s * 120} y={S13.y + 20 + S13.arm / 2 - 30} w={74} h={S13.arm - 20} d={50} r={37} front={G_WHITE} side={SIDE_W} />
            <Puck x={S13.x + s * 120} y={S13.y + S13.arm - 10} w={120} h={60} d={70} r={30} front={G_INK} side={SIDE_I} />
          </div></Layer>
        ))}
        <Puck x={S13.x} y={S13.y} w={520} h={200} d={160} r={100} front={G_INK} side={SIDE_I} style={{ transform: "translateZ(110px)" }}><div style={label(COLORS.paper, 80)}>Trutakna</div></Puck>
      </Fall>
      {[tB, tA].map((t, i) => <Scatter key={i} x={S13.socks[i]} y={S13.sy - 60} t={t} seed={i + 3} n={6} zz={120} />)}
      <Say y={900} t={tPo - 60} text="SAME TWO TARGETS AS POVETACICEPT" size={52} color={COLORS.paper} />
    </Scene>
  );
};

// S14 (paper) ─ "Both were cleared on that same early marker. … how fast the kidney loses function over two years."
const G14 = { x: 960, floor: 850 };
const K14 = { x: 960, y: 420, s: 1 };
export const OneMarker: React.FC<Win> = ({ from, to }) => {
  const { k, sp, ms } = useVx();
  const tCl = c("cleared on", from), tMk = c("early marker.", from), tSince = c("Since then", from), tMat = c("matters more", from), tPat = c("patient,", from), tHow = c("how fast", from), tLo = c("loses function", from), tTwo = c("two years.", from);
  const out = tSince + 60;
  const ride = (i: number) => EASE_IO(k(tCl - 200 + i * 560, 900));
  const lv = EASE_IO(clamp01((ms - (tLo - 100)) / (tTwo - tLo + 400)));
  const yL = lerp(60, 330, lv);
  const rail = sp(tPat, 12, 150);
  return (
    <Scene from={from} to={to}>
      {ms < out + 420 ? <>
        {[0, 1].map((i) => { const p = ride(i), q = EASE_IO(k(out, 420)); return p > 0 && q < 1 ? <Layer key={i} zz={0} style={{ transform: `translateX(${lerp(-900, [560, 310][i], p) + 1700 * q}px)` }}>
          <div style={shadow(960, G14.floor, 240, 0.25)} /><Vial x={960} base={G14.floor - 4} name={["Voyxact", "Trutakna"][i]} s={1.12} /></Layer> : null; })}
        <Fall t={from + 320} x={G14.x} floor={G14.floor} out={out}>
          {[-270, 270].map((o) => <Puck key={o} x={G14.x - 190 + o} y={560} w={90} h={580} d={120} r={40} front={G_INK} side={SIDE_I} style={{ transform: "translateZ(120px)" }} />)}
          <Puck x={G14.x - 190} y={250} w={820} h={200} d={150} r={60} front={G_RED} side={DARK} style={{ transform: "translateZ(130px)" }}><Face rows={[["EARLY MARKER", 78], [ms >= tMk - 200 ? "PROTEIN IN URINE" : " ", 44]]} color={COLORS.paper} gap={12} /></Puck>
        </Fall>
      </> : null}
      <Fall t={tMat + 60} x={K14.x} floor={720} dust="#8a8a8a">
        <PathSolid id="vxK2" x={K14.x - 20} y={K14.y} w={460} h={600} d={80} path={KIDNEY} front={["#f4f4f4", "#e2e2e2", "#bdbdbd"]} side="#8f8f8f">
          <svg width={460} height={600} style={{ position: "absolute", inset: 0 }}>
            <defs><clipPath id="vxKc"><path d={KIDNEY} transform="translate(23 30) scale(0.91 0.9)" /></clipPath></defs>
            <g clipPath="url(#vxKc)"><rect x={0} y={0} width={460} height={600} fill="#cfcfcf" /><rect x={0} y={yL} width={460} height={600} fill="#F4212D" /></g>
          </svg>
          <div style={{ ...abs(112, 410), width: 300, textAlign: "center", ...label(COLORS.paper, 36), lineHeight: 1 }}>KIDNEY<br />FUNCTION</div>
        </PathSolid>
      </Fall>
      {rail > 0 ? <Layer zz={20}>
        <Puck x={960} y={860} w={1300 * Math.min(1, rail)} h={76} d={70} r={38} front={G_INK} side={SIDE_I}>
          <div style={{ width: 1300, flex: "none", display: "flex", justifyContent: "space-between", padding: "0 60px", boxSizing: "border-box" }}><div style={label(COLORS.paper, 40)}>START</div><div style={label(COLORS.paper, 40)}>TWO YEARS</div></div></Puck>
        {ms >= tHow - 100 ? <Puck x={lerp(400, 1520, lv)} y={800} w={58} h={58} d={58} r="50%" front={G_RED} side={DARK} style={{ transform: `translateZ(30px) scale(${Math.min(1.2, sp(tHow - 100, 10, 190))})` }} /> : null}
      </Layer> : null}
      <div style={{ ...abs(1230, 660), width: 400 }}><Print t={tLo}><div style={label("#6b6b6b", 34)}>ILLUSTRATION</div></Print></div>
    </Scene>
  );
};
