import { Img, staticFile } from "remotion";
import type { BrandAsset } from "../../data/video-schema";
import { theme } from "../../styles/theme";

export const BrandMark: React.FC<{
  brand: BrandAsset;
}> = ({ brand }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: 54,
        right: 84,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: 220,
        maxWidth: 380,
        minHeight: 76,
        padding: "18px 24px",
        borderRadius: 28,
        border: `1px solid ${theme.colors.panelBorder}`,
        backgroundColor: "rgba(7, 17, 31, 0.5)",
        backdropFilter: "blur(14px)",
        boxShadow: "0 18px 44px rgba(0, 0, 0, 0.22)",
      }}
    >
      {brand.mode === "image" && brand.src ? (
        <Img
          src={staticFile(brand.src)}
          alt={brand.alt ?? brand.label}
          style={{
            maxWidth: 280,
            maxHeight: 42,
            objectFit: "contain",
          }}
        />
      ) : (
        <div
          style={{
            color: theme.colors.white,
            fontFamily: theme.fonts.display,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 0.6,
            textAlign: "center",
          }}
        >
          {brand.label}
        </div>
      )}
    </div>
  );
};
