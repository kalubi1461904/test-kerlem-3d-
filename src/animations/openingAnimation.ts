import gsap from 'gsap';

export interface OpeningState {
  progress: number;
}

export function createOpeningTimeline(
  state: OpeningState,
  onUpdate: () => void,
  onComplete: () => void
): gsap.core.Timeline {
  const tl = gsap.timeline({
    onUpdate,
    onComplete,
  });

  tl.fromTo(
    state,
    { progress: 0 },
    {
      progress: 1,
      duration: 2.9,
      ease: 'power2.inOut',
    }
  );

  return tl;
}
