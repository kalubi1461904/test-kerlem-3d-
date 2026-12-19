import React from 'react';
import { ArrowDown } from 'lucide-react';
import { SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface HeroSceneProps {
  tier: ViewportTier;
}

export const HeroScene: React.FC<HeroSceneProps> = ({ tier }) => {
  return (
    <section
      id="hero"
      data-scene-index="0"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#2B1205] pt-[84px] pb-16 text-[#F5E5D8]"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <ResponsiveImage
          imageSet={SCENE_IMAGES.hero}
          tier={tier}
          priority
          className="h-full w-full"
          imgClassName="scale-[1.04] opacity-55 blur-[1.5px]"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(95deg, rgba(36, 15, 4, 0.9) 0%, rgba(46, 20, 6, 0.72) 44%, rgba(46, 20, 6, 0.25) 75%, rgba(46, 20, 6, 0.35) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(36, 15, 4, 0.88) 0%, rgba(46, 20, 6, 0.52) 52%, rgba(36, 15, 4, 0.82) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5 lg:pr-4">
          <h1
            className="font-display text-balance font-bold leading-[1.02] tracking-[-0.032em] text-[#F5E5D8]"
            style={{ fontSize: 'clamp(2.85rem, 4.9vw, 4.65rem)' }}
          >
            La douceur qui accompagne chaque instant.
          </h1>

          <p className="mt-6 max-w-[40ch] text-[15px] font-normal leading-[1.66] text-[#F5E5D8]/88 sm:text-[16px]">
            Un miel pur et authentique de Tambacounda, pour apporter une touche de douceur
            à chaque moment du quotidien.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#woman"
              className="btn-kl inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-sm bg-[#F5B321] px-7 py-3.5 text-sm font-semibold text-[#341707] shadow-lg hover:bg-[#ffbe36]"
            >
              Découvrir Kër Lem
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#nos-produits"
              className="btn-kl shrink-0 whitespace-nowrap border-b border-[#F5E5D8]/50 pb-1 text-sm font-medium text-[#F5E5D8] hover:border-[#F5B321] hover:text-[#F5B321]"
            >
              Découvrir nos produits
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#F5E5D8]/18 pt-5 text-xs text-[#F5E5D8]/76">
            <span>100 % naturel</span>
            <span aria-hidden="true">·</span>
            <span>Non chauffé</span>
            <span aria-hidden="true">·</span>
            <span>Sans additifs</span>
            <span aria-hidden="true">·</span>
            <span>Sans sucre ajouté</span>
          </div>
        </div>

        <div className="hidden min-h-[420px] lg:col-span-7 lg:block" aria-hidden="true" />
      </div>
    </section>
  );
};
