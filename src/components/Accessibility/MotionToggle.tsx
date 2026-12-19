import React from 'react';
import { Accessibility } from 'lucide-react';

interface MotionToggleProps {
  reducedMotion: boolean;
  onToggle: () => void;
  dark?: boolean;
}

/**
 * Contrôle d'accessibilité permettant de réduire ou réactiver les animations 3D et de scroll.
 */
export const MotionToggle: React.FC<MotionToggleProps> = ({
  reducedMotion,
  onToggle,
  dark = false,
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={reducedMotion}
      className={`btn-kl inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border px-3.5 py-2 text-xs font-medium ${
        dark
          ? 'border-[#F5E5D8]/25 text-[#F5E5D8] hover:border-[#F5B321] hover:text-[#F5B321]'
          : 'border-[#612F12]/25 text-[#612F12] hover:border-[#6E6002] hover:text-[#6E6002]'
      }`}
    >
      <Accessibility className="h-3.5 w-3.5" />
      <span>{reducedMotion ? 'Activer les animations' : 'Réduire les animations'}</span>
    </button>
  );
};
