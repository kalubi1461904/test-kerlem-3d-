import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useViewportTier } from './hooks/useResponsiveAssets';
import { useAssetProgress } from './hooks/useAssetProgress';
import { animateLoadingExit } from './animations/loadingAnimation';
import { createOpeningTimeline, type OpeningState } from './animations/openingAnimation';
import { initMasterScrollTimeline } from './animations/scrollTimeline';
import { LoadingScreen } from './components/LoadingScreen/LoadingScreen';
import { HoneyJar3D } from './components/HoneyJar3D/HoneyJar3D';
import { StudioDock } from './components/StudioDock/StudioDock';
import { Navigation } from './components/Navigation/Navigation';
import { ProgressBar } from './components/ProgressBar/ProgressBar';
import { OrderDrawer } from './components/OrderDrawer/OrderDrawer';
import { Footer } from './components/Footer/Footer';
import { HeroScene } from './scenes/HeroScene/HeroScene';
import { WomanScene } from './scenes/WomanScene/WomanScene';
import { AthleteScene } from './scenes/AthleteScene/AthleteScene';
import { FamilyScene } from './scenes/FamilyScene/FamilyScene';
import { HoneyExplosionScene } from './scenes/HoneyExplosionScene/HoneyExplosionScene';
import { NaturalHoneyScene } from './scenes/NaturalHoneyScene/NaturalHoneyScene';
import { WelcomeScene } from './scenes/WelcomeScene/WelcomeScene';
import type { ExperiencePhase, JarStudioState, SceneTelemetryState } from './types/kerLem';

const DEFAULT_STUDIO_STATE: JarStudioState = {
  active: false,
  lighting: 'natural',
  lidLift: 0,
  yawOffset: 0,
};

export default function App() {
  const tier = useViewportTier();
  const { reducedMotion, toggleReducedMotion } = useReducedMotion();

  const [threeReady, setThreeReady] = useState(false);
  const [phase, setPhase] = useState<ExperiencePhase>('loading');
  const [activeScene, setActiveScene] = useState(0);
  const [globalProgress, setGlobalProgress] = useState(0);
  const [orderOpen, setOrderOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState('miel-pur-500g');
  const [studioState, setStudioState] = useState<JarStudioState>(DEFAULT_STUDIO_STATE);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const openingCurtainRef = useRef<HTMLDivElement | null>(null);
  const openingStartedRef = useRef(false);

  const telemetryRef = useRef<SceneTelemetryState>({
    phase: 'loading',
    scrollScenePos: 0,
    activeScene: 0,
    openingProgress: 0,
    globalProgress: 0,
  });
  const studioRef = useRef<JarStudioState>({ ...DEFAULT_STUDIO_STATE });

  const handleStudioChange = useCallback((next: JarStudioState) => {
    studioRef.current = next;
    setStudioState(next);
  }, []);

  const handleStudioReset = useCallback(() => {
    const resetState: JarStudioState = {
      ...DEFAULT_STUDIO_STATE,
      lighting: studioRef.current.lighting,
    };
    studioRef.current = resetState;
    setStudioState(resetState);
  }, []);

  const handleThreeReady = useCallback(() => {
    setThreeReady(true);
  }, []);

  const handleOpenOrder = useCallback((productId?: string) => {
    setSelectedProductId(productId ?? 'miel-pur-500g');
    setOrderOpen(true);
  }, []);

  const { progress, isComplete } = useAssetProgress(threeReady);

  const finishIntro = useCallback(() => {
    telemetryRef.current.phase = 'ready';
    telemetryRef.current.openingProgress = 1;
    setPhase('ready');
    document.body.style.overflow = '';
  }, []);

  const handleSkipIntro = useCallback(() => {
    openingStartedRef.current = true;
    animateLoadingExit(overlayRef.current, () => {
      finishIntro();
    });
  }, [finishIntro]);

  useEffect(() => {
    if (phase === 'loading' || phase === 'opening') {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  useEffect(() => {
    if (!isComplete || openingStartedRef.current || phase !== 'loading') return;
    openingStartedRef.current = true;

    const timer = window.setTimeout(() => {
      if (reducedMotion) {
        animateLoadingExit(overlayRef.current, finishIntro);
        return;
      }

      telemetryRef.current.phase = 'opening';
      setPhase('opening');

      const state: OpeningState = { progress: 0 };
      const tl = createOpeningTimeline(
        state,
        () => {
          telemetryRef.current.openingProgress = state.progress;
          // Fondu d'opacité simple du rideau (sans parallaxe)
          if (openingCurtainRef.current && state.progress > 0.72) {
            const fade = Math.max(0, 1 - (state.progress - 0.72) / 0.28);
            openingCurtainRef.current.style.opacity = String(fade);
          }
        },
        () => {
          finishIntro();
        }
      );

      return () => {
        tl.kill();
      };
    }, 280);

    return () => window.clearTimeout(timer);
  }, [isComplete, phase, reducedMotion, finishIntro]);

  useEffect(() => {
    const handle = initMasterScrollTimeline(telemetryRef, reducedMotion, (sceneIdx, prog) => {
      setActiveScene((prev) => (prev === sceneIdx ? prev : sceneIdx));
      setGlobalProgress(prog);
    });
    return () => handle.cleanup();
  }, [reducedMotion]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && orderOpen) setOrderOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [orderOpen]);

  return (
    <div className="relative min-h-screen w-full bg-[#341707] text-[#F5E5D8]">
      <Navigation
        activeScene={activeScene}
        reducedMotion={reducedMotion}
        onToggleMotion={toggleReducedMotion}
        onOpenOrder={handleOpenOrder}
      />

      <ProgressBar activeScene={activeScene} globalProgress={globalProgress} />

      <main className="relative z-10 w-full">
        <HeroScene tier={tier} />
        <WomanScene tier={tier} />
        <AthleteScene tier={tier} />
        <FamilyScene tier={tier} />
        <HoneyExplosionScene tier={tier} />
        <NaturalHoneyScene tier={tier} />
        <WelcomeScene tier={tier} onOpenOrder={handleOpenOrder} />
      </main>

      <Footer
        reducedMotion={reducedMotion}
        onToggleMotion={toggleReducedMotion}
        onOpenOrder={handleOpenOrder}
      />

      {phase === 'opening' && (
        <div
          ref={openingCurtainRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 bg-[#612F12]"
          style={{ opacity: 1 }}
        />
      )}

      <LoadingScreen
        progress={progress}
        visible={phase === 'loading'}
        onSkip={handleSkipIntro}
        overlayRef={overlayRef}
      />

      <HoneyJar3D
        telemetryRef={telemetryRef}
        studioRef={studioRef}
        tier={tier}
        reducedMotion={reducedMotion}
        onReady={handleThreeReady}
      />

      <StudioDock
        visible={phase === 'ready' && !orderOpen}
        studioState={studioState}
        onChange={handleStudioChange}
        onReset={handleStudioReset}
      />

      <OrderDrawer
        open={orderOpen}
        initialProductId={selectedProductId}
        onClose={() => setOrderOpen(false)}
      />
    </div>
  );
}
