import React from "react";
import { Composition } from "remotion";
import { FORMAT } from "./style";
import { SanofiInsmed, END } from "./SanofiInsmed";

const DUR = Math.round((END / 1000) * FORMAT.fps);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="SanofiInsmed" component={SanofiInsmed} fps={FORMAT.fps} width={FORMAT.width} height={FORMAT.height} durationInFrames={DUR} defaultProps={{}} />
  </>
);
