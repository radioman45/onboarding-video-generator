import { AbsoluteFill, Sequence } from "remotion";
import { EndingScene } from "./components/scenes/EndingScene";
import { OverviewScene } from "./components/scenes/OverviewScene";
import { BusinessScene } from "./components/scenes/BusinessScene";
import { TitleScene } from "./components/scenes/TitleScene";
import { VisionScene } from "./components/scenes/VisionScene";
import { companyIntroData } from "./data/company-intro";
import type { CompanyIntroScene } from "./data/video-schema";
import { theme } from "./styles/theme";

const SCENE_COMPONENTS: Record<
  CompanyIntroScene["id"],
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
      {companyIntroData.scenes.map((scene, index) => {
        const SceneComponent = SCENE_COMPONENTS[scene.id];

        return (
          <Sequence
            key={scene.id}
            from={index * companyIntroData.meta.sceneDurationInFrames}
            durationInFrames={companyIntroData.meta.sceneDurationInFrames}
          >
            <SceneComponent
              scene={scene}
              durationInFrames={companyIntroData.meta.sceneDurationInFrames}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
