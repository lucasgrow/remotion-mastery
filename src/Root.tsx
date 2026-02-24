import { Composition } from "remotion";
import { MainVideo } from "./MainVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ContraLaunchVideo"
        component={MainVideo}
        durationInFrames={1032}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
