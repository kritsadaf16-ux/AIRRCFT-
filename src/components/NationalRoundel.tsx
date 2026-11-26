import React from 'react';
import { CountryId } from '../data/aircraft';

interface NationalRoundelProps {
  countryId: CountryId;
  size?: number;
  className?: string;
}

export const NationalRoundel: React.FC<NationalRoundelProps> = ({
  countryId,
  size = 22,
  className = '',
}) => {
  switch (countryId) {
    case 'usa':
      return (
        <svg
          width={size * 1.45}
          height={size}
          viewBox="0 0 36 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect x="1" y="8" width="34" height="8" fill="#1E3A8A" stroke="#0F172A" strokeWidth="1" />
          <rect x="2" y="10.5" width="32" height="3" fill="#FFFFFF" />
          <rect x="2" y="11.3" width="32" height="1.4" fill="#DC2626" />
          <circle cx="18" cy="12" r="9" fill="#1E3A8A" stroke="#0F172A" strokeWidth="1" />
          <polygon
            points="18,4.5 20.1,10.2 26.2,10.3 21.3,13.9 23.1,19.7 18,16.2 12.9,19.7 14.7,13.9 9.8,10.3 15.9,10.2"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'russia':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <polygon
            points="12,2 14.9,8.7 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.7"
            fill="#DC2626"
            stroke="#1E3A8A"
            strokeWidth="1.2"
          />
          <polygon
            points="12,4.6 14.1,9.6 19.4,10 15.3,13.6 16.5,18.8 12,16 7.5,18.8 8.7,13.6 4.6,10 9.9,9.6"
            fill="#DC2626"
            stroke="#FFFFFF"
            strokeWidth="0.9"
          />
        </svg>
      );
    case 'sweden':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="12" r="10.5" fill="#1D4ED8" stroke="#0F172A" strokeWidth="1" />
          <path d="M9 9.5L10 6.5L12 8.5L14 6.5L15 9.5H9Z" fill="#FACC15" />
          <path d="M5.5 16L6.5 13L8.5 15L10.5 13L11.5 16H5.5Z" fill="#FACC15" />
          <path d="M12.5 16L13.5 13L15.5 15L17.5 13L18.5 16H12.5Z" fill="#FACC15" />
        </svg>
      );
    case 'france':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="12" r="10.5" fill="#DC2626" stroke="#FACC15" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="7" fill="#FFFFFF" />
          <circle cx="12" cy="12" r="3.6" fill="#1D4ED8" />
        </svg>
      );
    case 'china':
      return (
        <svg
          width={size * 1.45}
          height={size}
          viewBox="0 0 36 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect x="1" y="9.5" width="34" height="5" fill="#DC2626" stroke="#FACC15" strokeWidth="0.9" />
          <polygon
            points="18,3.5 20.1,9.5 26.5,9.5 21.3,13.2 23.3,19.3 18,15.5 12.7,19.3 14.7,13.2 9.5,9.5 15.9,9.5"
            fill="#DC2626"
            stroke="#FACC15"
            strokeWidth="1"
          />
        </svg>
      );
    case 'europe':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="12" r="10.5" fill="#1E293B" stroke="#0F172A" strokeWidth="1" />
          <circle cx="12" cy="12" r="7" fill="#1D4ED8" />
          <circle cx="12" cy="12" r="3.5" fill="#DC2626" />
        </svg>
      );
  }
};

export const RtafRoundel: React.FC<{ size?: number; className?: string }> = ({
  size = 18,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <circle cx="12" cy="12" r="10.5" fill="#DC2626" stroke="#0F172A" strokeWidth="0.8" />
    <circle cx="12" cy="12" r="7" fill="#FFFFFF" />
    <circle cx="12" cy="12" r="3.8" fill="#1D4ED8" />
  </svg>
);
