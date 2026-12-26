import React from "react";
import { Composition, Folder } from "remotion";
import { KaryoVideo } from "./KaryoVideo";
import { MrsDasStory } from "./story/MrsDasStory";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="KARYO">
        <Composition
          id="KaryoWeb16x9"
          component={KaryoVideo}
          durationInFrames={1350}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ orientation: "landscape" }}
        />
        <Composition
          id="KaryoMobile9x16"
          component={KaryoVideo}
          durationInFrames={1350}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ orientation: "portrait" }}
        />
        <Composition
          id="KaryoStoryMrsDas9x16"
          component={MrsDasStory}
          durationInFrames={1350}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={{ enableAudio: true }}
        />
      </Folder>
    </>
  );
};
