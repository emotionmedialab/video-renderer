// KIT · vx3 — chunk 3 (1:03–1:32): S9 two trays of 200 dots, S10 the petition is filed / the antibody clamps a germ, S11 the sticker peels / the cords untie.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_INK, G_STONE, G_WHITE, label, Layer, lerp, Puck, Say, Scene, shadow, SIDE_I, SIDE_W, useVx, type Win } from "./vx";
import { Print, Slam } from "./ryb1b";

// S9 (paper) ─ "Serious infections were the same in both groups, at 0.5%. Infections of any kind were higher on the drug, 46% against 40.5%."
// one dot = 0.5%: 200 dots a tray, 1 lit = 0.5%, 92 lit = 46%, 81 lit = 40.5%. Safety set n = 557 (FACTS), never the 199.
const T9 = { xs: [510, 1410], top: 290, w: 720, h: 350, pitch: 35 };
export const Trays: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp, z } = useVx();
  const tSer = c("Serious infections", from), tInf = c("infections were", from), tSame = c("same in", from), tHalf = c("0.5%.", from), tAny = c("Infections of", from), t46 = c("46% against", from), t40 = c("40.5%.", from);
  const N = [92, 81], col = [COLORS.accent, COLORS.ink], tF = [t46, t40];
  return (
    <Scene from={from} to={to}>
      <Say y={86} t={tSer} text="SERIOUS INFECTIONS" size={84} color={COLORS.ink} out={tAny - 120} />
      <Say y={86} t={tAny + 200} text="INFECTIONS OF ANY KIND" size={84} color={COLORS.ink} />
      {T9.xs.map((x, a) => {
        const p = sp(tInf + a * 140, 11, 130);
        if (p <= 0) return null;
        return (
          <Layer key={a}>
            <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${x}px ${T9.top + T9.h}px`, transform: `rotateX(${lerp(88, 0, p)}deg)` }}>
              <Puck x={x} y={T9.top + T9.h / 2} w={T9.w + 40} h={T9.h + 40} d={50} r={32} front="linear-gradient(160deg,#f6f6f6,#dedede)" side="#a8a8a8">
                <div style={{ position: "relative", width: T9.w, height: T9.h }}>
                  {Array.from({ length: 200 }, (_, i) => {
                    const cc = i % 20, r = Math.floor(i / 20);
                    const first = cc === 0 && r === 9, rank = cc * 10 + (9 - r); // fills column by column from the left, bottom up
                    const on = first ? EASE(k(tSame + a * 160, 260)) : rank < N[a] ? EASE(k(tF[a] - 420 + rank * 4, 240)) : 0;
                    return <div key={i} style={{ ...abs(cc * T9.pitch + 19 - 12, r * T9.pitch + 17 - 12), width: 24, height: 24, borderRadius: "50%", background: on > 0.5 ? col[a] : "#c3c3c3", transform: first && ms < tAny ? `scale(${1 + 0.35 * on})` : `scale(${1 + 0.5 * Math.sin(Math.PI * on)})` }} />;
                  })}
                </div>
              </Puck>
            </div>
            <div style={{ ...abs(x - 380, T9.top + T9.h + 34), width: 760, display: "flex", justifyContent: "center", transform: z(40) || undefined }}><Print t={tInf + 300 + a * 140}><div style={label(COLORS.ink, 44)}>{["POVETACICEPT", "PLACEBO"][a]}</div></Print></div>
          </Layer>
        );
      })}
      {T9.xs.map((x, a) => (
        <React.Fragment key={a}>
          <Say x={x} y={735} t={tHalf - 120} text="0.5%" size={110} color={col[a]} out={tAny - 120} />
          <Say x={x} y={735} t={tF[a]} text={["46%", "40.5%"][a]} size={110} color={col[a]} />
        </React.Fragment>
      ))}
      <Say y={868} t={tInf + 620} text="SAFETY SET · 557 PATIENTS · 1 DOT = 0.5%" size={34} color="#6b6b6b" />
    </Scene>
  );
};

// S10 (ink) ─ "A citizen petition filed in October wants the FDA to require monitoring of IgG, an antibody that helps fight infection."
export const YMol: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string }> = ({ x, y, s = 1, rot = 0, color = "#ffffff" }) => (
  <svg width={160} height={160} viewBox="0 0 160 160" style={{ ...abs(x - 80, y - 80), overflow: "visible", transform: `rotate(${rot}deg) scale(${s})` }}>
    <path d="M80 148 L80 80 M80 84 L36 22 M80 84 L124 22" stroke={color === "#ffffff" ? "#8d8d8d" : "#1c1c1c"} strokeWidth={34} strokeLinecap="round" fill="none" transform="translate(5 6)" />
    <path d="M80 148 L80 80 M80 84 L36 22 M80 84 L124 22" stroke={color} strokeWidth={32} strokeLinecap="round" fill="none" />
  </svg>
);
const C10 = { x: 960, y: 560, w: 760, h: 620 };
export const Petition: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp, z } = useVx();
  const tCit = c("citizen petition", from), tFil = c("filed in", from), tOct = c("October wants", from), tReq = c("require monitoring", from), tMon = c("monitoring of", from), tIg = c("IgG, an", from), tHelp = c("helps fight", from), tFi = c("fight infection", from);
  const out = tReq - 160;
  const shoot = ms < tCit - 60 ? 0 : sp(tCit - 60, 9, 150);
  const shut = EASE_IO(k(tFil + 260, 360));
  const open = 330 * shoot * (1 - shut);
  const fall = clamp01((ms - (tFil - 620)) / 700);
  const tube = { x: 960, top: 190, bot: 850, w: 190 };
  const rise = ms < tReq - 60 ? 0 : sp(tReq - 60, 11, 150);
  const band = ms < tMon - 60 ? 0 : sp(tMon - 60, 10, 190);
  const germ = ms < tHelp - 260 ? 0 : sp(tHelp - 260, 13, 130);
  const fly = EASE_IO(k(tFi - 420, 420));
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 420} x={C10.x} floor={C10.y + C10.h / 2} out={out} dust={COLORS.paper}>
        <div style={shadow(C10.x, C10.y + C10.h / 2 + 4, C10.w, 0.5)} />
        <Puck x={C10.x} y={C10.y} w={C10.w} h={C10.h} d={160} r={30} front={G_INK} side={SIDE_I}><div style={{ position: "absolute", top: 40, width: "100%", textAlign: "center", ...label(COLORS.paper, 62) }}>FDA DOCKET</div></Puck>
        {fall > 0 && fall < 1 ? <Layer zz={170} style={{ transform: `translateY(${lerp(-620, 60, fall * fall)}px)` }}>
          <div style={{ ...abs(C10.x - 180, C10.y - 190), width: 360, height: 240, borderRadius: 14, background: G_WHITE, display: "flex", alignItems: "center", justifyContent: "center" }}><Face rows={[["CITIZEN", 52], ["PETITION", 52]]} /></div></Layer> : null}
        <Layer style={{ transform: `translateZ(${84 + open}px)` }}>
          <Puck x={C10.x} y={C10.y + 100} w={C10.w - 90} h={300} d={40} r={26} front={G_STONE} side={SIDE_W}>
            <Face rows={[[fall < 1 ? " " : "CITIZEN PETITION", 60], [ms >= tOct - 80 ? "FILED OCT 2026" : " ", 46, "#6b6b6b"]]} gap={24} />
          </Puck>
          <Puck x={C10.x} y={C10.y + 215} w={220} h={24} d={40} r={12} front={G_INK} side={SIDE_I} style={{ transform: z(30) }} />
        </Layer>
      </Fall>
      {rise > 0 ? (
        <Layer style={{ transform: `translateY(${lerp(900, 0, rise)}px)` }}>
          <Puck x={tube.x} y={(tube.top + tube.bot) / 2} w={tube.w} h={tube.bot - tube.top} d={60} r="30px 30px 95px 95px" front="linear-gradient(100deg, rgba(255,255,255,0.95), rgba(205,212,216,0.95) 60%, rgba(150,158,163,0.95))" side="#7c858a" />
          <Puck x={tube.x} y={tube.top} w={tube.w + 44} h={80} d={90} r={24} front={G_INK} side={SIDE_I} />
          {[0, 1, 2].map((i) => {
            const p = ms < tIg - 240 + i * 130 ? 0 : sp(tIg - 240 + i * 130, 10, 170);
            if (p <= 0 || (i === 0 && fly > 0)) return null;
            return <Layer key={i} zz={40}><YMol x={tube.x} y={lerp(-200, 350 + i * 185 + (i > 0 ? 40 : 0), p)} s={0.72} color="#3b3b3b" /></Layer>;
          })}
          {band > 0 ? <Layer zz={50}><Puck x={tube.x} y={475} w={lerp(900, 560, Math.min(1.1, band))} h={88} d={30} r={30} front={G_WHITE} side={SIDE_W} style={{ opacity: clamp01(band * 4) }}><div style={label(COLORS.ink, 44)}>REQUIRE MONITORING?</div></Puck></Layer> : null}
        </Layer>
      ) : null}
      <Say x={480} y={560} t={tIg} text="IgG" size={150} color={COLORS.paper} />
      <Say x={480} y={740} t={tIg + 600} text="AN ANTIBODY" size={60} color="#bdbdbd" />
      {germ > 0 ? (
        <Layer zz={60} style={{ transform: `translateX(${lerp(900, 0, germ)}px)` }}>
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <g key={i}><line x1={1500} y1={640} x2={1500 + Math.cos(a) * 165} y2={640 + Math.sin(a) * 165} stroke="#a3121b" strokeWidth={14} strokeLinecap="round" /><circle cx={1500 + Math.cos(a) * 165} cy={640 + Math.sin(a) * 165} r={17} fill="#F4212D" /></g>; })}
            <defs><radialGradient id="vxG" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ff8d92" /><stop offset="0.6" stopColor="#F4212D" /><stop offset="1" stopColor="#8f0e15" /></radialGradient></defs>
            <circle cx={1500} cy={640} r={120} fill="url(#vxG)" />
          </svg>
        </Layer>
      ) : null}
      {fly > 0 ? <Layer zz={90}><YMol x={lerp(tube.x, 1500, fly)} y={lerp(350, 442, fly) - 200 * Math.sin(Math.PI * fly)} s={lerp(0.72, 1.15, fly)} rot={lerp(0, 180, fly)} /></Layer> : null}
    </Scene>
  );
};

// S11 (red) ─ "Vertex says its label should not need that. Analysts have tied the delay to that question, or to manufacturing. Neither is confirmed."
const B11 = { x: 960, floor: 830, dy: 540, pegs: [330, 1590] };
export const Untied: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp, z } = useVx();
  const tSays = c("says its", from), tLab = c("label should", from), tNeed = c("not need", from), tAn = c("Analysts have", from), tDel = c("delay to", from), tQ = c("question, or", from), tMan = c("manufacturing.", from), tNei = c("Neither is", from), tCon = c("confirmed.", from);
  const peel = clamp01((ms - tNeed) / 900), pe = EASE(clamp01(peel / 0.45)), fl = Math.max(0, (peel - 0.35) / 0.65);
  const cord = (t: number) => EASE_IO(k(t - 300, 420));
  const drop = clamp01((ms - tNei) / 620);
  const pegT = [tQ - 420, tMan - 420];
  return (
    <Scene from={from} to={to}>
      <Fall t={tSays - 60} x={B11.x} floor={B11.floor} out={tAn - 240}>
        <div style={shadow(B11.x, B11.floor + 6, 900, 0.4)} />
        <Puck x={B11.x} y={540} w={860} h={580} d={190} r={34} front={G_WHITE} side={SIDE_W}>
          <div style={{ position: "relative", width: 860, height: 580 }}><div style={{ position: "absolute", top: 60, width: "100%", textAlign: "center", ...label(COLORS.ink, 92) }}>povetacicept</div>
            <div style={{ position: "absolute", bottom: 44, width: "100%", display: "flex", justifyContent: "center" }}><Print t={tLab - 60}><div style={label("#6b6b6b", 44)}>ON THE LABEL?</div></Print></div>
            <div style={{ position: "absolute", top: 232, width: "100%", display: "flex", justifyContent: "center" }}><Print t={tNeed + 380}><Face rows={[["IgG MONITORING", 64], ["NOT NEEDED, VERTEX SAYS", 58]]} gap={14} /></Print></div></div>
        </Puck>
        {fl < 1 ? <Layer zz={98 + 140 * pe} style={{ transform: `translateY(${1300 * fl * fl}px)` }}>
          <div style={{ ...abs(B11.x - 320, 440), width: 640, height: 170, transformOrigin: "50% 100%", transform: `rotateX(${-58 * pe * (1 - fl)}deg) rotate(${16 * fl}deg)`, borderRadius: 20, background: G_INK, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={label(COLORS.paper, 62)}>IgG MONITORING</div></div>
        </Layer> : null}
      </Fall>
      <Say y={110} t={tAn} text="ANALYST SPECULATION" size={84} color={COLORS.paper} />
      {B11.pegs.map((x, i) => {
        const p = ms < pegT[i] ? 0 : sp(pegT[i], 11, 160);
        return p > 0 ? <Layer key={i} style={{ transform: `translateX(${lerp(i ? 700 : -700, 0, p)}px)` }}><Puck x={x} y={B11.dy} w={400} h={230} d={90} r={115} front={G_WHITE} side={SIDE_W}><Face rows={i ? [["MANU-", 42], ["FACTURING", 42]] : [["THE IgG", 42], ["QUESTION", 42]]} /></Puck></Layer> : null;
      })}
      {[tQ, tMan].map((t, i) => {
        const p = cord(t), s = i ? 1 : -1, x0 = B11.x + s * 205, x1 = B11.pegs[i] - s * 196;
        return p > 0 && drop < 1 ? <Layer key={i} zz={70} style={{ transform: `translateY(${1100 * drop * drop}px)` }}>
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}><path d={`M${x0} ${B11.dy} Q ${(x0 + x1) / 2} ${B11.dy + 56} ${lerp(x0, x1, p)} ${B11.dy}`} fill="none" stroke="#151515" strokeWidth={18} strokeLinecap="round" /></svg></Layer> : null;
      })}
      <Fall t={tDel} x={B11.x} floor={B11.dy + 150} dust={COLORS.paper}>
        <Puck x={B11.x} y={B11.dy} w={430} h={300} d={120} r={56} front={G_INK} side={SIDE_I}><Face rows={[["THE", 56], ["DELAY", 100]]} color={COLORS.paper} gap={12} /></Puck>
      </Fall>
      {ms >= tCon - 80 ? <div style={{ ...abs(0, 770), width: 1920, display: "flex", justifyContent: "center", transform: z(80) || undefined }}><Slam t={tCon - 80}><div style={label(COLORS.paper, 84)}>NEITHER CONFIRMED</div></Slam></div> : null}
    </Scene>
  );
};
