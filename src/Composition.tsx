import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { EndingScene } from "./components/scenes/EndingScene";
import { OverviewScene } from "./components/scenes/OverviewScene";
import { BusinessScene } from "./components/scenes/BusinessScene";
import { TitleScene } from "./components/scenes/TitleScene";
import { VisionScene } from "./components/scenes/VisionScene";
import { companyIntroData } from "./data/company-intro";
import type { CompanyIntroScene, ResolvedCompanyIntroScene } from "./data/video-schema";
import { theme } from "./styles/theme";

const SCENE_COMPONENTS: Record<
  ResolvedCompanyIntroScene["id"],
  React.FC<{ scene: CompanyIntroScene; durationInFrames: number }>
> = {
  title: TitleScene,
  overview: OverviewScene,
  business: BusinessScene,
  vision: VisionScene,
  ending: EndingScene,
};

export const CompanyIntroVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: theme.colors.canvas }}>
      {companyIntroData.audio.enabled ? (
        <Audio
          src={staticFile(companyIntroData.audio.src)}
          volume={() => companyIntroData.audio.volume}
          loop={companyIntroData.audio.loop}
        />
      ) : null}
      {companyIntroData.scenes.map((scene) => {
        const SceneComponent = SCENE_COMPONENTS[scene.id];

        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame}
            durationInFrames={scene.durationInFrames}
          >
            <SceneComponent scene={scene} durationInFrames={scene.durationInFrames} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
