import React from 'react';
import { SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface WomanSceneProps {
  tier: ViewportTier;
}

export const WomanScene: React.FC<WomanSceneProps> = ({ tier }) => {
  return (
    <section
      id="woman"
      data-scene-index="1"
      className="relative flex min-h-screen items-start overflow-hidden bg-[#341707] pt-24 pb-16 text-[#F5E5D8] lg:items-center lg:py-24"
    >
      <div
        data-jar-anchor="woman"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ResponsiveImage
          imageSet={SCENE_IMAGES.woman}
          tier={tier}
          className="h-full w-full"
        />
      </div>

      {/* Measured dual side scrims: calm reading lanes, center jar & subject untouched */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(36, 15, 4, 0.88) 0%, rgba(46, 20, 6, 0.62) 22%, rgba(46, 20, 6, 0) 35%, rgba(46, 20, 6, 0) 68%, rgba(46, 20, 6, 0.56) 82%, rgba(36, 15, 4, 0.86) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(36, 15, 4, 0.9) 0%, rgba(46, 20, 6, 0.5) 42%, rgba(46, 20, 6, 0) 66%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12">
        <div className="scene-copy-reveal max-w-[360px] lg:max-w-[370px] xl:max-w-[400px]">
          <h2
            className="font-display text-balance font-bold leading-[1.03] tracking-[-0.03em] text-[#F5E5D8]"
            style={{ fontSize: 'clamp(2.4rem, 4vw, 3.85rem)' }}
          >
            Le rituel du quotidien.
          </h2>

          <p className="mt-5 text-[15px] font-normal leading-[1.64] text-[#F5E5D8]/92 sm:text-[16px]">
            Une touche de miel pour des repas plus savoureux et des instants naturellement
            gourmands.
          </p>
        </div>

        <div className="scene-copy-reveal max-w-[300px] lg:max-w-[270px] lg:text-right">
          <div
            aria-hidden="true"
            className="mb-3.5 h-[2px] w-10 bg-[#F5B321] lg:ml-auto"
          />
          <p className="text-[14px] font-normal leading-[1.66] text-[#F5E5D8]/86 sm:text-[15px]">
            Un filet versé sur une salade croquante, des fruits de saison ou une tartine
            chaude : le geste simple qui réchauffe la table chaque jour.
          </p>
        </div>
      </div>
    </section>
  );
};
