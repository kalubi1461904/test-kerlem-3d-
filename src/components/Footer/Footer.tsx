import React from 'react';
import { Instagram, Mail, MessageCircle } from 'lucide-react';
import {
  BRAND_IDENTITY,
  OFFICIAL_LOGO_URL,
  buildWhatsAppLink,
} from '../../assets/assetRegistry';
import { MotionToggle } from '../Accessibility/MotionToggle';

interface FooterProps {
  reducedMotion: boolean;
  onToggleMotion: () => void;
  onOpenOrder: (productId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  reducedMotion,
  onToggleMotion,
  onOpenOrder,
}) => {
  const waUrl = buildWhatsAppLink(
    `Bonjour ${BRAND_IDENTITY.name}, je souhaite en savoir plus sur votre miel pur de Tambacounda.`
  );

  return (
    <footer
      id="contact"
      className="relative z-20 border-t border-[#F5E5D8]/14 bg-[#612F12] text-[#F5E5D8]"
    >
      <div className="mx-auto max-w-[1380px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#F5E5D8] p-1">
                <img
                  src={OFFICIAL_LOGO_URL}
                  alt="Emblème Kër Lem"
                  className="h-full w-full object-contain mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-display text-2xl font-bold tracking-[0.04em]">
                {BRAND_IDENTITY.name}
              </span>
            </div>

            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-[#F5E5D8]/82">
              {BRAND_IDENTITY.promise}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenOrder('miel-pur-500g')}
                className="btn-kl rounded-sm bg-[#F5B321] px-5 py-2.5 text-xs font-medium text-[#341707] hover:bg-[#ffbe36]"
              >
                Commander
              </button>
              <MotionToggle
                reducedMotion={reducedMotion}
                onToggle={onToggleMotion}
                dark
              />
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.12em] text-[#F5B321]">
              Explorer
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5E5D8]/84">
              <li>
                <a href="#hero" className="hover:text-[#F5B321]">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#woman" className="hover:text-[#F5B321]">
                  Nos usages
                </a>
              </li>
              <li>
                <a href="#natural" className="hover:text-[#F5B321]">
                  Le miel
                </a>
              </li>
              <li>
                <a href="#welcome" className="hover:text-[#F5B321]">
                  Notre histoire
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-medium tracking-[0.12em] text-[#F5B321]">
              Contact & commandes
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F5E5D8]/84">
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#F5B321]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F5B321]" />
                  <span>{BRAND_IDENTITY.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_IDENTITY.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#F5B321]"
                >
                  <Mail className="h-4 w-4 text-[#F5B321]" />
                  <span>{BRAND_IDENTITY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#F5B321]"
                >
                  <Instagram className="h-4 w-4 text-[#F5B321]" />
                  <span>{BRAND_IDENTITY.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-[#F5E5D8]/16 pt-6 text-xs text-[#CDC6B3] sm:flex-row sm:items-center">
          <p>© 2026 Kër Lem. Tous droits réservés.</p>
          <p>{BRAND_IDENTITY.origin}</p>
        </div>
      </div>
    </footer>
  );
};
