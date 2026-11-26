import React, { useState } from 'react';
import { AircraftSilhouette } from './AircraftSilhouette';

interface ResilientImageProps {
  src: string;
  alt: string;
  aircraftId?: string;
  fallbackTitle?: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  aircraftId = 'f22-raptor',
  fallbackTitle,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600 p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <AircraftSilhouette aircraftId={aircraftId} className="w-20 h-20 text-slate-500" />
        {fallbackTitle && (
          <span className="mt-2 text-xs font-medium text-slate-600 text-center">
            {fallbackTitle}
          </span>
        )}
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
