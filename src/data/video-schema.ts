export type SceneId = "title" | "overview" | "business" | "vision" | "ending";

export interface VideoMeta {
  compositionId: string;
  title: string;
  fps: number;
  width: number;
  height: number;
  durationInFrames?: number;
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
  durationInFrames?: number;
}

export interface BrandAsset {
  mode: "text" | "image";
  label: string;
  src?: string;
  alt?: string;
}

export interface PresenterAsset {
  mode: "placeholder" | "image";
  label: string;
  note: string;
  src?: string;
  alt?: string;
}

export interface AudioTrack {
  enabled: boolean;
  src: string;
  volume: number;
  loop: boolean;
}

export interface DataSource {
  label: string;
  value: string;
  asOf: string;
  source: string;
}

export interface CompanyIntroData {
  meta: VideoMeta;
  brand: BrandAsset;
  presenter: PresenterAsset;
  audio: AudioTrack;
  sources: DataSource[];
  scenes: CompanyIntroScene[];
}

export interface ResolvedCompanyIntroScene extends CompanyIntroScene {
  durationInFrames: number;
  startFrame: number;
}

export interface ResolvedCompanyIntroData
  extends Omit<CompanyIntroData, "meta" | "scenes"> {
  meta: VideoMeta & {
    durationInFrames: number;
  };
  scenes: ResolvedCompanyIntroScene[];
}
