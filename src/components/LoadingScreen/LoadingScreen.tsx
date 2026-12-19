import React, { useEffect, useRef } from 'react';
import { OFFICIAL_LOGO_URL } from '../../assets/assetRegistry';

interface LoadingScreenProps {
  progress: number;
  visible: boolean;
  onSkip: () => void;
  overlayRef: React.RefObject<HTMLDivElement | null>;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  progress,
  visible,
  onSkip,
  overlayRef,
}) => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (barRef.current) {
      barRef.current.style.transform = `scaleX(${Math.max(0.02, Math.min(1, progress / 100))})`;
    }
  }, [progress]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Chargement de l’expérience Kër Lem"
      className="fixed inset-0 z-40 flex flex-col items-center justify-between bg-[#612F12] px-6 py-10 text-[#F5E5D8]"
    >
      <div className="flex flex-col items-center gap-4 pt-4">
        <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#FBF3EC] p-2 shadow-lg">
          <img
            src={OFFICIAL_LOGO_URL}
            alt="Logo officiel Kër Lem"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain mix-blend-multiply"
          />
        </div>
        <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-[#F5B321]">
          Kër Lem
        </p>
      </div>

      <div className="flex w-full max-w-[340px] flex-col items-center gap-4 pb-6">
        <div className="flex w-full items-center justify-between text-xs font-medium tracking-[0.06em] text-[#F5E5D8]/85">
          <span>Préparation de la maison du quotidien</span>
          <span className="tabular-nums text-[#F5B321]">{progress}%</span>
        </div>

        <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#F5E5D8]/25">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-[#6E6002] transition-transform duration-300 ease-out"
            style={{ transform: 'scaleX(0.02)' }}
          />
        </div>

        <button
          type="button"
          onClick={onSkip}
          className="mt-2 cursor-pointer border-b border-[#F5E5D8]/40 pb-0.5 text-xs font-medium text-[#F5E5D8]/80 transition-colors hover:border-[#F5B321] hover:text-[#F5B321]"
        >
          Passer l’introduction
        </button>
      </div>
    </div>
  );
};
