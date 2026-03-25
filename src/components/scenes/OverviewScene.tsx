import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CompanyIntroScene } from "../../data/video-schema";
import { theme } from "../../styles/theme";
import { SceneLayout } from "../layout/SceneLayout";
import { getCardReveal, getGlassCardStyle } from "./scene-helpers";

export const OverviewScene: React.FC<{
  scene: CompanyIntroScene;
  durationInFrames: number;
}> = ({ scene, durationInFrames }) => {
  const palette = theme.scenePalettes[1];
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
      <div style={{ display: "flex", gap: 24 }}>
        {scene.highlightNumbers.map((item, index) => {
          const motion = getCardReveal(frame, fps, index);

          return (
            <div
              key={item}
              style={{
                ...getGlassCardStyle(palette),
                width: 290,
                minHeight: 210,
                padding: "28px 28px 24px",
                opacity: motion.opacity,
                transform: motion.transform,
              }}
            >
              <div
                style={{
                  color: palette.secondary,
                  fontSize: 18,
                  letterSpacing: 1.4,
                  marginBottom: 18,
                }}
              >
                KPI {index + 1}
              </div>
              <div
                style={{
                  fontFamily: theme.fonts.display,
                  fontSize: 44,
                  fontWeight: 800,
                  lineHeight: 1.12,
                }}
              >
                {item}
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          ...getGlassCardStyle(palette),
          marginTop: 28,
          width: 960,
          padding: "28px 32px",
        }}
      >
        {scene.bullets.map((bullet, index) => {
          const motion = getCardReveal(frame, fps, index + 3);

          return (
            <div
              key={bullet}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 0",
                borderTop:
                  index === 0 ? "none" : `1px solid ${theme.colors.panelBorder}`,
                opacity: motion.opacity,
                transform: motion.transform,
              }}
            >
              <div style={{ fontSize: 28 }}>{bullet}</div>
              <div style={{ color: palette.secondary, fontSize: 20 }}>
                {scene.tags[index] ?? "Scale"}
              </div>
            </div>
          );
        })}
      </div>
    </SceneLayout>
  );
};
