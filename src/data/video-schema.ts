export type SceneId = "title" | "overview" | "business" | "vision" | "ending";

export interface VideoMeta {
  compositionId: string;
  title: string;
  fps: number;
  width: number;
  height: number;
  durationInFrames: number;
  sceneDurationInFrames: number;
}

export interface CompanyIntroScene {
  id: SceneId;
  eyebrow: string;
  title: string;
  headline: string;
  bullets: string[];
  highlightNumbers: string[];
  tags: string[];
  transition: "fade" | "slide";
}

export interface CompanyIntroData {
  meta: VideoMeta;
  scenes: CompanyIntroScene[];
}
