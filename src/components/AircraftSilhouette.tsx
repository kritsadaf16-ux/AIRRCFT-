import React from 'react';

interface AircraftSilhouetteProps {
  aircraftId: string;
  className?: string;
}

const SILHOUETTE_PATHS: Record<string, string> = {
  'f22-raptor':
    'M60 6 L64 20 L66 36 L102 62 L102 74 L67 74 L68 85 L85 98 L85 107 L65 104 L63 108 L57 108 L55 104 L35 107 L35 98 L52 85 L53 74 L18 74 L18 62 L54 36 L56 20 Z',
  'f35-lightning':
    'M60 8 L64 22 L66 38 L100 64 L100 76 L67 76 L68 87 L84 99 L84 108 L64 105 L63 111 L57 111 L56 105 L36 108 L36 99 L52 87 L53 76 L20 76 L20 64 L54 38 L56 22 Z',
  'f16-falcon':
    'M60 6 L63 22 L66 38 L98 66 L98 76 L65 76 L64 88 L82 100 L82 107 L63 103 L62 112 L58 112 L57 103 L38 107 L38 100 L56 88 L55 76 L22 76 L22 66 L54 38 L57 22 Z',
  'su57-felon':
    'M60 5 L64 20 L69 34 L106 64 L106 78 L71 78 L70 90 L88 102 L88 110 L68 106 L65 106 L63 98 L60 112 L57 98 L55 106 L52 106 L32 110 L32 102 L50 90 L49 78 L14 78 L14 64 L51 34 L56 20 Z',
  'jas39-gripen':
    'M60 8 L63 24 L76 34 L76 41 L64 40 L65 48 L96 84 L96 92 L64 92 L62 112 L58 112 L56 92 L24 92 L24 84 L55 48 L56 40 L44 41 L44 34 L57 24 Z',
  'dassault-rafale':
    'M60 7 L64 24 L80 38 L80 46 L66 45 L67 52 L100 84 L100 94 L66 92 L65 106 L55 106 L54 92 L20 94 L20 84 L53 52 L54 45 L40 46 L40 38 L56 24 Z',
  'chengdu-j20':
    'M60 4 L64 19 L80 30 L80 38 L65 38 L66 52 L100 82 L100 94 L68 94 L67 108 L63 111 L57 111 L53 108 L52 94 L20 94 L20 82 L54 52 L55 38 L40 38 L40 30 L56 19 Z',
  'eurofighter-typhoon':
    'M60 8 L63 20 L78 26 L78 33 L64 33 L65 50 L102 90 L102 96 L66 96 L65 108 L55 108 L54 96 L18 96 L18 90 L55 50 L56 33 L42 33 L42 26 L57 20 Z',
};

export const AircraftSilhouette: React.FC<AircraftSilhouetteProps> = ({
  aircraftId,
  className = '',
}) => {
  const path = SILHOUETTE_PATHS[aircraftId] || SILHOUETTE_PATHS['f22-raptor'];

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle blueprint grid lines */}
      <line x1="60" y1="0" x2="60" y2="120" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 3" />
      <line x1="0" y1="60" x2="120" y2="60" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="3 3" />
      <path
        d={path}
        fill="currentColor"
        fillOpacity="0.88"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
};
