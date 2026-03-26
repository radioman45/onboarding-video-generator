import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { PresenterAsset } from "../../data/video-schema";
import type { ScenePalette } from "../../styles/theme";
import { theme } from "../../styles/theme";

export const CharacterPresenter: React.FC<{
  palette: ScenePalette;
  presenter: PresenterAsset;
}> = ({ palette, presenter }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    fps,
    frame,
    config: {
      damping: 18,
      stiffness: 120,
      mass: 0.8,
    },
  });

  const floatOffset = Math.sin(frame / 22) * 8;

  return (
    <div
      style={{
        position: "absolute",
        right: 84,
        bottom: 72,
        width: 300,
        height: 400,
        borderRadius: 36,
        overflow: "hidden",
        border: `1px solid ${theme.colors.panelBorder}`,
        background: `linear-gradient(180deg, ${palette.glow} 0%, rgba(8, 17, 31, 0.96) 100%)`,
        boxShadow: `0 32px 64px ${palette.glow}`,
        transform: `translateY(${(1 - entrance) * 80 + floatOffset}px)`,
        opacity: entrance,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 24%, rgba(255,255,255,0.24), transparent 36%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 28,
          padding: "8px 14px",
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.1)",
          color: theme.colors.white,
          fontFamily: theme.fonts.body,
          fontSize: 18,
          letterSpacing: 1.2,
        }}
      >
        {presenter.label}
      </div>
      {presenter.mode === "image" && presenter.src ? (
        <div
          style={{
            position: "absolute",
            inset: "86px 20px 24px",
            borderRadius: 28,
            overflow: "hidden",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
          }}
        >
          <Img
            src={staticFile(presenter.src)}
            alt={presenter.alt ?? presenter.label}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              objectPosition: "bottom center",
            }}
          />
        </div>
      ) : (
        <>
          <div
            style={{
              position: "absolute",
              inset: "86px 36px 34px",
              borderRadius: 28,
              border: `1px dashed ${palette.secondary}`,
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 132,
              width: 138,
              height: 138,
              marginLeft: -69,
              borderRadius: "50%",
              background: `linear-gradient(180deg, ${palette.secondary} 0%, ${palette.primary} 100%)`,
              boxShadow: `0 18px 48px ${palette.glow}`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 244,
              width: 182,
              height: 104,
              marginLeft: -91,
              borderRadius: "50% 50% 26% 26%",
              background: `linear-gradient(180deg, ${palette.primary} 0%, rgba(255,255,255,0.18) 100%)`,
            }}
          />
        </>
      )}
      <div
        style={{
          position: "absolute",
          left: 44,
          right: 44,
          bottom: 22,
          textAlign: "center",
          color: theme.colors.textMuted,
          fontFamily: theme.fonts.body,
          fontSize: 18,
          lineHeight: 1.4,
        }}
      >
        {presenter.note}
      </div>
    </div>
  );
};
