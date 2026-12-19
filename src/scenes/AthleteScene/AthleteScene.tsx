import React from 'react';
import { SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface AthleteSceneProps {
  tier: ViewportTier;
}

export const AthleteScene: React.FC<AthleteSceneProps> = ({ tier }) => {
  return (
    <section
      id="athlete"
      data-scene-index="2"
      className="relative flex min-h-screen items-start overflow-hidden bg-[#341707] pt-24 pb-16 text-[#F5E5D8] lg:pt-24 xl:pt-28"
    >
      <div
        data-jar-anchor="athlete"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ResponsiveImage
          imageSet={SCENE_IMAGES.athlete}
          tier={tier}
          className="h-full w-full"
        />
      </div>

      {/* Subtle corner scrims keeping athlete face & right foreground jar completely open */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'radial-gradient(ellipse 46% 48% at 86% 18%, rgba(36, 15, 4, 0.88) 0%, rgba(46, 20, 6, 0.5) 56%, rgba(46, 20, 6, 0) 86%), radial-gradient(ellipse 36% 40% at 10% 24%, rgba(36, 15, 4, 0.78) 0%, rgba(46, 20, 6, 0.4) 55%, rgba(46, 20, 6, 0) 86%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(36, 15, 4, 0.9) 0%, rgba(46, 20, 6, 0.48) 40%, rgba(46, 20, 6, 0) 64%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12 lg:px-12">
        <div className="scene-copy-reveal order-2 max-w-[270px] lg:order-1 lg:mt-3 lg:max-w-[250px]">
          <div aria-hidden="true" className="mb-3.5 h-[2px] w-10 bg-[#F5B321]" />
          <p className="text-[14px] font-normal leading-[1.64] text-[#F5E5D8]/86 sm:text-[15px]">
            Avant ou après la séance, dans un bol de yaourt ou une boisson tiède, pour
            retrouver du tonus sans artifice.
          </p>
        </div>

        <div className="scene-copy-reveal order-1 max-w-[360px] lg:order-2 lg:max-w-[390px] lg:text-right">
          <h2
            className="font-display text-balance font-bold leading-[1.03] tracking-[-0.03em] text-[#F5E5D8]"
            style={{ fontSize: 'clamp(2.35rem, 3.7vw, 3.55rem)' }}
          >
            L’énergie au naturel.
          </h2>

          <p className="mt-4 text-[15px] font-normal leading-[1.62] text-[#F5E5D8]/92 sm:text-[16px]">
            Une douceur naturelle qui accompagne vos moments d’effort et de mouvement.
          </p>
        </div>
      </div>
    </section>
  );
};
