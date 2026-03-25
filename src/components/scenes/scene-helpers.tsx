import { interpolate, spring } from "remotion";
import type { ScenePalette } from "../../styles/theme";
import { theme } from "../../styles/theme";

export const getCardReveal = (frame: number, fps: number, index: number) => {
  const entrance = spring({
    fps,
    frame: Math.max(0, frame - index * 6),
    config: {
      damping: 16,
      stiffness: 130,
      mass: 0.8,
    },
  });

  return {
    opacity: entrance,
    transform: `translateY(${interpolate(entrance, [0, 1], [28, 0])}px)`,
  };
};

export const getGlassCardStyle = (palette: ScenePalette): React.CSSProperties => {
  return {
    background: theme.colors.panel,
    border: `1px solid ${theme.colors.panelBorder}`,
    boxShadow: `0 28px 54px ${palette.glow}`,
    borderRadius: 28,
  };
};
