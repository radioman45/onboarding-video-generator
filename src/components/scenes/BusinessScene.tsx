import { useCurrentFrame, useVideoConfig } from "remotion";
import type { CompanyIntroScene } from "../../data/video-schema";
import { theme } from "../../styles/theme";
import { SceneLayout } from "../layout/SceneLayout";
import { getCardReveal, getGlassCardStyle } from "./scene-helpers";

export const BusinessScene: React.FC<{
  scene: CompanyIntroScene;
  durationInFrames: number;
}> = ({ scene, durationInFrames }) => {
  const palette = theme.scenePalettes[2];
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
      <div style={{ display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 28 }}>
        <div
          style={{
            ...getGlassCardStyle(palette),
            padding: "30px 34px",
          }}
        >
          {scene.bullets.map((bullet, index) => {
            const motion = getCardReveal(frame, fps, index);

            return (
              <div
                key={bullet}
                style={{
                  display: "flex",
                  gap: 18,
                  padding: "16px 0",
                  borderTop:
                    index === 0 ? "none" : `1px solid ${theme.colors.panelBorder}`,
                  opacity: motion.opacity,
                  transform: motion.transform,
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 14,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    color: palette.secondary,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {index + 1}
                </div>
                <div style={{ fontSize: 28, lineHeight: 1.45 }}>{bullet}</div>
              </div>
            );
          })}
        </div>
        <div style={{ display: "grid", gap: 18 }}>
          {scene.highlightNumbers.map((item, index) => {
            const motion = getCardReveal(frame, fps, index + 3);

            return (
              <div
                key={item}
                style={{
                  ...getGlassCardStyle(palette),
                  padding: "24px 28px",
                  opacity: motion.opacity,
                  transform: motion.transform,
                }}
              >
                <div
                  style={{
                    color: palette.secondary,
                    fontSize: 18,
                    letterSpacing: 1.4,
                  }}
                >
                  PRODUCT
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontSize: 38,
                    fontFamily: theme.fonts.display,
                    fontWeight: 700,
                  }}
                >
                  {item}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SceneLayout>
  );
};
