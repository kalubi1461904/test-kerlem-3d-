import React from 'react';
import { SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface FamilySceneProps {
  tier: ViewportTier;
}

export const FamilyScene: React.FC<FamilySceneProps> = ({ tier }) => {
  return (
    <section
      id="family"
      data-scene-index="3"
      className="relative flex min-h-screen items-start overflow-hidden bg-[#341707] pt-24 pb-16 text-[#F5E5D8] lg:items-center lg:py-24"
    >
      <div
        data-jar-anchor="family"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ResponsiveImage
          imageSet={SCENE_IMAGES.family}
          tier={tier}
          className="h-full w-full"
        />
      </div>

      {/* Measured dual side scrims keeping mother, daughter & table jar crystal clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(36, 15, 4, 0.84) 0%, rgba(46, 20, 6, 0.54) 20%, rgba(46, 20, 6, 0) 31%, rgba(46, 20, 6, 0) 64%, rgba(46, 20, 6, 0.62) 78%, rgba(36, 15, 4, 0.9) 100%)',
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
        <div className="scene-copy-reveal order-2 max-w-[275px] lg:order-1 lg:max-w-[260px]">
          <div aria-hidden="true" className="mb-3.5 h-[2px] w-10 bg-[#F5B321]" />
          <p className="text-[14px] font-normal leading-[1.66] text-[#F5E5D8]/88 sm:text-[15px]">
            Dans la chaleur de la cuisine familiale, les mains préparent, versent et
            transmettent le goût des choses sincères.
          </p>
        </div>

        <div className="scene-copy-reveal order-1 max-w-[340px] lg:order-2 lg:max-w-[350px] lg:text-right">
          <h2
            className="font-display text-balance font-bold leading-[1.03] tracking-[-0.03em] text-[#F5E5D8]"
            style={{ fontSize: 'clamp(2.35rem, 3.7vw, 3.55rem)' }}
          >
            Le goût du partage.
          </h2>

          <p className="mt-5 text-[15px] font-normal leading-[1.64] text-[#F5E5D8]/92 sm:text-[16px]">
            En cuisine, au petit-déjeuner ou au goûter, Kër Lem accompagne les moments que
            l’on aime partager.
          </p>
        </div>
      </div>
    </section>
  );
};
