import { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <span
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-variant p-4 text-center"
      >
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest/80 text-light-primary shadow-sm">
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            chair
          </span>
        </span>
        <span className="font-title text-title-md text-light-on-surface">
          {fallbackTitle ?? alt}
        </span>
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
