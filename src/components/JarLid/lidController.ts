import type * as THREE from 'three';

function smooth(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Coordinates wooden lid unscrewing/lift and seal visibility.
 * Supports smooth fade-out (`lidVisibility = 0..1`) when incrusted onto open-jar photographs.
 */
export function applyLidState(
  lidGroup: THREE.Group,
  sealMesh: THREE.Mesh,
  openingProgress: number,
  sceneLidOpen: number,
  lidVisibility = 1
): void {
  const openAmount = Math.max(smooth(openingProgress), smooth(sceneLidOpen));
  const vis = Math.max(0, Math.min(1, lidVisibility));

  const lift = smooth(Math.min(1, openAmount * 1.15));
  lidGroup.position.set(openAmount * 0.58, 1.18 + lift * 1.25, openAmount * 0.14);
  lidGroup.rotation.y = openAmount * Math.PI * 1.65;
  lidGroup.rotation.z = -openAmount * 0.24;
  lidGroup.rotation.x = openAmount * 0.14;

  const showLid = vis > 0.02;
  lidGroup.visible = showLid;
  if (showLid) {
    lidGroup.traverse((child) => {
      const m = (child as THREE.Mesh).material as THREE.Material | undefined;
      if (m && 'opacity' in m) {
        (m as THREE.MeshStandardMaterial).opacity = vis;
      }
    });
  }

  const sealFade = (1 - smooth(openAmount * 2.8)) * vis;
  sealMesh.visible = sealFade > 0.02;
  const mat = sealMesh.material as THREE.MeshStandardMaterial;
  if (mat && 'opacity' in mat) {
    mat.opacity = sealFade;
  }
}
