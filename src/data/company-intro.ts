import rawData from "./company-intro.json";
import type {
  CompanyIntroData,
  CompanyIntroScene,
  ResolvedCompanyIntroData,
} from "./video-schema";

const assertScene = (scene: CompanyIntroScene) => {
  if (scene.bullets.length === 0) {
    throw new Error(`Scene "${scene.id}" must include at least one bullet.`);
  }

  if (scene.durationInFrames !== undefined && scene.durationInFrames <= 0) {
    throw new Error(`Scene "${scene.id}" must use a positive duration.`);
  }
};

const normalizeCompanyIntroData = (data: CompanyIntroData): ResolvedCompanyIntroData => {
  const defaultSceneDuration = data.meta.sceneDurationInFrames;

  let cursor = 0;
  const scenes = data.scenes.map((scene) => {
    assertScene(scene);

    const durationInFrames = scene.durationInFrames ?? defaultSceneDuration;
    const normalizedScene = {
      ...scene,
      durationInFrames,
      startFrame: cursor,
    };

    cursor += durationInFrames;
    return normalizedScene;
  });

  if (data.meta.durationInFrames !== undefined && data.meta.durationInFrames !== cursor) {
    throw new Error(
      `meta.durationInFrames (${data.meta.durationInFrames}) does not match the scene total (${cursor}).`,
    );
  }

  return {
    ...data,
    meta: {
      ...data.meta,
      durationInFrames: cursor,
    },
    scenes,
  };
};

export const companyIntroData = normalizeCompanyIntroData(rawData as CompanyIntroData);
