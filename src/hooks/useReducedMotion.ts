import { useEffect, useState } from 'react';

const STORAGE_KEY = 'ker-lem-reduced-motion';

/**
 * Respecte la préférence système `prefers-reduced-motion` tout en offrant
 * au visiteur un bouton explicite pour réduire ou réactiver les animations.
 */
export function useReducedMotion() {
  const [systemPrefers, setSystemPrefers] = useState(false);
  const [userOverride, setUserOverride] = useState<boolean | null>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'true') return true;
      if (saved === 'false') return false;
      return null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setSystemPrefers(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setSystemPrefers(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const reducedMotion = userOverride !== null ? userOverride : systemPrefers;

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
  }, [reducedMotion]);

  const toggleReducedMotion = () => {
    const next = !reducedMotion;
    setUserOverride(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // ignore storage errors
    }
  };

  return { reducedMotion, toggleReducedMotion };
}
