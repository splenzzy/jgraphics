import { useState, useRef, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

function getWebpSource(src: string): string | null {
  if (src.startsWith('/assets/aistudio/Screenshot_') && src.endsWith('.png')) {
    return src.replace('/assets/aistudio/', '/assets/optimized/').replace(/\.png$/, '.webp');
  }
  return null;
}

export function StudioImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'J Graphics Studio Project',
  loading = 'eager',
  fetchPriority = 'auto',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const webpSrc = getWebpSource(src);

  useEffect(() => {
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src]);

  if (hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-neutral-100 via-neutral-50 to-neutral-200 p-6 text-center text-neutral-600"
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-8 h-8 mb-2 text-neutral-400" aria-hidden="true" />
        <p className="text-sm font-semibold text-neutral-800">{fallbackTitle}</p>
        <p className="text-xs text-neutral-500 mt-1">J Graphics Production Showcase</p>
      </div>
    );
  }

  return (
    <picture className="block w-full h-full">
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-200 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </picture>
  );
}
