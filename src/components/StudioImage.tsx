import { useState } from 'react';
import { Layers } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assetPath';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
}

export function StudioImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  fallbackTitle = 'One Vision Print Studio',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClassName} w-full bg-[#14161D] border border-zinc-800 flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 text-zinc-500 mb-3" strokeWidth={1.5} />
        <span className="text-sm font-semibold text-zinc-200">{fallbackTitle}</span>
        <span className="text-xs text-zinc-400 mt-1">Pratinjau Media Cetak</span>
      </div>
    );
  }

  return (
    <div className={`${aspectClassName} w-full overflow-hidden bg-[#14161D] ${className}`}>
      <img
        src={resolveAssetUrl(src)}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
