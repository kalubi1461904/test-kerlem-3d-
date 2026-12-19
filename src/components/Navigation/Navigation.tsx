import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MotionToggle } from '../Accessibility/MotionToggle';

interface NavigationProps {
  activeScene: number;
  reducedMotion: boolean;
  onToggleMotion: () => void;
  onOpenOrder: (productId?: string) => void;
}

const NAV_ITEMS = [
  { href: '#hero', label: 'Accueil' },
  { href: '#welcome', label: 'Notre histoire' },
  { href: '#natural', label: 'Le miel' },
  { href: '#woman', label: 'Nos usages' },
  { href: '#contact', label: 'Contact' },
];

export const Navigation: React.FC<NavigationProps> = ({
  reducedMotion,
  onToggleMotion,
  onOpenOrder,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [onLightSection, setOnLightSection] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDark = !onLightSection;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const catalogEl = document.getElementById('nos-produits');
      if (catalogEl) {
        const rect = catalogEl.getBoundingClientRect();
        setOnLightSection(rect.top <= 68);
      } else {
        setOnLightSection(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const surface = isDark
    ? scrolled
      ? 'bg-[#341707]/90 text-[#F5E5D8] border-[#F5E5D8]/12'
      : 'bg-[#341707]/45 text-[#F5E5D8] border-transparent'
    : 'bg-[#F5E5D8]/95 text-[#612F12] border-[#612F12]/14';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 border-b transition-colors duration-300 ${surface}`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        <a
          href="#hero"
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-[0.04em]"
        >
          KËR LEM
        </a>

        <nav
          className="hidden items-center gap-7 text-sm font-normal lg:flex"
          aria-label="Navigation principale"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-underline shrink-0 whitespace-nowrap transition-opacity hover:opacity-80"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenOrder('miel-pur-500g')}
            className={`btn-kl hidden shrink-0 whitespace-nowrap rounded-sm px-5 py-2.5 text-xs font-medium tracking-wide sm:inline-flex ${
              isDark
                ? 'bg-[#F5B321] text-[#341707] hover:bg-[#ffbe36]'
                : 'bg-[#6E6002] text-[#F5E5D8] hover:bg-[#584c02]'
            }`}
          >
            Commander
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border lg:hidden ${
              isDark
                ? 'border-[#F5E5D8]/35 text-[#F5E5D8]'
                : 'border-[#612F12]/28 text-[#612F12]'
            }`}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={`border-t px-6 py-6 lg:hidden ${
            isDark
              ? 'border-[#F5E5D8]/14 bg-[#341707] text-[#F5E5D8]'
              : 'border-[#612F12]/14 bg-[#FBF3EC] text-[#612F12]'
          }`}
        >
          <nav className="flex flex-col gap-4 text-base" aria-label="Menu mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-current/10 pb-3"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <MotionToggle
                reducedMotion={reducedMotion}
                onToggle={onToggleMotion}
                dark={isDark}
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenOrder('miel-pur-500g');
              }}
              className="btn-kl mt-2 w-full rounded-sm bg-[#6E6002] px-5 py-3.5 text-sm font-medium text-[#F5E5D8]"
            >
              Commander
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
