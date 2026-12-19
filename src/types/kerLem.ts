export type ViewportTier = 'desktop' | 'tablet' | 'mobile';

export type ExperiencePhase =
  | 'loading'
  | 'opening'
  | 'hero-intro'
  | 'ready';

export type SceneId =
  | 'hero'
  | 'woman'
  | 'athlete'
  | 'family'
  | 'explosion'
  | 'natural'
  | 'welcome';

export interface ResponsiveImageSet {
  desktop: string;
  tablet: string;
  mobile: string;
  alt: string;
  objectPosition?: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
}

export interface SceneAnchorConfig {
  /** Exact normalized horizontal center (0..1) of the photographed jar inside the image. */
  xPct: number;
  /** Exact normalized vertical center (0..1) of the photographed jar body/closed silhouette inside the image. */
  yPct: number;
  /** Exact normalized height (0..1) of the photographed jar silhouette. */
  heightPct: number;
  /** Exact normalized width (0..1) of the photographed jar silhouette for pixel-accurate incrustation. */
  widthPct: number;
  /** Whether the photographed jar is open (lid removed/beside it) or closed (lid & seal on top). */
  isOpen: boolean;
  rotY: number;
  rotZ: number;
}

export interface ResponsiveAnchors {
  desktop: SceneAnchorConfig;
  tablet: SceneAnchorConfig;
  mobile: SceneAnchorConfig;
}

export interface ProductCatalogItem {
  id: string;
  name: string;
  format: string;
  description: string;
  /** Optionnel : laisser undefined pour éviter tout prix inventé jusqu'à confirmation par la marque. */
  priceFcfa?: number;
  image: string;
  details: string[];
}

export interface SceneTelemetryState {
  phase: ExperiencePhase;
  scrollScenePos: number;
  activeScene: number;
  openingProgress: number;
  globalProgress: number;
}

export type StudioLightingPreset = 'natural' | 'studio' | 'amber';

export interface JarStudioState {
  /** Whether the user is actively inspecting/overriding the jar pose via the bottom dock. */
  active: boolean;
  /** Lighting rig preset ('natural' | 'studio' | 'amber'). */
  lighting: StudioLightingPreset;
  /** Manual lid separation override (0 = closed, 1 = fully lifted). */
  lidLift: number;
  /** Manual yaw rotation offset in radians (0 = front, PI = back label). */
  yawOffset: number;
}

