// Vertex povetacicept — 16:9 long-form (The Catalyst Brief, 2026-12-01). V2 house style, 3D camera on.
// Cues are spoken words resolved inside the kit blocks by `c()` (exact match, throws when missing).
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import timeline from "./timeline.json";
import { BRAND, COLORS, MUSIC } from "./style";
import { MusicBed } from "./kit/core";
import { BroadcastFrame, World, type SectionDef, type WorldDef } from "./kit/world";
import { Camera } from "./kit/camera";
import { LiquidWipe, V2 } from "./kit/v2style";
import { CTACard, FootageScrim } from "./kit/blocks";
import { c } from "./kit/vx";
import { Calendar, Filters, Hook, Sockets } from "./kit/vx1";
import { Amendment, Bowl, Leak, Slice } from "./kit/vx2";
import { Petition, Trays, Untied } from "./kit/vx3";
import { OneMarker, Shutters, TwoTargets } from "./kit/vx4";
import { Carts, Lifts, S18_CAM, Track, Wall } from "./kit/vx5";
import { Bridge, Doses, Flip, Named, Stair } from "./kit/vx6";

export const CAMERA_3D = true;
const SECTIONS: SectionDef[] = timeline.sections.map((s, i) => ({ index: i, title: s.title, startMs: s.startMs }));
export const W = { s2: c("But three"), s3: c("povetacicept is Vertex's"), s4: c("The FDA was"), s5: c("Late in"), s6: c("An extension"), s7: c("The application"), s8: c("In an interim"), s9: c("Serious"),
  s10: c("A citizen"), s11: c("Vertex says"), s12: c("Now look"), s13: c("blocks the same"), s14: c("Both were"), s15: c("On Voyxact,"), s16: c("On Trutakna,"), s17: c("These are"), s18: c("RAINIER is"),
  s19: c("Here is"), s20: c("If povetacicept"), s21: c("Its schedule"), s22: c("If approval"), s23: c("After that"), cta: c("The Catalyst") };
const WORLDS: WorldDef[] = [
  { fromMs: 0, bg: "ink" }, { fromMs: W.s2, bg: "paper" }, { fromMs: W.s3, bg: "ink", section: true }, { fromMs: W.s4, bg: "paper" },
  { fromMs: W.s5, bg: "red" }, { fromMs: W.s6, bg: "ink" }, { fromMs: W.s7, bg: "paper", section: true }, { fromMs: W.s8, bg: "ink" },
  { fromMs: W.s9, bg: "paper" }, { fromMs: W.s10, bg: "ink" }, { fromMs: W.s11, bg: "red" }, { fromMs: W.s12, bg: "ink", section: true }, { fromMs: W.s13, bg: "red" }, { fromMs: W.s14, bg: "paper" },
  { fromMs: W.s15, bg: "ink" }, { fromMs: W.s16, bg: "paper" }, { fromMs: W.s17, bg: "red" }, { fromMs: W.s18, bg: "ink" }, { fromMs: W.s19, bg: "paper", section: true }, { fromMs: W.s20, bg: "ink" },
  { fromMs: W.s21, bg: "paper" }, { fromMs: W.s22, bg: "red", section: true }, { fromMs: W.s23, bg: "ink" }, { fromMs: W.cta, bg: "paper", section: true },
];
/** a camera key */
const K = (at: number, dur: number, p: { x?: number; y?: number; z?: number }) => ({ at, dur, ...p });

export const VertexGap: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: COLORS.ink }}>
      {/* ── §1 Three months ── */}
      <World fromMs={0} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(0, 0, { y: -60, z: 60 }), K(c("moved the date"), 700, { x: -278, y: -60, z: -230 })]}><Hook from={0} to={W.s2} /></Camera>
      </World>
      <World fromMs={W.s2} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(c("not have yet"), 800, { y: 20, z: 90 })]}><Sockets from={W.s2} to={W.s3} /></Camera>
      </World>
      {/* ── §2 The delay ── */}
      <World fromMs={W.s3} bg="ink" section lineArt={false}>
        <AbsoluteFill style={{ transform: "scale(1.35)", transformOrigin: "0% 100%" }}><FootageScrim from={W.s3 + 300} to={W.s4} src="broll/s3_clinic.mp4" max={0.55} /></AbsoluteFill> {/* cropped: a wall eye chart sits at the right edge */}
        <Camera on={CAMERA_3D} keys={[K(c("immune disease", W.s3), 900, { y: -20, z: 70 })]}><Filters from={W.s3} to={W.s4} /></Camera>
      </World>
      <World fromMs={W.s4} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s4, 0, { z: -60 }), K(c("no later", W.s4), 900, { z: 40 })]}><Calendar from={W.s4} to={W.s5} /></Camera>
      </World>
      <LiquidWipe at={W.s5} color={COLORS.accent} />
      <World fromMs={W.s5} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(c("not said"), 700, { y: 10, z: 70 })]}><Amendment from={W.s5} to={W.s6} /></Camera>
      </World>
      <World fromMs={W.s6} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s6, 0, { z: -40 }), K(c("extension is"), 600, { y: 0, z: 30 })]}><Bowl from={W.s6} to={W.s7} /></Camera>
      </World>
      {/* ── §3 What Vertex has ── */}
      <World fromMs={W.s7} bg="paper" section>
        <Camera on={CAMERA_3D} keys={[K(c("RAINIER, and"), 600, { y: -40, z: 70 }), K(c("one early"), 420, { y: 0, z: 0 })]}><Leak from={W.s7} to={W.s8} /></Camera>
      </World>
      <World fromMs={W.s8} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(c("49.8%"), 800, { x: -40, y: 0, z: 70 })]}><Slice from={W.s8} to={W.s9} /></Camera>
      </World>
      <World fromMs={W.s9} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(c("infections were", W.s9), 700, { z: 30 })]}><Trays from={W.s9} to={W.s10} /></Camera>
      </World>
      <World fromMs={W.s10} bg="ink" lineArt={false}>
        <FootageScrim from={W.s10 + 300} to={W.s11} src="broll/s10_blood.mp4" max={0.34} />
        <Camera on={CAMERA_3D} keys={[K(W.s10, 0, { z: -40 }), K(c("helps fight"), 700, { x: -60, z: 20 })]}><Petition from={W.s10} to={W.s11} /></Camera>
      </World>
      <LiquidWipe at={W.s11} color={COLORS.accent} />
      <World fromMs={W.s11} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(c("not need that"), 700, { z: 90 }), K(c("Analysts"), 600, { z: 0 }), K(c("Neither"), 700, { y: -14, z: 40 })]}><Untied from={W.s11} to={W.s12} /></Camera>
      </World>
      {/* ── §4 What the rivals have ── */}
      <World fromMs={W.s12} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s12, 0, { z: -40 }), K(c("Voyxact has"), 700, { x: 90, z: 40 }), K(c("Trutakna got"), 800, { x: 0, z: 20 })]}><Shutters from={W.s12} to={W.s13} /></Camera>
      </World>
      <LiquidWipe at={W.s13} color={COLORS.accent} />
      <World fromMs={W.s13} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s13, 0, { z: -60, y: -20 }), K(c("BAFF, and"), 700, { z: 0, y: -30 })]}><TwoTargets from={W.s13} to={W.s14} /></Camera>
      </World>
      <World fromMs={W.s14} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s14, 0, { y: 20, z: -40 }), K(c("loses function"), 1000, { y: 0, z: 30 })]}><OneMarker from={W.s14} to={W.s15} /></Camera>
      </World>
      <World fromMs={W.s15} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s15, 0, { x: -60, y: 30, z: 10 }), K(c("loss of 4.2"), 900, { x: -130, y: -10, z: 0 })]}><Lifts from={W.s15} to={W.s16} /></Camera>
      </World>
      <World fromMs={W.s16} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s16, 0, { z: -60 }), K(c("loss of 5.6"), 1000, { z: 0 })]}><Carts from={W.s16} to={W.s17} /></Camera>
      </World>
      <LiquidWipe at={W.s17} color={COLORS.accent} />
      <World fromMs={W.s17} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s17, 0, { z: -30 }), K(c("cannot be"), 500, { z: 30 }), K(c("but both"), 500, { z: -40 })]}><Wall from={W.s17} to={W.s18} /></Camera>
      </World>
      <World fromMs={W.s18} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={S18_CAM(W.s18)}><Track from={W.s18} to={W.s19} /></Camera>
      </World>
      {/* ── §5 The read ── */}
      <World fromMs={W.s19} bg="paper" section>
        <Camera on={CAMERA_3D} keys={[K(W.s19, 0, { z: -20 }), K(c("does not settle"), 800, { y: 16, z: 40 })]}><Flip from={W.s19} to={W.s20} /></Camera>
      </World>
      <World fromMs={W.s20} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s20, 0, { x: -240, z: 120 }), K(c("next to two"), 700, { x: 0, z: 30 })]}><Named from={W.s20} to={W.s21} /></Camera>
      </World>
      <World fromMs={W.s21} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s21, 0, { x: 200, z: 60 }), K(c("beats Trutakna's"), 700, { x: 60, z: 20 }), K(c("Voyxact already"), 600, { x: 0, z: 0 })]}><Doses from={W.s21} to={W.s22} /></Camera>
      </World>
      {/* ── §6 Before February 28 ── */}
      <World fromMs={W.s22} bg="red" section>
        <Camera on={CAMERA_3D} keys={[K(c("label first"), 600, { z: 80 }), K(c("Required IgG"), 400, { x: 160, z: 0 })]}><Stair from={W.s22} to={W.s23} /></Camera>
      </World>
      <World fromMs={W.s23} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(c("RAINIER's two-year"), 600, { z: 60 }), K(c("show whether"), 500, { z: -20 }), K(c("carries through"), 900, { x: -40, z: 30 })]}><Bridge from={W.s23} to={W.cta} /></Camera>
      </World>
      <World fromMs={W.cta} bg="paper" section>
        <CTACard from={W.cta} to={timeline.durationMs + 1200} bg="paper"
          headline="The Catalyst Brief follows drugs like this one" emphasize="drugs like this one" sub="Every week."
          button="Subscribe free" link="thecatalystbrief.com" tail="Signal over noise."
          ms={{ logo: c("The Catalyst"), headline: c("follows drugs"), sub: c("every week."), button: c("It's free"), link: c("at thecatalystbrief.com."), tail: c("Signal over") }} />
      </World>

      <BroadcastFrame brand={BRAND} kicker="FDA" date="DEC 2026" sections={SECTIONS} worlds={WORLDS}
        tally={{ steps: [{ label: "OUR READ", fromMs: W.s19 }], fromMs: W.s19, untilMs: W.s22 }} />
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed outAtMs={timeline.durationMs + 1000} volume={MUSIC.volume * 1.65} /> {/* BED_GAIN 1.65 from mix-to-target -12 */}
    </AbsoluteFill>
  </V2.Provider>
);
