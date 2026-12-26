// ─────────────────────────────────────────────────────────────────────────
// KIT · spr5 — Sanofi pipeline reset REEL (9:16), chunk 5, 2026-12-15. House style 11-16.
//  S14 open (red)  "What it has not said is where the review of its cancer programs leads, or when that answer comes."
//                   → callback: the Oncology crate returns under its "Strategic options / under review" sign (S6a). On "review"
//                   the sign flips over its horizontal axis to an ink back face with two BLANK fields: Outcome · Date
//                   (move sign-flips-red; the back face is ink, not red, because the world is red, S7).
// On-screen limits (FACTS.md #25): no outcome, no date. The fields stay blank.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, clamp01, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, type Cued, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { line } from "./inovio";
import { Print } from "./ryb1b";
import { useSpringX } from "./v2style";
import { G_GREY, G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED } from "./summit1";
import { Shadow } from "./ab1";

const GREY_TXT = "rgba(255,255,255,0.86)";

// Callback (2026-12-16): S6a is now side-on, so S14 returns to ITS doorway. The Oncology crate stands on its seat by the
// door (it stays put: a slide would read as the decision reversed); on "review" the sign over the door flips over its horizontal axis to an ink back with two BLANK fields.
// The stage sits 80px lower than S6a so the taller back face clears the door top.
export const SIGN = { x: 1420, y: 240, w: 480, h: 140, bw: 580, bh: 250 };
export const OPEN_CAM = { push: { z: 90, y: 0 } };
const ST = { floorY: 880, doorX: 1420, doorW: 300, doorH: 470, crateX: 590, bw: 260, bh: 200 };

const Blank: React.FC<{ label: string; t: number }> = ({ label, t }) => (
  <Print t={t}>
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <div style={{ ...line(38, GREY_TXT), width: 170, textAlign: "right" }}>{label}</div>
      <div style={{ width: 260, height: 60, borderRadius: 14, border: "4px dashed rgba(255,255,255,0.55)", boxSizing: "border-box" }} />
    </div>
  </Print>
);

export const OpenQuestion: React.FC<Win & { review: Cued; leads: Cued; when: Cued }> = ({ from, to, review, leads, when }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const S = SIGN;
  const tRev = at(review, 137880, from);
  const tLeads = at(leads, 139620, from, tRev + 800);
  const tWhen = at(when, 140260, from, tLeads + 400);
  if (ms < from - 100 || ms > to + 320) return null;
  const rise = sp(from, 12, 120);
  const f = ms >= tRev ? sp(tRev, 9, 170) : 0;
  const ang = 180 * f;
  const back = ang >= 90;
  const sy = Math.max(0.02, Math.abs(Math.cos((ang * Math.PI) / 180)));
  const lift = Math.sin(Math.PI * clamp01(f)) * -30;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-500, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        <div style={{ position: "absolute", left: 140, top: ST.floorY, width: 1640, height: 22, borderRadius: 11, background: "linear-gradient(180deg, #3a3a3a, #1d1d1d)" }} />
        <Puck x={ST.doorX} y={ST.floorY - ST.doorH / 2} w={ST.doorW + 60} h={ST.doorH + 30} d={70} r={16} front={G_GREY} side="#3d3d3d">
          <div style={{ position: "absolute", left: 30, right: 30, top: 30, bottom: 0, borderRadius: "8px 8px 0 0",
            background: "linear-gradient(180deg, #ffffff 0%, #e9e9e9 60%, #bdbdbd 100%)", boxShadow: "inset 0 0 40px rgba(0,0,0,0.25)" }} />
        </Puck>
        {/* the Oncology crate, back on its seat by the door */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: "none" }}>
          <Shadow x={ST.crateX} y={ST.floorY - 6} w={ST.bw + 20} o={0.45} />
          <Puck x={ST.crateX} y={ST.floorY - ST.bh / 2} w={ST.bw} h={ST.bh} d={110} r={30} front={G_WHITE} side="#7f7f7f">
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 26, borderRadius: "30px 30px 0 0", background: G_RED }} />
            <div style={{ ...line(44, COLORS.ink), marginTop: 20 }}>Oncology</div>
          </Puck>
        </div>
        {/* the sign over the door flips to its blank back */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(80) || undefined }}>
          <div style={{ position: "absolute", inset: 0, transformOrigin: `${S.x}px ${S.y}px`, transform: `translateY(${lift}px) scaleY(${sy})` }}>
            {back ? (
              <Puck x={S.x} y={S.y} w={S.bw} h={S.bh} d={40} r={28} front={G_INK} side="#111">
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ ...line(42, COLORS.paper), textAlign: "center" }}>Oncology review</div>
                  <Blank label="Outcome" t={tLeads} />
                  <Blank label="Date" t={tWhen} />
                </div>
              </Puck>
            ) : (
              <Puck x={S.x} y={S.y} w={S.w} h={S.h} d={30} r={26} front={G_WHITE} side="#9a9a9a">
                <div style={{ textAlign: "center" }}>
                  <div style={line(40, COLORS.ink)}>Strategic options</div>
                  <div style={{ ...line(40, COLORS.accent), marginTop: 4 }}>under review</div>
                </div>
              </Puck>
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
