import React from 'react';
import { SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface HoneyExplosionSceneProps {
  tier: ViewportTier;
}

export const HoneyExplosionScene: React.FC<HoneyExplosionSceneProps> = ({ tier }) => {
  return (
    <section
      id="explosion"
      data-scene-index="4"
      className="relative flex min-h-screen items-stretch overflow-hidden bg-[#241004] pt-24 pb-16 text-[#F5E5D8] lg:py-24"
    >
      <div
        data-jar-anchor="explosion"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ResponsiveImage
          imageSet={SCENE_IMAGES.explosion}
          tier={tier}
          className="h-full w-full"
        />
      </div>

      {/* Left dark reading gradient + gentle bottom-right edge vignette for split paragraph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(30, 13, 3, 0.92) 0%, rgba(36, 16, 4, 0.66) 28%, rgba(36, 16, 4, 0.12) 46%, rgba(36, 16, 4, 0) 56%), radial-gradient(ellipse 26% 34% at 96% 90%, rgba(28, 12, 3, 0.86) 0%, rgba(30, 13, 3, 0.35) 58%, rgba(30, 13, 3, 0) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(30, 13, 3, 0.9) 0%, rgba(36, 16, 4, 0.45) 40%, rgba(36, 16, 4, 0) 64%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-12">
        <div className="scene-copy-reveal max-w-[380px] lg:max-w-[420px]">
          <h2
            className="font-display text-balance font-bold leading-[1.02] tracking-[-0.03em] text-[#F5E5D8]"
            style={{ fontSize: 'clamp(2.5rem, 4.2vw, 3.95rem)' }}
          >
            L’explosion de miel.
          </h2>

          <p className="mt-5 text-[15px] font-normal leading-[1.66] text-[#F5E5D8]/92 sm:text-[16px]">
            Le miel se déploie en une vague généreuse autour du pot intact. Une matière
            vivante, lumineuse et ambrée, saisie en plein mouvement.
          </p>
        </div>

        <div className="scene-copy-reveal max-w-[270px] lg:max-w-[225px] lg:self-end lg:pb-2 lg:text-right">
          <div
            aria-hidden="true"
            className="mb-3.5 h-[2px] w-10 bg-[#F5B321] lg:ml-auto"
          />
          <p className="text-[14px] font-normal leading-[1.64] text-[#F5E5D8]/86">
            Sans artifice ni transformation excessive : toute l’intensité aromatique
            récoltée au cœur de Tambacounda.
          </p>
        </div>
      </div>
    </section>
  );
};
