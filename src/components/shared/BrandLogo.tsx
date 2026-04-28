import React from 'react';

interface CassetteProps {
  width?: number;
}

export const CassetteSVG: React.FC<CassetteProps> = ({ width = 80 }) => {
  const h = Math.round(width * 0.75);
  return (
    <svg
      width={width}
      height={h}
      viewBox="0 0 80 60"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated', filter: 'drop-shadow(0 0 8px rgba(255,140,0,0.55))' }}
    >
      <rect x="0"  y="4"  width="80" height="52" rx="5" fill="#1e1008" />
      <rect x="2"  y="6"  width="76" height="48" rx="3" fill="#2e1a0c" />
      <rect x="6"  y="8"  width="68" height="30" fill="#8b3a00" />
      <rect x="6"  y="8"  width="68" height="9"  fill="#ff8c00" />
      <rect x="6"  y="17" width="68" height="12" fill="#c05800" />
      <rect x="6"  y="29" width="68" height="9"  fill="#6b2800" />
      <circle cx="18" cy="23" r="9"  fill="#100800" />
      <circle cx="18" cy="23" r="6"  fill="#1e1008" />
      <circle cx="18" cy="23" r="2"  fill="#888"    />
      <circle cx="62" cy="23" r="9"  fill="#100800" />
      <circle cx="62" cy="23" r="6"  fill="#1e1008" />
      <circle cx="62" cy="23" r="2"  fill="#888"    />
      <rect x="28" y="12" width="24" height="18" rx="2" fill="#100800" />
      <rect x="31" y="20" width="18" height="2"  fill="#2e1a0c" />
      <rect x="6"  y="40" width="68" height="10" rx="1" fill="#100800" />
      <rect x="24" y="46" width="32" height="10" rx="2" fill="#0a0500" />
      <rect x="6"  y="8"  width="68" height="1"  fill="rgba(255,200,100,0.28)" />
    </svg>
  );
};

interface BrandLogoProps {
  cassetteWidth?: number;
  nameSize?: string;
  mpegSize?: string;
  horizontal?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  cassetteWidth = 68,
  nameSize = '0.62rem',
  mpegSize = '1.2rem',
  horizontal = false,
}) => (
  <div className={`flex ${horizontal ? 'flex-row' : 'flex-col'} items-center gap-3`}>
    <CassetteSVG width={cassetteWidth} />
    <div className={`flex flex-col ${horizontal ? 'items-start' : 'items-center'} leading-none`}>
      <span
        className="font-pixel"
        style={{ fontSize: nameSize, letterSpacing: '0.06em', color: '#ffd700', textShadow: '0 0 8px #ffd700' }}
      >
        KRYPTONITA
      </span>
      <div className="flex items-center gap-1 mt-1">
        <span
          className="font-pixel"
          style={{ fontSize: mpegSize, letterSpacing: '0.1em', color: '#fff700', textShadow: '0 0 14px #ffd700, 0 0 28px #ff8c00' }}
        >
          MPEG
        </span>
        <span style={{ fontSize: '0.8rem' }}>⭐</span>
      </div>
    </div>
  </div>
);
