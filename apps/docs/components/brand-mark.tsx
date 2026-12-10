import { useId } from 'react';

export function OgBrandMark({ size = 26 }: { size?: number }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `og-bg-${uid}`;
  const strokeId = `og-st-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="16" y1="1" x2="16" y2="31" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        <linearGradient id={strokeId} x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="8" fill={`url(#${bgId})`} stroke={`url(#${strokeId})`} strokeWidth="1.25" />
      <rect x="2" y="2" width="28" height="28" rx="7" stroke="#ffffff" strokeOpacity="0.05" strokeWidth="1" />
      <path
        d="M22.7 9.3A9.5 9.5 0 1 0 25.5 16h-3.1"
        stroke="#ffffff"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="3" stroke="#e4e4e7" strokeWidth="2.2" />
    </svg>
  );
}
