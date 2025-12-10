import React from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'lazy' | 'eager';
  sizes?: string;
  priority?: boolean;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  sizes = '100vw',
  priority = false
}) => {
  // Generate WebP version of the source
  const srcPath = src.replace(/\.(png|jpg|jpeg)$/i, '');
  const webpSrc = `${srcPath}.webp`;
  
  // Determine if we should show WebP or fallback
  const canUseWebP = (() => {
    if (typeof window === 'undefined') return false;
    const webp = new Image();
    webp.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
    return webp.decode ? true : false;
  })();

  const loadingType = priority ? 'eager' : loading;

  return (
    <picture className={className}>
      {/* WebP source for modern browsers */}
      {canUseWebP && (
        <source
          srcSet={`${webpSrc} 1x`}
          type="image/webp"
          sizes={sizes}
        />
      )}
      
      {/* Fallback for older browsers */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loadingType}
        sizes={sizes}
        style={{ width: '100%', height: 'auto' }}
        decoding="async"
        onError={(e) => {
          // If WebP fails, ensure we still have the fallback
          const target = e.target as HTMLImageElement;
          if (target.src !== src) {
            target.src = src;
          }
        }}
      />
    </picture>
  );
};

export default OptimizedImage;