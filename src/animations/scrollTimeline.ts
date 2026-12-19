import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { SceneTelemetryState } from '../types/kerLem';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollTimelineHandle {
  cleanup: () => void;
  refresh: () => void;
}

export function initMasterScrollTimeline(
  telemetryRef: { current: SceneTelemetryState },
  reducedMotion: boolean,
  onSceneChange: (sceneIndex: number, globalProgress: number) => void
): ScrollTimelineHandle {
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>('section[data-scene-index]')
  );

  const getAnchorsY = () =>
    sections.map((el, i) => {
      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      if (i === 0) return 0;
      if (i === sections.length - 1) return Math.max(0, top - window.innerHeight * 0.06);
      return top + Math.min(rect.height, window.innerHeight) * 0.5 - window.innerHeight * 0.5;
    });

  const sync = () => {
    if (sections.length === 0) return;
    const ys = getAnchorsY();
    const last = ys.length - 1;
    const scrollY = window.scrollY;

    let scenePos = 0;
    if (scrollY <= ys[0]) scenePos = 0;
    else if (scrollY >= ys[last]) scenePos = last;
    else {
      let i = 0;
      while (i < last - 1 && scrollY > ys[i + 1]) i++;
      const span = Math.max(1, ys[i + 1] - ys[i]);
      scenePos = i + Math.max(0, Math.min(1, (scrollY - ys[i]) / span));
    }

    const active = Math.round(scenePos);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const globalProgress = Math.max(0, Math.min(1, scrollY / maxScroll));

    telemetryRef.current.scrollScenePos = scenePos;
    telemetryRef.current.activeScene = active;
    telemetryRef.current.globalProgress = globalProgress;

    onSceneChange(active, globalProgress);
  };

  const masterTrigger = ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: sync,
    onRefresh: sync,
  });

  const ctx = gsap.context(() => {
    if (!reducedMotion) {
      gsap.utils.toArray<HTMLElement>('.scene-copy-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.25, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }
  });

  sync();
  window.addEventListener('resize', sync, { passive: true });

  return {
    refresh: () => {
      ScrollTrigger.refresh();
      sync();
    },
    cleanup: () => {
      window.removeEventListener('resize', sync);
      masterTrigger.kill();
      ctx.revert();
    },
  };
}
