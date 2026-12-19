import * as THREE from 'three';
import { createJarTextures, type JarTextureSet } from './createJarTextures';

/** Exact world-space height of the procedural jar rig (y: -1.32 .. +1.465). */
export const JAR_MODEL_HEIGHT = 2.785;

export interface HoneyJarOptions {
  isSoftwareGl?: boolean;
  maxAnisotropy?: number;
}

export interface ExplosionParticleSeed {
  dir: THREE.Vector3;
  baseScale: number;
  spin: THREE.Vector3;
  phase: number;
  tint: THREE.Color;
}

export interface HoneyJarRig {
  root: THREE.Group;
  lidGroup: THREE.Group;
  sealMesh: THREE.Mesh;
  dipperGroup: THREE.Group;
  explosionMesh: THREE.InstancedMesh;
  explosionSeeds: ExplosionParticleSeed[];
  shadowPlane: THREE.Mesh;
  glowSprite: THREE.Sprite;
  interiorGlowMat: THREE.SpriteMaterial;
  setOpacity: (opacity: number) => void;
  refreshTexturesWithLogo: (logoImg: HTMLImageElement) => void;
  dispose: () => void;
}

export function createHoneyJar(
  logoImg: HTMLImageElement | null,
  options: HoneyJarOptions = {}
): HoneyJarRig {
  const isSoftwareGl = options.isSoftwareGl ?? false;
  const maxAnisotropy = options.maxAnisotropy ?? 4;

  let textures: JarTextureSet = createJarTextures(logoImg, maxAnisotropy);

  const root = new THREE.Group();
  root.name = 'KerLemHoneyJar';
  const disposables: Array<{ dispose: () => void }> = [];
  const opacityMaterials: Array<{ mat: THREE.Material; baseOpacity: number }> = [];

  const trackMat = <T extends THREE.Material>(mat: T, baseOpacity = 1): T => {
    opacityMaterials.push({ mat, baseOpacity });
    disposables.push(mat);
    return mat;
  };
  const trackGeo = <T extends THREE.BufferGeometry>(geo: T): T => {
    disposables.push(geo);
    return geo;
  };

  // Distinct PBR roughness/metalness contrast across honey, glass, brass collar, paper label & turned wood
  const honeyMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#C86D0A'),
      emissive: new THREE.Color('#6B2C03'),
      emissiveIntensity: 0.28,
      roughness: 0.12,
      metalness: 0.0,
      transmission: isSoftwareGl ? 0 : 0.36,
      thickness: 1.4,
      ior: 1.49,
      clearcoat: 0.88,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.96,
    }),
    0.96
  );

  const glassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFF7E8'),
      roughness: 0.06,
      metalness: 0.02,
      transmission: isSoftwareGl ? 0 : 0.68,
      transparent: true,
      opacity: isSoftwareGl ? 0.32 : 0.34,
      ior: 1.52,
      thickness: 0.18,
      attenuationColor: new THREE.Color('#F5B321'),
      attenuationDistance: 2.8,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.92,
      depthWrite: false,
    }),
    isSoftwareGl ? 0.32 : 0.34
  );

  const baseGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D99A3B'),
      roughness: 0.16,
      metalness: 0.0,
      bumpMap: textures.bottomBump,
      bumpScale: 0.04,
      transparent: true,
      opacity: 0.76,
      clearcoat: 0.92,
    }),
    0.76
  );

  // Subtle brushed brass trim collar on the glass neck shoulder (metalness > 0.9, low roughness)
  const brassTrimMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D9A438'),
      roughness: 0.22,
      metalness: 0.92,
      anisotropy: 0.75,
      anisotropyRotation: Math.PI / 2,
      transparent: true,
      opacity: 0.94,
    }),
    0.94
  );

  // Matte cotton paper labels (roughness >= 0.72 contrasting with glossy glass)
  const frontLabelMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.frontLabel,
      roughness: 0.78,
      metalness: 0.02,
      transparent: true,
      opacity: 1,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
    1
  );

  const backLabelMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.backLabel,
      roughness: 0.8,
      metalness: 0.04,
      transparent: true,
      opacity: 1,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
    1
  );

  // Turned wood lid with procedural albedo + bump + linear roughness map
  const woodMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.woodAlbedo,
      bumpMap: textures.woodBump,
      bumpScale: 0.032,
      roughnessMap: textures.woodRoughness,
      roughness: 1.0,
      metalness: 0.02,
      transparent: true,
      opacity: 1,
    }),
    1
  );

  const dipperWoodMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.woodAlbedo,
      bumpMap: textures.woodBump,
      bumpScale: 0.022,
      roughnessMap: textures.woodRoughness,
      color: new THREE.Color('#E8CCA4'),
      roughness: 0.88,
      metalness: 0.02,
      transparent: true,
      opacity: 1,
    }),
    1
  );

  const lidStickerMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.lidSticker,
      roughness: 0.74,
      metalness: 0.02,
      transparent: true,
      opacity: 1,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
    1
  );

  const sealMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.sealStrip,
      roughness: 0.82,
      metalness: 0.02,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1,
    }),
    1
  );

  const glassThreadMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFF4DE'),
      roughness: 0.14,
      metalness: 0.04,
      transparent: true,
      opacity: 0.62,
      clearcoat: 0.92,
    }),
    0.62
  );

  // 1. Inner honey volume (LatheGeometry)
  const honeyProfile = [
    new THREE.Vector2(0.0, -1.14),
    new THREE.Vector2(0.72, -1.14),
    new THREE.Vector2(0.84, -1.0),
    new THREE.Vector2(0.88, -0.78),
    new THREE.Vector2(0.88, 0.54),
    new THREE.Vector2(0.82, 0.72),
    new THREE.Vector2(0.66, 0.84),
    new THREE.Vector2(0.0, 0.84),
  ];
  const honeyMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(honeyProfile, 56)), honeyMat);
  honeyMesh.name = 'HoneyCore';
  honeyMesh.castShadow = true;
  honeyMesh.receiveShadow = true;
  root.add(honeyMesh);

  // 2. Top liquid honey meniscus
  const meniscusGeo = trackGeo(new THREE.CircleGeometry(0.65, 48));
  meniscusGeo.rotateX(-Math.PI / 2);
  const meniscusMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F5B321'),
      emissive: new THREE.Color('#9E5005'),
      emissiveIntensity: 0.42,
      roughness: 0.08,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.94,
    }),
    0.94
  );
  const meniscusMesh = new THREE.Mesh(meniscusGeo, meniscusMat);
  meniscusMesh.position.y = 0.845;
  meniscusMesh.name = 'HoneyMeniscus';
  root.add(meniscusMesh);

  // 3. Outer optical glass jar vessel (explicit renderOrder for crisp sorting)
  const glassProfile = [
    new THREE.Vector2(0.0, -1.32),
    new THREE.Vector2(0.76, -1.32),
    new THREE.Vector2(0.92, -1.16),
    new THREE.Vector2(0.95, -0.92),
    new THREE.Vector2(0.95, 0.58),
    new THREE.Vector2(0.9, 0.76),
    new THREE.Vector2(0.74, 0.92),
    new THREE.Vector2(0.68, 1.02),
    new THREE.Vector2(0.68, 1.24),
    new THREE.Vector2(0.73, 1.28),
  ];
  const glassMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(glassProfile, 60)), glassMat);
  glassMesh.name = 'GlassVessel';
  glassMesh.renderOrder = 3;
  root.add(glassMesh);

  // 4. Heavy molded glass base punt
  const bottomDisc = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.91, 0.78, 0.2, 48)),
    baseGlassMat
  );
  bottomDisc.position.y = -1.21;
  bottomDisc.castShadow = true;
  bottomDisc.receiveShadow = true;
  bottomDisc.name = 'GlassBase';
  root.add(bottomDisc);

  // 5. Glass neck threads (3 molded torus rings)
  const threadRingGeo = trackGeo(new THREE.TorusGeometry(0.71, 0.024, 12, 48));
  threadRingGeo.rotateX(Math.PI / 2);
  [1.04, 1.13, 1.21].forEach((y, idx) => {
    const ring = new THREE.Mesh(threadRingGeo, glassThreadMat);
    ring.position.y = y;
    ring.name = `NeckThread_${idx}`;
    root.add(ring);
  });

  // 6. Subtle brushed brass accent collar separating shoulder and neck
  const collarGeo = trackGeo(new THREE.TorusGeometry(0.725, 0.014, 14, 56));
  collarGeo.rotateX(Math.PI / 2);
  const collarMesh = new THREE.Mesh(collarGeo, brassTrimMat);
  collarMesh.position.y = 0.955;
  collarMesh.name = 'BrassCollar';
  root.add(collarMesh);

  // 7. Curved front label (matte cotton paper)
  const frontArc = Math.PI * 0.86;
  const frontLabelGeo = trackGeo(
    new THREE.CylinderGeometry(0.962, 0.962, 1.22, 48, 1, true, -frontArc / 2, frontArc)
  );
  const frontLabelMesh = new THREE.Mesh(frontLabelGeo, frontLabelMat);
  frontLabelMesh.position.y = -0.14;
  frontLabelMesh.renderOrder = 4;
  frontLabelMesh.name = 'FrontLabel';
  root.add(frontLabelMesh);

  // 8. Curved back label
  const backArc = Math.PI * 0.64;
  const backLabelGeo = trackGeo(
    new THREE.CylinderGeometry(
      0.961,
      0.961,
      1.08,
      40,
      1,
      true,
      Math.PI - backArc / 2,
      backArc
    )
  );
  const backLabelMesh = new THREE.Mesh(backLabelGeo, backLabelMat);
  backLabelMesh.position.y = -0.14;
  backLabelMesh.renderOrder = 4;
  backLabelMesh.name = 'BackLabel';
  root.add(backLabelMesh);

  // 9. Turned wood lid assembly (group with inner cork/lining + top medallion + brass lip)
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 1.18, 0);
  lidGroup.name = 'WoodLidGroup';

  const lidProfile = [
    new THREE.Vector2(0.0, 0.285),
    new THREE.Vector2(0.68, 0.285),
    new THREE.Vector2(0.77, 0.255),
    new THREE.Vector2(0.81, 0.19),
    new THREE.Vector2(0.81, -0.05),
    new THREE.Vector2(0.76, -0.11),
    new THREE.Vector2(0.68, -0.11),
  ];
  const lidMesh = new THREE.Mesh(trackGeo(new THREE.LatheGeometry(lidProfile, 60)), woodMat);
  lidMesh.castShadow = true;
  lidMesh.receiveShadow = true;
  lidGroup.add(lidMesh);

  const lidInnerMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#8E5D30'),
      roughness: 0.85,
      metalness: 0.0,
      transparent: true,
      opacity: 1,
    }),
    1
  );
  const lidBottomCap = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.69, 0.69, 0.06, 48)),
    lidInnerMat
  );
  lidBottomCap.position.y = -0.07;
  lidGroup.add(lidBottomCap);

  const lidBrassLipGeo = trackGeo(new THREE.TorusGeometry(0.808, 0.011, 10, 56));
  lidBrassLipGeo.rotateX(Math.PI / 2);
  const lidBrassLip = new THREE.Mesh(lidBrassLipGeo, brassTrimMat);
  lidBrassLip.position.y = -0.04;
  lidGroup.add(lidBrassLip);

  const lidStickerGeo = trackGeo(new THREE.CircleGeometry(0.56, 48));
  lidStickerGeo.rotateX(-Math.PI / 2);
  const lidStickerMesh = new THREE.Mesh(lidStickerGeo, lidStickerMat);
  lidStickerMesh.position.y = 0.289;
  lidGroup.add(lidStickerMesh);

  root.add(lidGroup);

  // 10. Tamper-evident cotton paper seal strip
  const sealCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.475, 0.25),
    new THREE.Vector3(0, 1.475, 0.66),
    new THREE.Vector3(0, 1.38, 0.822),
    new THREE.Vector3(0, 1.07, 0.822),
    new THREE.Vector3(0, 0.82, 0.91),
    new THREE.Vector3(0, 0.49, 0.968),
  ]);
  const sealPoints = sealCurve.getPoints(24);
  const sealWidth = 0.21;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  sealPoints.forEach((p, idx) => {
    const v = idx / (sealPoints.length - 1);
    positions.push(-sealWidth / 2, p.y, p.z);
    positions.push(sealWidth / 2, p.y, p.z);
    uvs.push(0, 1 - v);
    uvs.push(1, 1 - v);
    if (idx < sealPoints.length - 1) {
      const a = idx * 2;
      indices.push(a, a + 1, a + 2);
      indices.push(a + 1, a + 3, a + 2);
    }
  });
  const sealGeo = trackGeo(new THREE.BufferGeometry());
  sealGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  sealGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  sealGeo.setIndex(indices);
  sealGeo.computeVertexNormals();
  const sealMesh = new THREE.Mesh(sealGeo, sealMat);
  sealMesh.renderOrder = 5;
  sealMesh.name = 'SealStrip';
  root.add(sealMesh);

  // 11. Turned wooden honey dipper accessory (available for future hero/studio scenes)
  const dipperGroup = new THREE.Group();
  dipperGroup.position.set(0.18, 1.68, 0.05);
  dipperGroup.rotation.set(0.18, 0.2, -0.46);
  dipperGroup.visible = false;
  dipperGroup.name = 'HoneyDipper';

  const handle = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.055, 0.042, 1.75, 20)),
    dipperWoodMat
  );
  handle.position.y = 0.35;
  dipperGroup.add(handle);

  const headGroup = new THREE.Group();
  headGroup.position.y = -0.62;
  const discSizes = [0.16, 0.2, 0.215, 0.2, 0.16];
  discSizes.forEach((r, idx) => {
    const disc = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(r, r, 0.055, 24)),
      dipperWoodMat
    );
    disc.position.y = (idx - 2) * 0.088;
    headGroup.add(disc);
  });
  dipperGroup.add(headGroup);

  const dropMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#F5B321'),
      emissive: new THREE.Color('#9E5005'),
      emissiveIntensity: 0.35,
      roughness: 0.08,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.94,
    }),
    0.94
  );
  const drip = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.095, 20, 16)), dropMat);
  drip.scale.set(0.88, 1.42, 0.88);
  drip.position.set(0, -0.98, 0);
  dipperGroup.add(drip);
  root.add(dipperGroup);

  // 12. InstancedMesh golden honey droplets (single draw call for 32 dynamic particles)
  const dropletCount = 32;
  const dropletMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#FFFFFF'),
      emissive: new THREE.Color('#9E4A05'),
      emissiveIntensity: 0.32,
      roughness: 0.09,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.92,
    }),
    0.92
  );
  const sharedDropGeo = trackGeo(new THREE.SphereGeometry(0.09, 14, 12));
  const explosionMesh = new THREE.InstancedMesh(sharedDropGeo, dropletMat, dropletCount);
  explosionMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  explosionMesh.frustumCulled = false;
  explosionMesh.visible = false;
  explosionMesh.name = 'HoneyDropletsInstanced';

  const palette = [
    new THREE.Color('#F5B321'),
    new THREE.Color('#E89A16'),
    new THREE.Color('#FFCA54'),
    new THREE.Color('#C86D0A'),
  ];
  const explosionSeeds: ExplosionParticleSeed[] = [];
  for (let i = 0; i < dropletCount; i++) {
    const angle = (i / dropletCount) * Math.PI * 2;
    const elev = (Math.sin(i * 1.9) * 0.55 + 0.18) * 1.15;
    const dist = 1.32 + (i % 5) * 0.28;
    const tint = palette[i % palette.length];
    explosionMesh.setColorAt(i, tint);
    explosionSeeds.push({
      dir: new THREE.Vector3(Math.cos(angle) * dist, elev, Math.sin(angle) * dist * 0.72),
      baseScale: 0.42 + (i % 4) * 0.22,
      spin: new THREE.Vector3((i % 3) * 0.4, (i % 5) * 0.3, (i % 2) * 0.5),
      phase: i * 0.7,
      tint,
    });
  }
  if (explosionMesh.instanceColor) explosionMesh.instanceColor.needsUpdate = true;
  root.add(explosionMesh);

  // Soft radial contact shadow plane grounded directly below jar base
  const shadowGeo = trackGeo(new THREE.PlaneGeometry(3.2, 3.2));
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: textures.shadowTexture,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    }),
    0.65
  );
  const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
  shadowPlane.position.y = -1.35;
  shadowPlane.name = 'ContactShadow';
  root.add(shadowPlane);

  const interiorGlowMat = trackMat(
    new THREE.SpriteMaterial({
      map: textures.glowSprite,
      color: new THREE.Color('#FFD166'),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    1
  );
  const glowSprite = new THREE.Sprite(interiorGlowMat);
  glowSprite.position.set(0, 1.05, -0.35);
  glowSprite.scale.set(4.2, 4.2, 1);
  root.add(glowSprite);

  const setOpacity = (opacity: number) => {
    const clamped = Math.max(0, Math.min(1, opacity));
    root.visible = clamped > 0.01;
    opacityMaterials.forEach(({ mat, baseOpacity }) => {
      if (mat === interiorGlowMat) return;
      mat.opacity = baseOpacity * clamped;
    });
  };

  const refreshTexturesWithLogo = (newLogo: HTMLImageElement) => {
    const prev = textures;
    textures = createJarTextures(newLogo, maxAnisotropy);

    frontLabelMat.map = textures.frontLabel;
    backLabelMat.map = textures.backLabel;
    lidStickerMat.map = textures.lidSticker;
    sealMat.map = textures.sealStrip;
    woodMat.map = textures.woodAlbedo;
    woodMat.bumpMap = textures.woodBump;
    woodMat.roughnessMap = textures.woodRoughness;
    dipperWoodMat.map = textures.woodAlbedo;
    dipperWoodMat.bumpMap = textures.woodBump;
    dipperWoodMat.roughnessMap = textures.woodRoughness;
    baseGlassMat.bumpMap = textures.bottomBump;
    shadowMat.map = textures.shadowTexture;
    interiorGlowMat.map = textures.glowSprite;

    frontLabelMat.needsUpdate = true;
    backLabelMat.needsUpdate = true;
    lidStickerMat.needsUpdate = true;
    sealMat.needsUpdate = true;
    woodMat.needsUpdate = true;
    dipperWoodMat.needsUpdate = true;
    baseGlassMat.needsUpdate = true;
    shadowMat.needsUpdate = true;
    interiorGlowMat.needsUpdate = true;

    prev.dispose();
  };

  return {
    root,
    lidGroup,
    sealMesh,
    dipperGroup,
    explosionMesh,
    explosionSeeds,
    shadowPlane,
    glowSprite,
    interiorGlowMat,
    setOpacity,
    refreshTexturesWithLogo,
    dispose: () => {
      textures.dispose();
      disposables.forEach((d) => d.dispose());
    },
  };
}
