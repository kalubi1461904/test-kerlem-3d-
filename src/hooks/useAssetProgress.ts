import { useEffect, useState } from 'react';
import { PRIORITY_PRELOAD_URLS } from '../assets/assetRegistry';

export interface AssetProgressResult {
  progress: number;
  isComplete: boolean;
  loadedCount: number;
  totalCount: number;
}

export function useAssetProgress(threeReady: boolean): AssetProgressResult {
  const [loadedCount, setLoadedCount] = useState(0);
  const [fontsReady, setFontsReady] = useState(false);
  const [timedOut, setTimedOut] = useState(false);

  const imageUrls = PRIORITY_PRELOAD_URLS;
  const totalCount = imageUrls.length + 2;

  useEffect(() => {
    let active = true;
    const settled = new Set<string>();

    const mark = (key: string) => {
      if (!active || settled.has(key)) return;
      settled.add(key);
      setLoadedCount(settled.size);
    };

    const imgInstances: HTMLImageElement[] = imageUrls.map((url) => {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      const done = () => mark(url);
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
      img.src = url;
      if (img.complete) done();
      return img;
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) setFontsReady(true);
      });
    } else {
      setFontsReady(true);
    }

    const timeoutId = window.setTimeout(() => {
      if (active) setTimedOut(true);
    }, 6500);

    return () => {
      active = false;
      window.clearTimeout(timeoutId);
      imgInstances.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [imageUrls]);

  const effectiveLoaded =
    loadedCount + (fontsReady ? 1 : 0) + (threeReady ? 1 : 0);
  const rawProgress = Math.min(100, Math.round((effectiveLoaded / totalCount) * 100));
  const progress = timedOut ? 100 : rawProgress;
  const isComplete = timedOut || (loadedCount >= imageUrls.length && fontsReady && threeReady);

  return {
    progress,
    isComplete,
    loadedCount: effectiveLoaded,
    totalCount,
  };
}
