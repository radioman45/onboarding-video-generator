import { Composition } from "remotion";
import { CompanyIntroVideo } from "./Composition";
import { companyIntroData } from "./data/company-intro";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id={companyIntroData.meta.compositionId}
        component={CompanyIntroVideo}
        durationInFrames={companyIntroData.meta.durationInFrames}
        fps={companyIntroData.meta.fps}
        width={companyIntroData.meta.width}
        height={companyIntroData.meta.height}
      />
    </>
  );
};
