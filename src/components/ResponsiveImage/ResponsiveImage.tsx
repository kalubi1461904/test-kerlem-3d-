import React, { useState } from 'react';
import type { ResponsiveImageSet, ViewportTier } from '../../types/kerLem';

interface ResponsiveImageProps {
  imageSet: ResponsiveImageSet;
  tier: ViewportTier;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Affiche automatiquement la déclinaison Desktop / Tablette / Mobile via `<picture>`
 * sans jamais déformer la photographie, avec secours gracieux si un fichier manque.
 */
export const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  imageSet,
  tier,
  className = '',
  imgClassName = '',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);
  const objectPos = imageSet.objectPosition?.[tier] ?? '50% 50%';

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#F5E5D8] via-[#CDC6B3]/50 to-[#F5B321]/25 p-6 text-center ${className}`}
      >
        <p className="text-sm text-[#612F12]">{imageSet.alt}</p>
      </div>
    );
  }

  return (
    <picture className={`block overflow-hidden ${className}`}>
      <source media="(min-width: 1024px)" srcSet={imageSet.desktop} />
      <source media="(min-width: 640px)" srcSet={imageSet.tablet} />
      <img
        src={imageSet.mobile}
        alt={imageSet.alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition: objectPos }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </picture>
  );
};
