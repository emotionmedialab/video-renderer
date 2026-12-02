// Shionogi × F2G — REEL, VERTICAL 9:16, 2026-12-02. House style 11-16 (MOTION-RULES §0).
// On-screen limits (FACTS.md): $800M upfront · UP TO $1.55B · $150M on first FDA approval · UP TO $600M on U.S. sales ·
// OASIS met its primary endpoint (never "beat") · not approved anywhere · "first new mechanism in 20+ years" = Shionogi's
// claim, conditional on approval.

import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { MusicBed } from "./kit/core";
import { Camera, type CamKey } from "./kit/camera";
import { BroadcastFrame, World, type SectionDef, type WorldDef } from "./kit/world";
import { V2 } from "./kit/v2style";
import { LiquidWipeV } from "./kit/pfb1v2";
import { Buy, BUY_CAM, Target, TGT_CAM, Tower, TOWER_CAM } from "./kit/shio1";
import { MoneyTower, MONEY_CAM, NotApproved, TAG_CAM, Years, YRS_CAM } from "./kit/shio2";
import { CTACard, FootageScrim } from "./kit/blocks";
import { MUSIC, BRAND, COLORS } from "./style";
import timeline from "./timeline.json";

export const CAMERA_3D = true;
const ORIGIN: [number, number] = [540, 960];
const BED_GAIN = 1.58; //                               mix-to-target -12 (approved VO -16.30): stitch sim -12.0 / -3.1 dBTP both upmixes
const SECTIONS = timeline.sections as SectionDef[];

// ════ chunk 1 ════
const S1_TO = 5250; //                                  liquid wipe 5.25–5.65 in the pause 5.19–5.73 ("Shionogi" 5.73)
const BUY_FROM = 5650;
const SHIO_MS = 6030; //                                the slab starts falling as the world opens and lands before "just"
const CAM_TOWER: CamKey[] = [{ at: 0, dur: 0, ...TOWER_CAM.close }, { at: 2662, dur: 900, ...TOWER_CAM.wide }]; // pulls back WITH the growth
const CAM_BUY: CamKey[] = [{ at: BUY_FROM, dur: 0 }, { at: 9520, dur: 600, ...BUY_CAM.crane }, { at: 11470, dur: 700, ...BUY_CAM.push }];
const NAME_MS = 11900; //                               OLOROFIM prints ahead of its word so it holds ≥1s before the section wipe (F6)
const TGT_FROM = 13300; //                              section panel wipe 13.30–13.70 in the pause 13.28–13.75 ("Its" 13.75)
const CAM_TGT: CamKey[] = [{ at: TGT_FROM, dur: 0 }, { at: 15320, dur: 500, ...TGT_CAM.push }]; // follows the dart in

// ════ chunk 2 ════
const MONEY_FROM = 19150; //                            edge wipe 19.15–19.45 in the pause 19.11–19.50 ("$150" 19.50)
const JACK_MS = 24190; //                               the jack leads "rides" (24.29); U.S. SALES prints with it (F6)
const CAM_MONEY: CamKey[] = [{ at: MONEY_FROM, dur: 0, ...MONEY_CAM.start }, { at: JACK_MS, dur: 700, ...MONEY_CAM.crane }];
const S4_TO = 25700; //                                 liquid wipe 25.70–26.05 in the pause 25.68–26.06 ("It" 26.06)
const TAG_FROM = 26050;
const TAG_MS = 26250; //                                the tag swings as the capsule settles (M1b), hanging still on "approved"
const CAM_TAG: CamKey[] = [{ at: TAG_FROM, dur: 0 }, { at: TAG_MS, dur: 600, ...TAG_CAM.push }];
const S5_TO = 28000; //                                 liquid wipe 28.00–28.35 in the pause 27.95–28.37 ("If" 28.37)
const YRS_FROM = 28350;
const STACK_MS = 32300; //                              the column rises on "infection" (32.24), leading "more than 20 years": holds ≥1s before the CTA wipe (F6)
const CAM_YRS: CamKey[] = [{ at: YRS_FROM, dur: 0, ...YRS_CAM.start }, { at: STACK_MS, dur: 800, ...YRS_CAM.crane }];
const CTA_FROM = 34250; //                              edge wipe 34.25–34.55 in the pause 34.22–34.66 ("More" 34.66)

export const WORLDS: WorldDef[] = [
  { fromMs: 0, bg: "red" },
  { fromMs: BUY_FROM, bg: "ink", durationMs: 1 } as WorldDef,
  { fromMs: TGT_FROM, bg: "paper", section: true, durationMs: 400 } as WorldDef,
  { fromMs: MONEY_FROM, bg: "ink", durationMs: 300 } as WorldDef,
  { fromMs: TAG_FROM, bg: "red", durationMs: 1 } as WorldDef,
  { fromMs: YRS_FROM, bg: "ink", durationMs: 1 } as WorldDef,
  { fromMs: CTA_FROM, bg: "paper", durationMs: 300 } as WorldDef,
];

export const ShionogiF2GReel: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed volume={MUSIC.volume * BED_GAIN} />

      <World {...WORLDS[0]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_TOWER} origin={ORIGIN}>
          <Tower from={0} to={S1_TO} fig={{ word: "$800" }} up={{ word: "upfront," }} total={{ word: "$1.55" }} billion={{ word: "billion" }} />
        </Camera>
        <LiquidWipeV start={S1_TO} end={BUY_FROM} color={COLORS.ink} origin={[540, 1800]} />
      </World>

      <World {...WORLDS[1]} lineArt={false}>
        <FootageScrim from={BUY_FROM + 200} to={TGT_FROM} src="broll/s6_scope.mp4" max={0.15} /> {/* bright lab microscope behind "UK biotech F2G": 0.15 (review: shapes read at 0.25) */}
        <Camera on={CAMERA_3D} keys={CAM_BUY} origin={ORIGIN}>
          <Buy from={BUY_FROM} to={TGT_FROM} shio={{ ms: SHIO_MS }} uk={{ word: "UK biotech" }} f2g={{ word: "F2G" }} control={{ word: "control" }}
            anti={{ word: "antifungal called" }} nameMs={NAME_MS} />
        </Camera>
      </World>

      <World {...WORLDS[2]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_TGT} origin={ORIGIN}>
          <Target from={TGT_FROM} to={MONEY_FROM} its={{ word: "Its global" }} phase={{ word: "Phase" }} hit={{ word: "hit" }}
            primary={{ word: "primary" }} invasive={{ word: "invasive aspergillosis" }} />
        </Camera>
      </World>

      <World {...WORLDS[3]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_MONEY} origin={ORIGIN}>
          <MoneyTower from={MONEY_FROM} to={S4_TO} arriveMs={MONEY_FROM + 10} f150={{ word: "$150" }} unlocks={{ word: "unlocks" }} fda={{ word: "FDA" }}
            f600={{ word: "$600" }} rides={{ word: "rides" }} us={{ ms: JACK_MS + 110 }} jackMs={JACK_MS} />
        </Camera>
        <LiquidWipeV start={S4_TO} end={TAG_FROM} color={COLORS.accent} origin={[540, 1800]} />
      </World>

      <World {...WORLDS[4]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_TAG} origin={ORIGIN}>
          <NotApproved from={TAG_FROM} to={S5_TO} arriveMs={TAG_FROM} not={{ ms: TAG_MS + 250 }} anyMs={TAG_MS} />
        </Camera>
        <LiquidWipeV start={S5_TO} end={YRS_FROM} color={COLORS.ink} origin={[540, 1800]} />
      </World>

      <World {...WORLDS[5]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_YRS} origin={ORIGIN}>
          <Years from={YRS_FROM} to={CTA_FROM} arriveMs={YRS_FROM + 50} says={{ word: "says" }} first={{ word: "first new-mechanism" }} stackMs={STACK_MS} />
        </Camera>
      </World>

      <World {...WORLDS[6]} lineArt={false}>
        <CTACard from={CTA_FROM} to={timeline.durationMs + 1200} bg="paper"
          headline="More signals like this" emphasize="signals" sub="In this week's Catalyst Brief."
          button="Subscribe free" link="thecatalystbrief.com" tail="Signal over noise."
          cues={{ logo: "More signals", headline: "More signals", sub: "Catalyst Brief", button: "Subscribe free", tail: "Signal over" }} ms={{ link: 38500 }} />
      </World>

      <BroadcastFrame brand={BRAND} sections={SECTIONS} worlds={WORLDS} untilMs={timeline.durationMs} />
    </AbsoluteFill>
  </V2.Provider>
);
