import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Backdrop } from "./components/Backdrop";
import { StoryChrome } from "./components/StoryChrome";
import { Scene1Problem } from "./scenes/Scene1Problem";
import { Scene2Dashboard } from "./scenes/Scene2Dashboard";
import { Scene3ThreeWayMatch } from "./scenes/Scene3ThreeWayMatch";
import { Scene4FieldApp } from "./scenes/Scene4FieldApp";
import { Scene5CTA } from "./scenes/Scene5CTA";

export type KaryoVideoProps = {
  readonly orientation: "landscape" | "portrait";
};

export const KaryoVideo: React.FC<KaryoVideoProps> = ({ orientation }) => {
  const frame = useCurrentFrame();
  const isPortrait = orientation === "portrait";

  const accent: "blue" | "emerald" | "red" =
    frame < 240
      ? "red"
      : frame >= 718 && frame < 870
        ? "emerald"
        : "blue";

  return (
    <AbsoluteFill>
      <Audio src={staticFile("voiceover.mp3")} volume={1} />

      <Backdrop accent={accent} />

      <Sequence name="Scene 1 — The Problem" from={0} durationInFrames={240}>
        <Scene1Problem isPortrait={isPortrait} />
      </Sequence>

      <Sequence name="Scene 2 — Owner Financial Control" from={240} durationInFrames={270}>
        <Scene2Dashboard isPortrait={isPortrait} />
      </Sequence>

      <Sequence name="Scene 3 — 3-Way Match Proof" from={510} durationInFrames={360}>
        <Scene3ThreeWayMatch isPortrait={isPortrait} />
      </Sequence>

      <Sequence name="Scene 4 — Bilingual Field App" from={870} durationInFrames={270}>
        <Scene4FieldApp isPortrait={isPortrait} />
      </Sequence>

      <Sequence name="Scene 5 — Closing CTA" from={1140} durationInFrames={210}>
        <Scene5CTA isPortrait={isPortrait} />
      </Sequence>

      <StoryChrome isPortrait={isPortrait} />
    </AbsoluteFill>
  );
};
