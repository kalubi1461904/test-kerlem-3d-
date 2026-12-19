import React from 'react';
import { SCENE_META } from '../../assets/assetRegistry';

interface ProgressBarProps {
  activeScene: number;
  globalProgress: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  activeScene,
  globalProgress,
}) => {
  const [onLightSection, setOnLightSection] = React.useState(false);

  React.useEffect(() => {
    const check = () => {
      const el = document.getElementById('nos-produits');
      if (!el) {
        setOnLightSection(false);
        return;
      }
      setOnLightSection(el.getBoundingClientRect().top <= window.innerHeight * 0.5);
    };
    window.addEventListener('scroll', check, { passive: true });
    check();
    return () => window.removeEventListener('scroll', check);
  }, []);

  const isDark = !onLightSection;

  return (
    <aside
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      aria-label="Progression du parcours Kër Lem"
    >
      <div
        className={`relative h-36 w-[2px] overflow-hidden rounded-full ${
          isDark ? 'bg-[#F5E5D8]/22' : 'bg-[#CDC6B3]'
        }`}
      >
        <div
          className="absolute inset-x-0 top-0 h-full origin-top"
          style={{
            backgroundColor: isDark ? '#F5B321' : '#6E6002',
            transform: `scaleY(${Math.max(0.06, Math.min(1, globalProgress))})`,
            transition: 'transform 120ms linear',
          }}
        />
      </div>

      <nav className="mt-1 flex flex-col items-end gap-1.5" aria-label="Accès rapide aux scènes">
        {SCENE_META.map((scene, idx) => {
          const active = idx === activeScene;
          return (
            <a
              key={scene.id}
              href={`#${scene.id}`}
              className={`group flex items-center gap-2 text-[11px] transition-opacity ${
                active ? 'opacity-100' : 'opacity-45 hover:opacity-90'
              } ${isDark ? 'text-[#F5E5D8]' : 'text-[#612F12]'}`}
            >
              <span className={active ? 'font-medium opacity-100' : 'opacity-0 group-hover:opacity-100'}>
                {scene.label}
              </span>
              <span
                className={`block h-[2px] transition-all ${
                  active
                    ? isDark
                      ? 'w-5 bg-[#F5B321]'
                      : 'w-5 bg-[#6E6002]'
                    : isDark
                      ? 'w-2.5 bg-[#F5E5D8]/55'
                      : 'w-2.5 bg-[#612F12]/45'
                }`}
              />
            </a>
          );
        })}
      </nav>
    </aside>
  );
};
