import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  BRAND_IDENTITY,
  PRODUCTS,
  SCENE_IMAGES,
  buildWhatsAppLink,
  formatOptionalPrice,
} from '../../assets/assetRegistry';
import { ResponsiveImage } from '../../components/ResponsiveImage/ResponsiveImage';
import type { ViewportTier } from '../../types/kerLem';

interface WelcomeSceneProps {
  tier: ViewportTier;
  onOpenOrder: (productId?: string) => void;
}

export const WelcomeScene: React.FC<WelcomeSceneProps> = ({ tier, onOpenOrder }) => {
  const waUrl = buildWhatsAppLink(
    `Bonjour ${BRAND_IDENTITY.name}, je souhaite découvrir vos formats et commander du miel pur de Tambacounda.`
  );

  return (
    <>
      <section
        id="welcome"
        data-scene-index="6"
        className="relative flex min-h-screen items-start overflow-hidden bg-[#341707] pt-24 pb-16 text-[#F5E5D8] lg:items-center lg:py-24"
      >
        <div
          data-jar-anchor="welcome"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <ResponsiveImage
            imageSet={SCENE_IMAGES.welcome}
            tier={tier}
            className="h-full w-full"
          />
        </div>

        {/* Measured dual side scrims keeping the table jar at x 34%..48% untouched */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, rgba(36, 15, 4, 0.92) 0%, rgba(46, 20, 6, 0.68) 23%, rgba(46, 20, 6, 0) 34%, rgba(46, 20, 6, 0) 64%, rgba(46, 20, 6, 0.56) 78%, rgba(36, 15, 4, 0.88) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(36, 15, 4, 0.92) 0%, rgba(46, 20, 6, 0.5) 42%, rgba(46, 20, 6, 0) 66%)',
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:px-12">
          <div className="scene-copy-reveal max-w-[330px] lg:max-w-[340px] xl:max-w-[370px]">
            <h2
              className="font-display text-balance font-bold leading-[1.03] tracking-[-0.03em] text-[#F5E5D8]"
              style={{ fontSize: 'clamp(2.35rem, 3.7vw, 3.55rem)' }}
            >
              Bienvenue chez Kër Lem.
            </h2>

            <p className="mt-5 text-[15px] font-normal leading-[1.64] text-[#F5E5D8]/92 sm:text-[16px]">
              Le miel pur et authentique de Tambacounda, au cœur de votre quotidien.
            </p>

            <div className="mt-7 flex flex-col items-start gap-3">
              <a
                href="#nos-produits"
                className="btn-kl inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-sm bg-[#F5B321] px-6 py-3.5 text-sm font-semibold text-[#341707] hover:bg-[#ffbe36]"
              >
                Découvrir nos produits
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-kl inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border border-[#F5E5D8]/45 px-5 py-3 text-sm font-medium text-[#F5E5D8] hover:border-[#F5B321] hover:text-[#F5B321]"
              >
                <MessageCircle className="h-4 w-4" />
                Commander sur WhatsApp
              </a>
            </div>
          </div>

          <div className="scene-copy-reveal max-w-[285px] lg:max-w-[270px] lg:text-right">
            <div
              aria-hidden="true"
              className="mb-3.5 h-[2px] w-10 bg-[#F5B321] lg:ml-auto"
            />
            <p className="text-[14px] font-normal leading-[1.66] text-[#F5E5D8]/88 sm:text-[15px]">
              Du terroir vivant jusqu’aux repas partagés, chaque pot porte une part de
              chaleur et de sincérité.
            </p>
          </div>
        </div>
      </section>

      <section
        id="nos-produits"
        className="relative z-10 border-t border-[#612F12]/12 bg-[#FBF3EC] py-20 text-[#612F12] lg:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#612F12] sm:text-4xl lg:text-[2.75rem]">
                La collection Kër Lem
              </h3>
            </div>
            <p className="max-w-[44ch] text-sm leading-[1.64] text-[#612F12]/78 sm:text-[15px]">
              Disponibilités, formats et tarifs confirmés directement avec notre équipe
              par message WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-sm border border-[#612F12]/14 bg-[#F5E5D8]/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#CDC6B3]/40">
                  <img
                    src={product.image}
                    alt={`${product.name} — ${product.format}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#612F12]/72">
                    <span>{product.format}</span>
                    <span>Tambacounda</span>
                  </div>

                  <h4 className="font-display mt-2.5 text-xl font-bold tracking-[-0.018em] text-[#612F12]">
                    {product.name}
                  </h4>

                  <p className="mb-6 mt-2.5 text-sm leading-relaxed text-[#612F12]/82">
                    {product.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#612F12]/12 pt-4">
                    <span className="text-xs font-semibold text-[#6E6002] sm:text-sm">
                      {formatOptionalPrice(product.priceFcfa)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenOrder(product.id)}
                      className="btn-kl shrink-0 whitespace-nowrap rounded-sm border border-[#612F12] px-5 py-2.5 text-xs font-medium text-[#612F12] hover:bg-[#612F12] hover:text-[#F5E5D8]"
                    >
                      Demander
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
