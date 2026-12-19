import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { JarStudioState, StudioLightingPreset } from '../../types/kerLem';

interface StudioDockProps {
  visible: boolean;
  studioState: JarStudioState;
  onChange: (next: JarStudioState) => void;
  onReset: () => void;
}

const LIGHTING_OPTIONS: Array<{ id: StudioLightingPreset; label: string }> = [
  { id: 'natural', label: 'Naturel' },
  { id: 'studio', label: 'Studio' },
  { id: 'amber', label: 'Ambre' },
];

const ANGLE_OPTIONS: Array<{ label: string; yaw: number }> = [
  { label: 'Face', yaw: 0 },
  { label: 'Profil', yaw: 0.62 },
  { label: 'Dos', yaw: Math.PI },
];

/**
 * Compact collapsible bottom-center floating dock (no backdrop-filter over WebGL,
 * no pulsating indicators, <= 15% viewport footprint, keyboard shortcut `H`).
 */
export const StudioDock: React.FC<StudioDockProps> = ({
  visible,
  studioState,
  onChange,
  onReset,
}) => {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'h' || e.key === 'H') {
        setExpanded((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-4 z-[55] flex flex-col items-center px-3"
      role="region"
      aria-label="Contrôles de l'atelier 3D"
    >
      {/* Attached collapse/expand tab */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="pointer-events-auto inline-flex items-center gap-2 rounded-t-md border border-b-0 border-[#F5E5D8]/20 bg-[#261106]/92 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#F5E5D8] transition-colors hover:border-[#F5B321]/50 hover:text-[#F5B321]"
        aria-expanded={expanded}
        aria-controls="kerlem-studio-dock-panel"
      >
        <SlidersHorizontal className="h-3.5 w-3.5 text-[#F5B321]" />
        <span>Atelier 3D</span>
        {expanded ? (
          <ChevronDown className="h-3.5 w-3.5 opacity-80" />
        ) : (
          <ChevronUp className="h-3.5 w-3.5 opacity-80" />
        )}
      </button>

      {/* Collapsible compact horizontal control bar */}
      <div
        id="kerlem-studio-dock-panel"
        className={`pointer-events-auto w-full max-w-[min(860px,94vw)] overflow-hidden rounded-md border border-[#F5E5D8]/20 bg-[#261106]/94 text-[#F5E5D8] shadow-2xl transition-all duration-300 ${
          expanded
            ? 'max-h-40 translate-y-0 px-4 py-3 opacity-100'
            : 'pointer-events-none max-h-0 translate-y-3 border-transparent px-4 py-0 opacity-0'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5 text-xs">
          {/* Lighting presets */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-[#F5E5D8]/68">Éclairage</span>
            <div className="inline-flex overflow-hidden rounded-sm border border-[#F5E5D8]/18">
              {LIGHTING_OPTIONS.map((opt) => {
                const isActive = studioState.lighting === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ ...studioState, lighting: opt.id })}
                    className={`px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F5B321] text-[#341707]'
                        : 'text-[#F5E5D8]/82 hover:bg-[#F5E5D8]/10'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Exploded lid separation slider */}
          <div className="flex items-center gap-2.5">
            <label
              htmlFor="studio-lid-slider"
              className="text-[11px] font-medium text-[#F5E5D8]/68"
            >
              Couvercle
            </label>
            <input
              id="studio-lid-slider"
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={studioState.lidLift}
              onChange={(e) =>
                onChange({
                  ...studioState,
                  active: true,
                  lidLift: parseFloat(e.target.value),
                })
              }
              className="h-1 w-24 cursor-pointer accent-[#F5B321] sm:w-28"
            />
          </div>

          {/* Smooth camera/object angle presets */}
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-[#F5E5D8]/68">Vue</span>
            <div className="inline-flex overflow-hidden rounded-sm border border-[#F5E5D8]/18">
              {ANGLE_OPTIONS.map((opt) => {
                const isActive = Math.abs(studioState.yawOffset - opt.yaw) < 0.08;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() =>
                      onChange({
                        ...studioState,
                        active: opt.yaw !== 0 || studioState.lidLift > 0,
                        yawOffset: opt.yaw,
                      })
                    }
                    className={`px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F5B321] text-[#341707]'
                        : 'text-[#F5E5D8]/82 hover:bg-[#F5E5D8]/10'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reset back to exact background incrustation */}
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#F5E5D8]/22 px-2.5 py-1 text-[11px] font-medium text-[#F5E5D8]/84 transition-colors hover:border-[#F5B321] hover:text-[#F5B321]"
            title="Réinitialiser la pose incrustée"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Réinitialiser</span>
          </button>
        </div>
      </div>
    </div>
  );
};
