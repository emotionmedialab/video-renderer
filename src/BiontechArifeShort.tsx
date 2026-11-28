// BioNTech founders → Arife SE — SHORT, VERTICAL 9:16, 2026-11-29. House style 11-16 (MOTION-RULES §0).
// On-screen limits (11-28 caption, article 2026-11-27): Sep 1, 2026 · Mainz · €120,000 share capital · both founders leave
// BioNTech by end of 2026 · Oelkers (Sobi) CEO Feb 1, 2027 · selected mRNA tech for a MINORITY stake (no %) · vaccines stay.
// "20 minutes' walk" is in the VO only, not the source: never on screen.

import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { cue, MusicBed } from "./kit/core";
import { Camera, type CamKey } from "./kit/camera";
import { BroadcastFrame, World, type SectionDef, type WorldDef } from "./kit/world";
import { V2 } from "./kit/v2style";
import { LiquidWipeV } from "./kit/pfb1v2";
import { CHAIR_CAM, City, CITY_CAM, Seat, Seed, SEED_CAM } from "./kit/arife1";
import { CTACard, FootageScrim } from "./kit/blocks";
import { Split, SPLIT_CAM, Tables, TABLES_CAM, Trade, TRADE_CAM } from "./kit/arife2";
import { MUSIC, BRAND, COLORS } from "./style";
import timeline from "./timeline.json";

export const CAMERA_3D = true;
const ORIGIN: [number, number] = [540, 960];
const BED_GAIN = 1.6; //                              mix-to-target -12.1 from the -16.28 boost: VO rose ~4 dB, bed rises with it
const SECTIONS = timeline.sections as SectionDef[];
const at = (from: number) => (w: string, fb: number) => cue(w, fb, from);

// ════ chunk 1 ════
// S1 seed: push in WITH the coin's fall; crane up WITH the block's rise
const c1 = at(0);
const NAME_MS = 6200; //                              ARIFE pin: leads "Arife." (6.60) so it holds ≥1s before the wipe (F6)
const CAM_SEED: CamKey[] = [
  { at: 0, dur: 0 },
  { at: c1("120,000", 1850) - 380, dur: 700, ...SEED_CAM.push },
  { at: c1("new", 5440) - 150, dur: 800, ...SEED_CAM.crane },
];
const CITY_FROM = 7585; //                             liquid wipe 7.22–7.585 in the pause ("Uğur" 7.59)
const c2 = at(CITY_FROM);
const CAM_CITY: CamKey[] = [{ at: CITY_FROM, dur: 0 }, { at: c2("Mainz,", 13650), dur: 900, ...CITY_CAM.pull }];
const SEAT_FROM = 16200; //                            section panel wipe in the pause 16.20–16.61 ("They" 16.72)
const c3 = at(SEAT_FROM);
const CAM_SEAT: CamKey[] = [{ at: SEAT_FROM, dur: 0 }, { at: c3("seat", 22850) - 480, dur: 700, ...CHAIR_CAM.push }];
const C2_FROM = 25620; //                              section panel wipe in the pause 25.62–26.00 ("BioNTech" 26.01)

// ════ chunk 2 ════
// S4 trade: one pull-back that leads the wedge's flight by 450ms, so its swing round the block stays inside the card
const c4 = at(C2_FROM);
const MINORITY_MS = 30350; //                          MINORITY STAKE pin: leads "minority" (30.65) so it holds ≥1s before the wipe (F6)
const CAM_TRADE: CamKey[] = [
  { at: C2_FROM, dur: 0 },
  { at: c4("exchange", 29640) - 450, dur: 650, ...TRADE_CAM.pull },
];
const SPLIT_FROM = 32120; //                           liquid wipe 31.75–32.12 in the pause ("The" 32.13)
const c5 = at(SPLIT_FROM);
const CAM_SPLIT: CamKey[] = [{ at: SPLIT_FROM, dur: 0 }, { at: c5("bets", 35450), dur: 900, ...SPLIT_CAM.push }];
const TAB_FROM = 36940; //                             section panel wipe 36.94–37.32 over "One founder" (duo lands on "duo" 37.86)
const c6 = at(TAB_FROM);
const CAM_TAB: CamKey[] = [{ at: TAB_FROM, dur: 0 }, { at: c6("20", 40290), dur: 800, ...TABLES_CAM.pull }];
const CTA_FROM = 41700; //                             plain edge wipe in the pause 41.59–42.11 ("That's" 42.10)

export const WORLDS: WorldDef[] = [
  { fromMs: 0, bg: "red" },
  { fromMs: CITY_FROM, bg: "ink", durationMs: 1 } as WorldDef,
  { fromMs: SEAT_FROM, bg: "red", section: true, durationMs: 400 } as WorldDef,
  { fromMs: C2_FROM, bg: "paper", section: true, durationMs: 380 } as WorldDef,
  { fromMs: SPLIT_FROM, bg: "ink", durationMs: 1 } as WorldDef,
  { fromMs: TAB_FROM, bg: "red", section: true, durationMs: 380 } as WorldDef,
  { fromMs: CTA_FROM, bg: "paper", durationMs: 300 } as WorldDef,
];

export const BiontechArifeShort: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed volume={MUSIC.volume * BED_GAIN} />

      <World {...WORLDS[0]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_SEED} origin={ORIGIN}>
          <Seed from={0} to={7220} two={{ word: "Two" }} capital={{ word: "120,000" }} share={{ word: "share" }}
            and={{ word: "And" }} rise={{ word: "new" }} name={{ ms: NAME_MS }} />
        </Camera>
        <LiquidWipeV start={7220} end={CITY_FROM} color={COLORS.ink} origin={[540, 1700]} />
      </World>

      <World {...WORLDS[1]} lineArt={false}>
        <FootageScrim from={9300} to={SEAT_FROM} src="broll/s2_city.mp4" max={0.15} /> {/* Mainz Cathedral (Pexels 35088681), bright overcast: 0.15 */}
        <Camera on={CAMERA_3D} keys={CAM_CITY} origin={ORIGIN}>
          <City from={CITY_FROM} to={SEAT_FROM} ugur={{ word: "Uğur" }} ozlem={{ word: "Özlem" }} founded={{ word: "founded" }}
            arife={{ word: "Arife" }} date={{ word: "September 1," }} mainz={{ word: "Mainz," }} same={{ word: "same city" }} />
        </Camera>
      </World>

      <World {...WORLDS[2]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_SEAT} origin={ORIGIN}>
          <Seat from={SEAT_FROM} to={C2_FROM} they={{ word: "They" }} leave={{ word: "leave" }} end={{ word: "end of" }}
            guido={{ word: "Guido" }} sobi={{ word: "Sobi" }} seat={{ word: "seat" }} feb={{ word: "February" }} />
        </Camera>
      </World>

      <World {...WORLDS[3]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_TRADE} origin={ORIGIN}>
          <Trade from={C2_FROM} to={31750} bnt={{ word: "BioNTech" }} hand={{ word: "hand" }} mrna={{ word: "mRNA" }}
            arife={{ word: "Arife" }} exchange={{ word: "exchange" }} minority={{ ms: MINORITY_MS }} />
        </Camera>
        <LiquidWipeV start={31750} end={SPLIT_FROM} color={COLORS.ink} origin={[540, 300]} />
      </World>

      <World {...WORLDS[4]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_SPLIT} origin={ORIGIN}>
          <Split from={SPLIT_FROM} to={TAB_FROM} stays={{ word: "stays" }} parent={{ word: "parent." }} frontier={{ word: "frontier" }} bets={{ word: "bets" }} />
        </Camera>
      </World>

      <World {...WORLDS[5]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_TAB} origin={ORIGIN}>
          <Tables from={TAB_FROM} to={CTA_FROM} duo={{ word: "duo," }} two={{ word: "two" }} cap={{ word: "cap" }} apart={{ word: "20" }} />
        </Camera>
      </World>

      <World {...WORLDS[6]} lineArt={false}>
        <CTACard from={CTA_FROM} to={timeline.durationMs + 1200} bg="paper"
          headline="This week's structural signal" emphasize="structural signal" sub="In The Catalyst Brief."
          button="Subscribe free" link="thecatalystbrief.com" tail="Signal over noise."
          cues={{ logo: "That's", headline: "That's", sub: "Catalyst Brief", button: "Subscribe free", tail: "Signal over" }} ms={{ link: 46000 }} />
      </World>

      <BroadcastFrame brand={BRAND} sections={SECTIONS} worlds={WORLDS} untilMs={timeline.durationMs} />
    </AbsoluteFill>
  </V2.Provider>
);
