import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { companyIntroData } from "../../data/company-intro";
import type { ScenePalette } from "../../styles/theme";
import { theme } from "../../styles/theme";
import { BrandMark } from "./BrandMark";
import { CharacterPresenter } from "./CharacterPresenter";

type SceneLayoutProps = {
  eyebrow: string;
  title: string;
  headline: string;
  palette: ScenePalette;
  durationInFrames: number;
  children: React.ReactNode;
};

export const SceneLayout: React.FC<SceneLayoutProps> = ({
  eyebrow,
  title,
  headline,
  palette,
  durationInFrames,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    fps,
    frame,
    config: {
      damping: 20,
      stiffness: 120,
      mass: 0.9,
    },
  });

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames - 1],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const contentOpacity = Math.min(entrance, exitOpacity);
  const contentTranslate = interpolate(entrance, [0, 1], [42, 0]);

  return (
    <AbsoluteFill style={{ background: palette.background, fontFamily: theme.fonts.body }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.04), transparent 28%, rgba(7,17,31,0.42) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -180,
          right: -120,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: palette.glow,
          filter: "blur(28px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -120,
          bottom: -240,
          width: 540,
          height: 540,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.07)",
          filter: "blur(24px)",
        }}
      />
      <AbsoluteFill
        style={{
          padding: "86px 84px 72px",
          color: theme.colors.text,
        }}
      >
        <div
          style={{
            width: 1260,
            opacity: contentOpacity,
            transform: `translateX(${contentTranslate}px)`,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              padding: "12px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(255,255,255,0.09)",
              border: `1px solid ${theme.colors.panelBorder}`,
              color: palette.secondary,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1.8,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              marginTop: 28,
              fontFamily: theme.fonts.display,
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: -2.4,
              lineHeight: 1.05,
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 32,
              color: theme.colors.textMuted,
              lineHeight: 1.45,
              maxWidth: 1040,
            }}
          >
            {headline}
          </div>
          <div style={{ marginTop: 46 }}>{children}</div>
        </div>
      </AbsoluteFill>
      <BrandMark brand={companyIntroData.brand} />
      <CharacterPresenter palette={palette} presenter={companyIntroData.presenter} />
    </AbsoluteFill>
  );
};
