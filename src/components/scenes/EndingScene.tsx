import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CompanyIntroScene } from "../../data/video-schema";
import { theme } from "../../styles/theme";
import { SceneLayout } from "../layout/SceneLayout";
import { getCardReveal, getGlassCardStyle } from "./scene-helpers";

export const EndingScene: React.FC<{
  scene: CompanyIntroScene;
  durationInFrames: number;
}> = ({ scene, durationInFrames }) => {
  const palette = theme.scenePalettes[4];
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
          width: 980,
          padding: "34px 36px",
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
                marginTop: index === 0 ? 0 : 18,
                opacity: motion.opacity,
                transform: motion.transform,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  backgroundColor: "rgba(255,255,255,0.09)",
                  color: palette.secondary,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                }}
              >
                {index + 1}
              </div>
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
                color: theme.colors.white,
                fontSize: 22,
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
