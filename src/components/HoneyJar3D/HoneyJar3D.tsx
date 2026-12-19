import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { OFFICIAL_LOGO_URL, PHOTO_JAR_ANCHORS } from '../../assets/assetRegistry';
import {
  evaluateScrollJarPose,
  type DynamicAnchors,
  type JarPose,
  type WorldAnchor,
} from '../../animations/jarTransitions';
import { applyLidState } from '../JarLid/lidController';
import { createHoneyJar, JAR_MODEL_HEIGHT } from './createHoneyJar';
import type {
  JarStudioState,
  SceneTelemetryState,
  StudioLightingPreset,
  ViewportTier,
} from '../../types/kerLem';

const CAMERA_FOV = 34;
const CAMERA_Z = 8.6;

/** Exact procedural model extents (matches createHoneyJar.ts LatheGeometry profiles). */
const JAR_MODEL_WIDTH = 1.9; // radius 0.95 * 2
const CLOSED_HEIGHT = 2.785; // y: -1.32 .. +1.465
const CLOSED_CENTER_Y = 0.0725;
const OPEN_HEIGHT = 2.6; // y: -1.32 .. +1.28
const OPEN_CENTER_Y = -0.02;

/** Module-scope pre-allocated scratch objects (zero GC allocations in render loop). */
const _dropPos = new THREE.Vector3();
const _dropScale = new THREE.Vector3();
const _dropEuler = new THREE.Euler();
const _dropQuat = new THREE.Quaternion();
const _dropMat = new THREE.Matrix4();

const _targetKeyColor = new THREE.Color();
const _targetRimColor = new THREE.Color();
const _targetHemiSky = new THREE.Color();
const _targetHemiGround = new THREE.Color();

interface LightingPresetSpec {
  keyIntensity: number;
  keyColor: string;
  rimIntensity: number;
  rimColor: string;
  hemiIntensity: number;
  hemiSky: string;
  hemiGround: string;
  exposure: number;
  softboxIntensity: number;
}

const LIGHTING_PRESETS: Record<StudioLightingPreset, LightingPresetSpec> = {
  natural: {
    keyIntensity: 2.2,
    keyColor: '#FFEBD0',
    rimIntensity: 1.5,
    rimColor: '#F5B321',
    hemiIntensity: 0.92,
    hemiSky: '#D8E6F5',
    hemiGround: '#612F12',
    exposure: 1.06,
    softboxIntensity: 2.4,
  },
  studio: {
    keyIntensity: 2.75,
    keyColor: '#FFF7EC',
    rimIntensity: 1.35,
    rimColor: '#FFE3B0',
    hemiIntensity: 1.05,
    hemiSky: '#E6EFFA',
    hemiGround: '#7B4620',
    exposure: 1.14,
    softboxIntensity: 4.0,
  },
  amber: {
    keyIntensity: 1.85,
    keyColor: '#FFD699',
    rimIntensity: 2.4,
    rimColor: '#F5B321',
    hemiIntensity: 0.6,
    hemiSky: '#A8B8CF',
    hemiGround: '#3E1A07',
    exposure: 0.98,
    softboxIntensity: 1.8,
  },
};

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

interface HoneyJar3DProps {
  telemetryRef: React.MutableRefObject<SceneTelemetryState>;
  studioRef: React.MutableRefObject<JarStudioState>;
  tier: ViewportTier;
  reducedMotion: boolean;
  onReady: () => void;
}

function parseObjectPosition(posStr: string): [number, number] {
  const parts = posStr.trim().split(/\s+/);
  const parse = (tok?: string): number => {
    if (!tok) return 0.5;
    if (tok === 'left' || tok === 'top') return 0;
    if (tok === 'right' || tok === 'bottom') return 1;
    if (tok === 'center') return 0.5;
    if (tok.endsWith('%')) return parseFloat(tok) / 100;
    return 0.5;
  };
  return [parse(parts[0]), parse(parts[1] ?? parts[0])];
}

function measureAnchor(
  anchorId: keyof DynamicAnchors,
  tier: ViewportTier
): WorldAnchor | undefined {
  const container = document.querySelector<HTMLElement>(`[data-jar-anchor="${anchorId}"]`);
  if (!container) return undefined;
  const rect = container.getBoundingClientRect();
  if (rect.width < 10 || rect.height < 10) return undefined;

  const cfg = PHOTO_JAR_ANCHORS[anchorId][tier];
  const img = container.querySelector<HTMLImageElement>('img');

  let drawLeft = rect.left;
  let drawTop = rect.top;
  let drawW = rect.width;
  let drawH = rect.height;

  // Compute exact CSS object-cover rendered image rectangle
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = rect.width / rect.height;
    const [posX, posY] = parseObjectPosition(getComputedStyle(img).objectPosition || '50% 50%');

    if (imgRatio > boxRatio) {
      drawH = rect.height;
      drawW = drawH * imgRatio;
      drawLeft = rect.left - (drawW - rect.width) * posX;
    } else {
      drawW = rect.width;
      drawH = drawW / imgRatio;
      drawTop = rect.top - (drawH - rect.height) * posY;
    }
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const halfH = Math.tan(THREE.MathUtils.degToRad(CAMERA_FOV * 0.5)) * CAMERA_Z;
  const halfW = halfH * (vw / Math.max(1, vh));

  const vpX = drawLeft + cfg.xPct * drawW;
  const vpY = drawTop + cfg.yPct * drawH;
  const targetPxW = cfg.widthPct * drawW;
  const targetPxH = cfg.heightPct * drawH;

  const ndcX = (vpX / Math.max(1, vw)) * 2 - 1;
  const ndcY = 1 - (vpY / Math.max(1, vh)) * 2;
  const worldW = (targetPxW / Math.max(1, vh)) * (halfH * 2);
  const worldH = (targetPxH / Math.max(1, vh)) * (halfH * 2);

  const modelH = cfg.isOpen ? OPEN_HEIGHT : CLOSED_HEIGHT;
  const modelCenterY = cfg.isOpen ? OPEN_CENTER_Y : CLOSED_CENTER_Y;

  const scaleX = worldW / JAR_MODEL_WIDTH;
  const scaleY = worldH / modelH;

  // Compensate subtle perspective bulge of the front cylinder silhouette
  const frontRadius = 0.962 * scaleX;
  const perspFix = (CAMERA_Z - frontRadius * 0.45) / CAMERA_Z;
  const adjScaleX = scaleX * perspFix;
  const adjScaleY = scaleY * perspFix;

  return {
    x: ndcX * halfW,
    y: ndcY * halfH - modelCenterY * adjScaleY,
    z: 0,
    scaleX: adjScaleX,
    scaleY: adjScaleY,
    scaleZ: adjScaleX,
    isOpen: cfg.isOpen,
    rotY: cfg.rotY,
    rotZ: cfg.rotZ,
  };
}

export const HoneyJar3D: React.FC<HoneyJar3DProps> = ({
  telemetryRef,
  studioRef,
  tier,
  reducedMotion,
  onReady,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const tierRef = useRef<ViewportTier>(tier);
  const reducedRef = useRef<boolean>(reducedMotion);

  tierRef.current = tier;
  reducedRef.current = reducedMotion;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      onReady();
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(vw, vh, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = LIGHTING_PRESETS.natural.exposure;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#341707', 0.012);

    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, vw / Math.max(1, vh), 0.1, 40);
    camera.position.set(0, 0, CAMERA_Z);

    // Mandatory procedural studio reflection map on every device
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    // Warm/cool balanced studio lighting rig (warm key + cool sky/warm ground hemi + golden rim)
    const hemiLight = new THREE.HemisphereLight('#D8E6F5', '#612F12', LIGHTING_PRESETS.natural.hemiIntensity);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFEBD0', LIGHTING_PRESETS.natural.keyIntensity);
    keyLight.position.set(4.6, 5.8, 6.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1.0;
      keyLight.shadow.camera.far = 20.0;
      const d = 3.5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#F5B321', LIGHTING_PRESETS.natural.rimIntensity);
    rimLight.position.set(-5.2, 2.8, -3.4);
    scene.add(rimLight);

    // Studio softboxes for elongated specular highlights across glass & brass collar (GPU only)
    let softboxLeft: THREE.RectAreaLight | null = null;
    let softboxRight: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      softboxLeft = new THREE.RectAreaLight('#FFF4E0', LIGHTING_PRESETS.natural.softboxIntensity, 3.2, 5.4);
      softboxLeft.position.set(-4.2, 1.4, 3.8);
      softboxLeft.lookAt(0, 0, 0);
      scene.add(softboxLeft);

      softboxRight = new THREE.RectAreaLight('#FFDDA3', LIGHTING_PRESETS.natural.softboxIntensity * 0.65, 2.4, 4.8);
      softboxRight.position.set(4.8, 2.0, 2.4);
      softboxRight.lookAt(0, 0, 0);
      scene.add(softboxRight);
    }

    const maxAnisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const rig = createHoneyJar(null, { isSoftwareGl, maxAnisotropy });
    scene.add(rig.root);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const logoImg = new Image();
    logoImg.referrerPolicy = 'no-referrer';
    let disposed = false;
    const applyLogoIfValid = () => {
      if (!disposed && logoImg.complete && logoImg.naturalWidth > 0) {
        rig.refreshTexturesWithLogo(logoImg);
      }
    };
    logoImg.addEventListener('load', applyLogoIfValid, { once: true });
    logoImg.addEventListener('error', () => {});
    logoImg.src = OFFICIAL_LOGO_URL;
    if (logoImg.complete && logoImg.naturalWidth > 0) {
      applyLogoIfValid();
    }

    const anchors: DynamicAnchors = {};
    const anchorIds: Array<keyof DynamicAnchors> = [
      'woman',
      'athlete',
      'family',
      'explosion',
      'natural',
      'welcome',
    ];

    const refreshAnchors = () => {
      const currentTier = tierRef.current;
      anchorIds.forEach((id) => {
        anchors[id] = measureAnchor(id, currentTier);
      });
    };

    const handleResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      refreshAnchors();
    };
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', refreshAnchors, { passive: true });

    const pose: JarPose = {
      x: 0,
      y: 0,
      z: 0,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      scaleX: 1,
      scaleY: 1,
      scaleZ: 1,
      lidOpen: 0,
      lidVisibility: 1,
      shadowOpacity: 0.65,
      dipperAmount: 0,
      explosionAmount: 0,
      jarOpacity: 1,
      warmGlow: 0,
      ambientSpin: 0,
      dockAmount: 0,
    };

    const smoothStep = (t: number) => {
      const c = Math.max(0, Math.min(1, t));
      return c * c * (3 - 2 * c);
    };

    // Damped interactive studio override channels
    let dampedYaw = 0;
    let dampedLidLift = 0;

    const clock = new THREE.Clock();
    let frameId = 0;
    let firstFrameDone = false;

    const afterDraw = (cb: () => void) => {
      if (!renderer) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const updateDroplets = (amt: number, elapsed: number) => {
      if (amt <= 0.02) {
        rig.explosionMesh.visible = false;
        return;
      }
      rig.explosionMesh.visible = true;
      for (let i = 0; i < rig.explosionSeeds.length; i++) {
        const pt = rig.explosionSeeds[i];
        const floatOffset = Math.sin(elapsed * 1.8 + pt.phase) * 0.08;
        _dropPos.set(pt.dir.x * amt, pt.dir.y * amt + floatOffset, pt.dir.z * amt);
        _dropEuler.set(elapsed * pt.spin.x, elapsed * pt.spin.y, elapsed * pt.spin.z);
        _dropQuat.setFromEuler(_dropEuler);
        const s = pt.baseScale * amt;
        _dropScale.set(s, s, s);
        _dropMat.compose(_dropPos, _dropQuat, _dropScale);
        rig.explosionMesh.setMatrixAt(i, _dropMat);
      }
      rig.explosionMesh.instanceMatrix.needsUpdate = true;
    };

    const applyDampedLighting = (preset: StudioLightingPreset, dt: number) => {
      const target = LIGHTING_PRESETS[preset];
      const lambda = reducedRef.current ? 40 : 6;
      keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, target.keyIntensity, lambda, dt);
      rimLight.intensity = THREE.MathUtils.damp(rimLight.intensity, target.rimIntensity, lambda, dt);
      hemiLight.intensity = THREE.MathUtils.damp(hemiLight.intensity, target.hemiIntensity, lambda, dt);
      renderer!.toneMappingExposure = THREE.MathUtils.damp(
        renderer!.toneMappingExposure,
        target.exposure,
        lambda,
        dt
      );

      _targetKeyColor.set(target.keyColor);
      _targetRimColor.set(target.rimColor);
      _targetHemiSky.set(target.hemiSky);
      _targetHemiGround.set(target.hemiGround);
      const cAlpha = 1 - Math.exp(-lambda * dt);
      keyLight.color.lerp(_targetKeyColor, cAlpha);
      rimLight.color.lerp(_targetRimColor, cAlpha);
      hemiLight.color.lerp(_targetHemiSky, cAlpha);
      hemiLight.groundColor.lerp(_targetHemiGround, cAlpha);

      if (softboxLeft && softboxRight) {
        softboxLeft.intensity = THREE.MathUtils.damp(
          softboxLeft.intensity,
          target.softboxIntensity,
          lambda,
          dt
        );
        softboxRight.intensity = THREE.MathUtils.damp(
          softboxRight.intensity,
          target.softboxIntensity * 0.65,
          lambda,
          dt
        );
      }
    };

    const renderFrame = () => {
      if (disposed || !renderer) return;
      const dt = Math.min(0.05, Math.max(0.001, clock.getDelta()));
      const elapsed = clock.elapsedTime;
      const state = telemetryRef.current;
      const studio = studioRef.current;
      const currentTier = tierRef.current;
      const isDesktop = currentTier === 'desktop';
      const isMobile = currentTier === 'mobile';

      applyDampedLighting(studio.lighting, dt);

      const dampLambda = reducedRef.current ? 50 : 7;
      dampedYaw = THREE.MathUtils.damp(dampedYaw, studio.active ? studio.yawOffset : 0, dampLambda, dt);
      dampedLidLift = THREE.MathUtils.damp(
        dampedLidLift,
        studio.active ? studio.lidLift : 0,
        dampLambda,
        dt
      );

      if (state.phase === 'loading') {
        const s = isDesktop ? 0.92 : isMobile ? 0.62 : 0.78;
        rig.root.position.set(0, -0.18, 0.35);
        rig.root.rotation.set(0.08, Math.sin(elapsed * 0.45) * 0.14, 0);
        rig.root.scale.set(s * 0.88, s, s * 0.88);
        rig.setOpacity(1);
        rig.dipperGroup.visible = false;
        rig.explosionMesh.visible = false;
        rig.shadowPlane.visible = true;
        rig.interiorGlowMat.opacity = 0.12 + Math.sin(elapsed * 1.4) * 0.04;
        applyLidState(rig.lidGroup, rig.sealMesh, 0, 0, 1);
      } else if (state.phase === 'opening') {
        const p = state.openingProgress;
        const heroX = isDesktop ? 2.1 : isMobile ? 0.0 : 1.15;
        const heroY = isDesktop ? -0.05 : isMobile ? -0.78 : -0.15;
        const heroScale = isDesktop ? 1.12 : isMobile ? 0.68 : 0.86;
        const baseScale = isDesktop ? 0.92 : isMobile ? 0.62 : 0.78;
        const settle = smoothStep((p - 0.35) / 0.65);
        const s = THREE.MathUtils.lerp(baseScale, heroScale, settle);

        rig.root.position.set(
          THREE.MathUtils.lerp(0, heroX, settle),
          THREE.MathUtils.lerp(-0.18, heroY, settle),
          THREE.MathUtils.lerp(0.35, 0.25, settle)
        );
        rig.root.rotation.set(
          THREE.MathUtils.lerp(0.08, 0.05, settle),
          THREE.MathUtils.lerp(0, -0.28, settle),
          THREE.MathUtils.lerp(0, -0.08, settle)
        );
        rig.root.scale.set(s * 0.88, s, s * 0.88);
        rig.setOpacity(1);
        rig.dipperGroup.visible = false;
        rig.explosionMesh.visible = false;
        rig.shadowPlane.visible = true;

        const lidOpen = p < 0.72 ? smoothStep(p / 0.56) : 1 - smoothStep((p - 0.72) / 0.28);
        applyLidState(rig.lidGroup, rig.sealMesh, lidOpen, 0, 1);
        rig.interiorGlowMat.opacity = Math.sin(Math.min(1, p) * Math.PI) * 0.72;
      } else {
        refreshAnchors();
        evaluateScrollJarPose(state.scrollScenePos, currentTier, anchors, pose);

        // Zero bobbing/spin when docked directly over a photographed honey jar!
        const motionAmt = reducedRef.current ? 0 : 1 - pose.dockAmount;
        const breathY = Math.sin(elapsed * 1.1) * 0.03 * motionAmt;
        const spinOffset = Math.sin(elapsed * 0.55) * 0.14 * pose.ambientSpin;

        rig.root.position.set(pose.x, pose.y + breathY, pose.z);
        rig.root.rotation.set(pose.rotX, pose.rotY + spinOffset + dampedYaw, pose.rotZ);
        rig.root.scale.set(pose.scaleX, pose.scaleY, pose.scaleZ);
        rig.setOpacity(pose.jarOpacity);

        // Keep contact shadow matched cleanly so docked jars blend naturally with photo shadows
        rig.shadowPlane.visible = pose.shadowOpacity > 0.02;
        const sm = rig.shadowPlane.material as THREE.MeshBasicMaterial;
        if (sm) sm.opacity = pose.shadowOpacity;

        // When user lifts lid manually in the studio dock, force lid visibility smoothly
        const effectiveLidVis = Math.max(pose.lidVisibility, dampedLidLift > 0.01 ? 1 : 0);
        const effectiveLidOpen = Math.max(pose.lidOpen, dampedLidLift);
        applyLidState(rig.lidGroup, rig.sealMesh, 0, effectiveLidOpen, effectiveLidVis);
        rig.dipperGroup.visible = false;

        updateDroplets(pose.explosionAmount, elapsed);
        rig.interiorGlowMat.opacity = pose.warmGlow * 0.5 + dampedLidLift * 0.18;
      }

      renderer.render(scene, camera);

      if (!firstFrameDone) {
        firstFrameDone = true;
        onReady();
      }

      if (isSoftwareGl) afterDraw(renderFrame);
      else frameId = window.requestAnimationFrame(renderFrame);
    };

    renderFrame();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', refreshAnchors);
      logoImg.removeEventListener('load', applyLogoIfValid);
      envTarget.dispose();
      rig.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === host) {
          host.removeChild(renderer.domElement);
        }
      }
    };
  }, [telemetryRef, studioRef, onReady]);

  // Unused constant kept referenced to preserve API parity
  void JAR_MODEL_HEIGHT;

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-screen w-screen"
    />
  );
};
