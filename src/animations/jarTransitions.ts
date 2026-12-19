import type { ViewportTier } from '../types/kerLem';

export interface JarPose {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  lidOpen: number;
  /** 1 = closed lid visible, 0 = lid hidden (for open-jar background photos). */
  lidVisibility: number;
  /** 0 = grounded shadow hidden (for exact photographic incrustation), 1 = visible in hero/flight. */
  shadowOpacity: number;
  dipperAmount: number;
  explosionAmount: number;
  jarOpacity: number;
  warmGlow: number;
  ambientSpin: number;
  /** 1 when docked exactly on a background jar (disables idle float so incrustation never drifts). */
  dockAmount: number;
}

export interface WorldAnchor {
  x: number;
  y: number;
  z: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
  isOpen: boolean;
  rotY: number;
  rotZ: number;
}

export interface DynamicAnchors {
  woman?: WorldAnchor;
  athlete?: WorldAnchor;
  family?: WorldAnchor;
  explosion?: WorldAnchor;
  natural?: WorldAnchor;
  welcome?: WorldAnchor;
}

function smooth(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Smoothly snaps close to the integer scene dock so the jar stays strictly locked while reading each photo. */
function dockBlend(local: number): number {
  if (local <= 0.14) return 0;
  if (local >= 0.86) return 1;
  return smooth((local - 0.14) / 0.72);
}

/** How strongly the jar is locked to either endpoint (1 at rest, 0 mid-flight). */
function restFactor(local: number): number {
  if (local <= 0.14 || local >= 0.86) return 1;
  const mid = Math.sin(((local - 0.14) / 0.72) * Math.PI);
  return 1 - mid;
}

export function evaluateScrollJarPose(
  scenePos: number,
  tier: ViewportTier,
  anchors: DynamicAnchors,
  out: JarPose
): JarPose {
  const isDesktop = tier === 'desktop';
  const isMobile = tier === 'mobile';
  const heroScale = isDesktop ? 1.12 : isMobile ? 0.68 : 0.86;
  const heroAnchor: WorldAnchor = {
    x: isDesktop ? 2.1 : isMobile ? 0.0 : 1.15,
    y: isDesktop ? -0.05 : isMobile ? -0.78 : -0.15,
    z: 0.25,
    scaleX: heroScale * 0.88,
    scaleY: heroScale,
    scaleZ: heroScale * 0.88,
    isOpen: false,
    rotY: -0.28,
    rotZ: -0.08,
  };

  const wA: WorldAnchor = anchors.woman ?? {
    x: -0.4, y: -1.6, z: 0, scaleX: 0.42, scaleY: 0.46, scaleZ: 0.42, isOpen: true, rotY: 0, rotZ: 0,
  };
  const aA: WorldAnchor = anchors.athlete ?? {
    x: 2.8, y: -1.2, z: 0, scaleX: 0.84, scaleY: 0.88, scaleZ: 0.84, isOpen: true, rotY: 0, rotZ: 0,
  };
  const fA: WorldAnchor = anchors.family ?? {
    x: 0.75, y: -1.5, z: 0, scaleX: 0.44, scaleY: 0.5, scaleZ: 0.44, isOpen: false, rotY: 0, rotZ: 0,
  };
  const eA: WorldAnchor = anchors.explosion ?? {
    x: 1.7, y: -0.15, z: 0, scaleX: 0.96, scaleY: 1.1, scaleZ: 0.96, isOpen: false, rotY: 0, rotZ: 0,
  };
  const nA: WorldAnchor = anchors.natural ?? {
    x: 0.05, y: -0.7, z: 0, scaleX: 0.9, scaleY: 0.96, scaleZ: 0.9, isOpen: true, rotY: 0, rotZ: 0,
  };
  const welA: WorldAnchor = anchors.welcome ?? {
    x: -0.8, y: -0.35, z: 0, scaleX: 0.68, scaleY: 0.78, scaleZ: 0.68, isOpen: false, rotY: 0, rotZ: 0,
  };

  const list: WorldAnchor[] = [heroAnchor, wA, aA, fA, eA, nA, welA];
  const clamped = Math.max(0, Math.min(6, scenePos));
  const seg = Math.min(5, Math.floor(clamped));
  const local = clamped - seg;

  const from = list[seg];
  const to = list[seg + 1];
  const t = dockBlend(local);
  const arc = Math.sin(t * Math.PI);
  const rest = restFactor(local);

  out.x = lerp(from.x, to.x, t);
  out.y = lerp(from.y, to.y, t) + arc * (isDesktop ? 0.58 : 0.32);
  out.z = lerp(from.z, to.z, t) + arc * 0.45;
  out.scaleX = lerp(from.scaleX, to.scaleX, t);
  out.scaleY = lerp(from.scaleY, to.scaleY, t);
  out.scaleZ = lerp(from.scaleZ, to.scaleZ, t);

  // Rotate cleanly once mid-flight, then lock face-on (rotY=0, rotX=0, rotZ=0) onto the real jar
  const spinTurns = seg <= 3 ? Math.PI * 2 : 0;
  out.rotY = lerp(from.rotY, spinTurns + to.rotY, t);
  out.rotZ = lerp(from.rotZ, to.rotZ, t) + arc * (seg % 2 === 0 ? 0.08 : -0.08);
  out.rotX = lerp(seg === 0 ? 0.05 : 0.0, 0.0, t) + arc * 0.06;

  // Lid smoothly hides for open-jar scenes (woman=1, athlete=2, natural=5)
  const fromLidVis = from.isOpen ? 0 : 1;
  const toLidVis = to.isOpen ? 0 : 1;
  out.lidVisibility = lerp(fromLidVis, toLidVis, t);
  out.lidOpen = 0;

  // Stay strictly 100% opaque so the 3D Kër Lem jar incrusts cleanly over every photographed jar
  out.jarOpacity = 1;
  out.dockAmount = seg === 0 && local < 0.14 ? 0 : rest;
  out.ambientSpin = seg === 0 ? (1 - t) * 0.25 : 0;

  // Show soft contact shadow only on Hero or while flying — hide when docked on real table photo
  out.shadowOpacity = seg === 0 ? (1 - t) * 0.65 : (1 - rest) * 0.25;

  // Subtle dipper & explosion accents during flight only (keep incrustation pure when landed)
  out.explosionAmount = seg === 3 ? Math.sin(t * Math.PI) * 0.65 : 0;
  out.warmGlow = seg === 3 ? Math.sin(t * Math.PI) * 0.45 : 0;
  out.dipperAmount = 0;

  return out;
}
