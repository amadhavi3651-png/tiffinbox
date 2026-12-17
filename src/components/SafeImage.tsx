import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#FFF6E5] via-[#F7E6C8] to-[#EED5AE] text-[#2B2B2B] p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-[#E8871E]/15 flex items-center justify-center text-[#2F6B3C]">
          <Utensils className="w-6 h-6" aria-hidden="true" />
        </div>
        <p className="font-heading font-semibold text-sm text-[#2B2B2B]">
          {fallbackTitle}
        </p>
        <p className="text-xs text-[#5C554C]">Ghar jaisa khana, roz.</p>
      </div>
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
};
