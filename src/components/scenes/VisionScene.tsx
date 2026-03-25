import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CompanyIntroScene } from "../../data/video-schema";
import { theme } from "../../styles/theme";
import { SceneLayout } from "../layout/SceneLayout";
import { getCardReveal, getGlassCardStyle } from "./scene-helpers";

export const VisionScene: React.FC<{
  scene: CompanyIntroScene;
  durationInFrames: number;
}> = ({ scene, durationInFrames }) => {
  const palette = theme.scenePalettes[3];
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
      <div style={{ display: "flex", gap: 20 }}>
        {scene.highlightNumbers.map((item, index) => {
          const motion = getCardReveal(frame, fps, index);

          return (
            <div
              key={item}
              style={{
                ...getGlassCardStyle(palette),
                width: 300,
                minHeight: 250,
                padding: "30px 28px",
                opacity: motion.opacity,
                transform: motion.transform,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 22,
                  background: `linear-gradient(135deg, ${palette.secondary}, ${palette.primary})`,
                }}
              />
              <div
                style={{
                  marginTop: 22,
                  fontFamily: theme.fonts.display,
                  fontSize: 38,
                  fontWeight: 800,
                }}
              >
                {item}
              </div>
              <div
                style={{
                  marginTop: 14,
                  color: theme.colors.textMuted,
                  fontSize: 24,
                  lineHeight: 1.45,
                }}
              >
                {scene.bullets[index]}
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          display: "flex",
          gap: 16,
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
                padding: "14px 20px",
                color: palette.secondary,
                fontSize: 21,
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
