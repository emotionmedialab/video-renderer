// Abbott Amulet 360 — REEL, VERTICAL 9:16, 2026-12-04. House style 11-16 (MOTION-RULES §0).
// On-screen limits (FACTS.md): 96.3% complete closure · at 1 year, on TEE · "FDA approved" (never "cleared") ·
// Dec 1, 2026 · 2021 = first US Amulet · effusion "requiring intervention" · Watchman = market leader, no share numbers.

import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { MusicBed } from "./kit/core";
import { Camera, type CamKey } from "./kit/camera";
import { BroadcastFrame, World, type SectionDef, type WorldDef } from "./kit/world";
import { V2 } from "./kit/v2style";
import { LiquidWipeV } from "./kit/pfb1v2";
import { Hook, HOOK_CAM, Seal, SEAL_CAM, Sites, SITES_CAM, Turntable, TURN_CAM } from "./kit/ab1";
import { Clots, CLOTS_CAM, Rival, RIVAL_CAM, Year, YEAR_CAM } from "./kit/ab2";
import { CTACard, FootageScrim } from "./kit/blocks";
import { MUSIC, BRAND, COLORS } from "./style";
import timeline from "./timeline.json";

export const CAMERA_3D = true;
const ORIGIN: [number, number] = [540, 960];
const BED_GAIN = 4.32; //                                   set by mix-to-target at step 7
const SECTIONS = timeline.sections as SectionDef[];

// ════ chunk 1 ════
const FIG_MS = 620; //                                   the disc rocks to rest ~0.45s; 96.3% stands up on its face
const S1_TO = 2080; //                                   liquid wipe 2.08–2.48 in the pause 2.05–2.51 ("share" 2.51)
const SEAL_FROM = 2480;
const CAM_HOOK: CamKey[] = [{ at: 0, dur: 0 }, { at: 1440, dur: 600, ...HOOK_CAM.push }];
const CAM_SEAL: CamKey[] = [{ at: SEAL_FROM, dur: 0, ...SEAL_CAM.start }, { at: 4330, dur: 700, ...SEAL_CAM.crane }, { at: 6080, dur: 500, ...SEAL_CAM.push }];
const SITES_FROM = 8860; //                              edge wipe 8.86–9.16 in the pause 8.85–9.32 ("More" 9.32)
const BAND_MS = 9300; //                                 the wristband hinges up under "More than" and stands by "450" (9.96)
const LEAVE_MS = 11660; //                               it leaves before "more than 30"
const CAM_SITES: CamKey[] = [{ at: SITES_FROM, dur: 0, ...SITES_CAM.close }, { at: 11980, dur: 700, ...SITES_CAM.wide }];
const TURN_FROM = 15800; //                              section panel wipe 15.80–16.34 in the pause 15.78–16.31 ("FDA" 16.31)
const DROP_MS = 16010; //                                Amulet 360 lands on "approved" (16.39)
const BACK_MS = 23500; //                                the table turns back leading "next" (23.64) so it holds ≥1s before the wipe (F6)
const CAM_TURN: CamKey[] = [{ at: TURN_FROM, dur: 0, ...TURN_CAM.start }, { at: 20366, dur: 800, ...TURN_CAM.push }, { at: BACK_MS, dur: 700, ...TURN_CAM.back }];

// ════ chunk 2 ════
const CLOTS_FROM = 24880; //                             section panel wipe in the pause 24.87–25.33 ("Atrial" 25.33)
const CAM_CLOTS: CamKey[] = [{ at: CLOTS_FROM, dur: 0 }, { at: 30347, dur: 600, ...CLOTS_CAM.truck }]; // trucks down WITH the clots on "Most"
const YEAR_FROM = 33240; //                              edge wipe 33.24–33.54 in the pause 33.24–33.62 ("Through" 33.67)
const CAM_YEAR: CamKey[] = [{ at: YEAR_FROM, dur: 0 }, { at: 33670, dur: 700, ...YEAR_CAM.push }];
const S6_TO = 41700; //                                  liquid wipe 41.70–42.08 in the pause 41.70–42.11 ("A" 42.11)
const RIVAL_FROM = 42080;
const IS_MS = 42800; //                                  "Tighter seal" lands on "is", after both rings have cinched
const R_LEAVE_MS = 45060; //                             the disc leaves in the pause 45.06–45.33
const WATCH_MS = 46200; //                               Watchman's bar leads its word (46.33)
const TIP_MS = 46700; //                                 the point stamps leading "just got sharper" so it holds ≥1s before the CTA (F6)
const CAM_RIVAL: CamKey[] = [{ at: RIVAL_FROM, dur: 0, y: -60 }, { at: 45300, dur: 500, y: 0 }, { at: TIP_MS, dur: 500, ...RIVAL_CAM.push }];
const CTA_FROM = 48100; //                               edge wipe 48.10–48.40 in the pause 48.05–48.45 ("This" 48.45)

export const WORLDS: WorldDef[] = [
  { fromMs: 0, bg: "red" },
  { fromMs: SEAL_FROM, bg: "paper", durationMs: 1 } as WorldDef,
  { fromMs: SITES_FROM, bg: "ink", durationMs: 300 } as WorldDef,
  { fromMs: TURN_FROM, bg: "red", section: true } as WorldDef,
  { fromMs: CLOTS_FROM, bg: "paper", section: true } as WorldDef,
  { fromMs: YEAR_FROM, bg: "ink", durationMs: 300 } as WorldDef,
  { fromMs: RIVAL_FROM, bg: "red", durationMs: 1 } as WorldDef,
  { fromMs: CTA_FROM, bg: "paper", durationMs: 300 } as WorldDef,
];

export const AbbottAmuletReel: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed volume={MUSIC.volume * BED_GAIN} />

      <World {...WORLDS[0]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_HOOK} origin={ORIGIN}>
          <Hook from={0} to={S1_TO} figMs={FIG_MS} />
        </Camera>
        <LiquidWipeV start={S1_TO} end={SEAL_FROM} color={COLORS.paper} origin={[540, 1800]} />
      </World>

      <World {...WORLDS[1]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_SEAL} origin={ORIGIN}>
          <Seal from={SEAL_FROM} to={SITES_FROM} arriveMs={SEAL_FROM + 20} complete={{ word: "complete" }} atrial={{ word: "atrial" }}
            closure={{ word: "closure" }} veritas={{ word: "VERITAS" }} />
        </Camera>
      </World>

      <World {...WORLDS[2]} lineArt={false}>
        <FootageScrim from={SITES_FROM + 200} to={TURN_FROM} src="broll/s3_echo.mp4" max={0.5} scrim={[0.22, 0.42]} />
        <Camera on={CAMERA_3D} keys={CAM_SITES} origin={ORIGIN}>
          <Sites from={SITES_FROM} to={TURN_FROM} bandMs={BAND_MS} n450={{ word: "450" }} leaveMs={LEAVE_MS} n30={{ word: "30" }}
            hosp={{ word: "hospitals," }} across={{ word: "across" }} />
        </Camera>
      </World>

      <World {...WORLDS[3]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_TURN} origin={ORIGIN}>
          <Turntable from={TURN_FROM} to={CLOTS_FROM} dropMs={DROP_MS} amulet={{ word: "Amulet 360" }} dec={{ word: "December" }}
            first={{ word: "The first" }} y2021={{ word: "2021." }} backMs={BACK_MS} />
        </Camera>
      </World>

      <World {...WORLDS[4]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_CLOTS} origin={ORIGIN}>
          <Clots from={CLOTS_FROM} to={YEAR_FROM} arriveMs={25331} untreated={{ word: "untreated" }} pct={{ word: "4-5%" }}
            annual={{ word: "annual stroke" }} most={{ word: "Most of" }} clots={{ word: "clots" }} form={{ ms: 31400 }} />
        </Camera>
      </World>

      <World {...WORLDS[5]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_YEAR} origin={ORIGIN}>
          <Year from={YEAR_FROM} to={S6_TO} arriveMs={YEAR_FROM + 40} through={{ word: "Through" }} p98={{ word: "98%" }} free={{ word: "free" }}
            p99={{ word: "99%" }} no={{ word: "no significant" }} />
        </Camera>
        <LiquidWipeV start={S6_TO} end={RIVAL_FROM} color={COLORS.accent} origin={[540, 1800]} />
      </World>

      <World {...WORLDS[6]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_RIVAL} origin={ORIGIN}>
          <Rival from={RIVAL_FROM} to={CTA_FROM} arriveMs={RIVAL_FROM - 50} tighter={{ word: "tighter" }} seal={{ word: "seal" }} isMs={IS_MS}
            ep={{ word: "electrophysiologists" }} leaveMs={R_LEAVE_MS} abbott={{ word: "Abbott's" }} watchMs={WATCH_MS} tipMs={TIP_MS} />
        </Camera>
      </World>

      <World {...WORLDS[7]} lineArt={false}>
        <CTACard from={CTA_FROM} to={timeline.durationMs + 1200} bg="paper"
          headline="This week's signal" emphasize="signal" sub="In The Catalyst Brief."
          button="Subscribe free" link="thecatalystbrief.com" tail="Signal over noise."
          cues={{ logo: "This week's", headline: "This week's", sub: "Catalyst Brief", button: "Subscribe free", tail: "Signal over" }} ms={{ link: 51700 }} />
      </World>

      <BroadcastFrame brand={BRAND} sections={SECTIONS} worlds={WORLDS} untilMs={timeline.durationMs} />
    </AbsoluteFill>
  </V2.Provider>
);
