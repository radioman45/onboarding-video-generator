export const theme = {
  colors: {
    canvas: "#07111f",
    slate: "#0f1d31",
    panel: "rgba(10, 24, 43, 0.86)",
    panelBorder: "rgba(255, 255, 255, 0.08)",
    text: "#f5f7fb",
    textMuted: "rgba(245, 247, 251, 0.72)",
    orange: "#ea5b0c",
    gold: "#f6aa3d",
    red: "#c7372f",
    blue: "#65b4ff",
    mint: "#4fe2c4",
    white: "#ffffff",
  },
  fonts: {
    body: "\"Noto Sans KR\", \"Malgun Gothic\", sans-serif",
    display: "\"Segoe UI\", \"Noto Sans KR\", sans-serif",
  },
  scenePalettes: [
    {
      primary: "#ea5b0c",
      secondary: "#f6aa3d",
      glow: "rgba(234, 91, 12, 0.34)",
      background: "linear-gradient(135deg, #07111f 0%, #13243d 48%, #3a1f16 100%)",
    },
    {
      primary: "#65b4ff",
      secondary: "#4fe2c4",
      glow: "rgba(101, 180, 255, 0.28)",
      background: "linear-gradient(135deg, #07111f 0%, #0f2745 46%, #0b504f 100%)",
    },
    {
      primary: "#f6aa3d",
      secondary: "#ea5b0c",
      glow: "rgba(246, 170, 61, 0.3)",
      background: "linear-gradient(135deg, #08111c 0%, #1a2737 50%, #533016 100%)",
    },
    {
      primary: "#4fe2c4",
      secondary: "#65b4ff",
      glow: "rgba(79, 226, 196, 0.28)",
      background: "linear-gradient(135deg, #07111f 0%, #0c2535 50%, #14374f 100%)",
    },
    {
      primary: "#c7372f",
      secondary: "#ea5b0c",
      glow: "rgba(199, 55, 47, 0.28)",
      background: "linear-gradient(135deg, #07111f 0%, #1b2035 45%, #412021 100%)",
    }
  ],
};

export type ScenePalette = (typeof theme.scenePalettes)[number];
