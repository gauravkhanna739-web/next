import { useState } from 'react';
import { Wrench } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  fallbackTitle?: string;
  eager?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  fallbackTitle,
  eager = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EEF4FA] text-[#334155] p-6 text-center ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <Wrench className="w-7 h-7 text-[#0B5CAD] mb-2" aria-hidden="true" />
        <p className="text-sm font-medium text-[#0F1F33]">{fallbackTitle || alt}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E9EEF4] ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
}
