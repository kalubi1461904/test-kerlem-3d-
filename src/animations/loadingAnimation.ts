import gsap from 'gsap';

export function animateLoadingExit(
  overlayEl: HTMLElement | null,
  onComplete: () => void
): gsap.core.Tween | null {
  if (!overlayEl) {
    onComplete();
    return null;
  }
  return gsap.to(overlayEl, {
    opacity: 0,
    duration: 0.85,
    ease: 'power2.inOut',
    onComplete,
  });
}
