import { useEffect, useState } from 'react';
import type { ResponsiveImageSet, ViewportTier } from '../types/kerLem';

export function getViewportTier(width: number): ViewportTier {
  if (width >= 1024) return 'desktop';
  if (width >= 640) return 'tablet';
  return 'mobile';
}

export function useViewportTier(): ViewportTier {
  const [tier, setTier] = useState<ViewportTier>(() =>
    typeof window !== 'undefined' ? getViewportTier(window.innerWidth) : 'desktop'
  );

  useEffect(() => {
    const onResize = () => {
      const next = getViewportTier(window.innerWidth);
      setTier((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return tier;
}

export function selectResponsiveImage(
  imageSet: ResponsiveImageSet,
  tier: ViewportTier
): { src: string; objectPosition: string } {
  const src = imageSet[tier];
  const objectPosition = imageSet.objectPosition?.[tier] ?? '50% 50%';
  return { src, objectPosition };
}
