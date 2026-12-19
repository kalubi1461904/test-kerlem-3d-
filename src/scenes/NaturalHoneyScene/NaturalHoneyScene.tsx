import React from 'react';
import { BRAND_COMMITMENTS, SCENE_IMAGES } from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface NaturalHoneySceneProps {
  tier: ViewportTier;
}

export const NaturalHoneyScene: React.FC<NaturalHoneySceneProps> = ({ tier }) => {
  return (
    <section
      id="natural"
      data-scene-index="5"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#341707] text-[#F5E5D8]"
    >
      <div
        data-jar-anchor="natural"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <ResponsiveImage
          imageSet={SCENE_IMAGES.natural}
          tier={tier}
          className="h-full w-full"
        />
      </div>

      {/* Measured left/right reading scrims + bottom horizontal bar scrim, center jar crystal clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(36, 15, 4, 0.88) 0%, rgba(46, 20, 6, 0.54) 22%, rgba(46, 20, 6, 0) 34%, rgba(46, 20, 6, 0) 66%, rgba(46, 20, 6, 0.54) 78%, rgba(36, 15, 4, 0.88) 100%), linear-gradient(180deg, rgba(36, 15, 4, 0) 60%, rgba(30, 12, 3, 0.72) 82%, rgba(28, 11, 3, 0.92) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(36, 15, 4, 0.9) 0%, rgba(46, 20, 6, 0.36) 30%, rgba(46, 20, 6, 0) 52%, rgba(30, 12, 3, 0.8) 76%, rgba(28, 11, 3, 0.95) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1380px] flex-col justify-between gap-12 px-5 pt-24 pb-10 sm:px-8 lg:px-12 lg:pt-28 lg:pb-12">
        {/* Upper split editorial row flanking the center jar */}
        <div className="flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="scene-copy-reveal max-w-[340px] lg:max-w-[350px]">
            <h2
              className="font-display text-balance font-bold leading-[1.03] tracking-[-0.03em] text-[#F5E5D8]"
              style={{ fontSize: 'clamp(2.3rem, 3.6vw, 3.5rem)' }}
            >
              Une richesse naturelle.
            </h2>

            <p className="mt-5 text-[15px] font-normal leading-[1.64] text-[#F5E5D8]/92 sm:text-[16px]">
              Une matière généreuse, une couleur ambrée et toute l’authenticité d’un miel
              issu de Tambacounda.
            </p>
          </div>

          <div className="scene-copy-reveal max-w-[290px] lg:mt-3 lg:max-w-[275px] lg:text-right">
            <div
              aria-hidden="true"
              className="mb-3.5 h-[2px] w-10 bg-[#F5B321] lg:ml-auto"
            />
            <p className="text-[14px] font-normal leading-[1.66] text-[#F5E5D8]/86 sm:text-[15px]">
              Texture onctueuse, transparence lumineuse et goût sincère préservés sans
              chauffe excessive.
            </p>
          </div>
        </div>

        {/* Bottom horizontal 3-column aligned bar: Origine, Pureté, Conseils */}
        <div className="scene-copy-reveal border-t border-[#F5E5D8]/28 pt-5 pb-1">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-10">
            {BRAND_COMMITMENTS.map((item) => (
              <div key={item.title} className="flex flex-col">
                <div aria-hidden="true" className="mb-2.5 h-[2px] w-8 bg-[#F5B321]" />
                <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] text-[#F5E5D8]">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-[36ch] text-[13px] font-normal leading-[1.6] text-[#F5E5D8]/84 sm:text-[14px]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
