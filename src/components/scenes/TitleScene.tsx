import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CompanyIntroScene } from "../../data/video-schema";
import { theme } from "../../styles/theme";
import { SceneLayout } from "../layout/SceneLayout";
import { getCardReveal, getGlassCardStyle } from "./scene-helpers";

export const TitleScene: React.FC<{
  scene: CompanyIntroScene;
  durationInFrames: number;
}> = ({ scene, durationInFrames }) => {
  const palette = theme.scenePalettes[0];
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <SceneLayout
      eyebrow={scene.eyebrow}
      title={scene.title}
      headline={scene.headline}
      palette={palette}
      durationInFrames={durationInFrames}
    >
      <div
        style={{
          ...getGlassCardStyle(palette),
          width: 940,
          padding: "32px 34px",
        }}
      >
        {scene.bullets.map((bullet, index) => {
          const motion = getCardReveal(frame, fps, index);

          return (
            <div
              key={bullet}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                marginTop: index === 0 ? 0 : 20,
                opacity: motion.opacity,
                transform: motion.transform,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: palette.secondary,
                  flexShrink: 0,
                }}
              />
              <div style={{ fontSize: 30, lineHeight: 1.45 }}>{bullet}</div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          display: "flex",
          gap: 18,
          marginTop: 28,
        }}
      >
        {scene.tags.map((tag, index) => {
          const motion = getCardReveal(frame, fps, index + 3);

          return (
            <div
              key={tag}
              style={{
                ...getGlassCardStyle(palette),
                padding: "16px 22px",
                fontSize: 22,
                letterSpacing: 1,
                color: theme.colors.white,
                opacity: motion.opacity,
                transform: motion.transform,
              }}
            >
              {tag}
            </div>
          );
        })}
      </div>
    </SceneLayout>
  );
};
