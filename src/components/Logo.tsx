interface LogoProps {
  size?: number;
  className?: string;
}

export function Logo({ size = 36, className = '' }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="GEO — Green Earth Ocean"
    >
      <defs>
        <linearGradient id="geo-logo-frame" x1="9" y1="5" x2="55" y2="59" gradientUnits="userSpaceOnUse">
          <stop stopColor="#86efac" />
          <stop offset="0.48" stopColor="#22c55e" />
          <stop offset="1" stopColor="#0f766e" />
        </linearGradient>
        <linearGradient id="geo-logo-globe" x1="19" y1="16" x2="47" y2="47" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="0.55" stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#075985" />
        </linearGradient>
        <linearGradient id="geo-logo-land" x1="23" y1="17" x2="43" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#bef264" />
          <stop offset="0.55" stopColor="#65c842" />
          <stop offset="1" stopColor="#2f8f3b" />
        </linearGradient>
        <linearGradient id="geo-logo-wave" x1="12" y1="43" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#67e8f9" />
          <stop offset="0.45" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
        <clipPath id="geo-logo-globe-clip">
          <circle cx="32" cy="30" r="16" />
        </clipPath>
        <filter id="geo-logo-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#022c22" floodOpacity="0.38" />
        </filter>
      </defs>

      {/* Three bold recycling arrows around the planet */}
      <path d="M11 25 A22 22 0 0 1 28 8" stroke="url(#geo-logo-frame)" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M27 8 L32 8.5 L29.5 13.2 Z" fill="#4ade80" />
      <path d="M43 12 A22 22 0 0 1 53 29" stroke="url(#geo-logo-frame)" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M53 27 L55.5 31 L50.8 31.2 Z" fill="#38bdf8" />
      <path d="M48 45 A22 22 0 0 1 29 53" stroke="url(#geo-logo-frame)" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M30 53 L25.5 51.2 L29 48.5 Z" fill="#22c55e" />
      <circle cx="32" cy="32" r="27.5" stroke="url(#geo-logo-frame)" strokeWidth="1.2" strokeDasharray="1 5" strokeLinecap="round" opacity="0.75" />

      {/* Earth and ocean core */}
      <circle cx="32" cy="30" r="16.8" fill="#0369a1" opacity="0.25" filter="url(#geo-logo-shadow)" />
      <circle cx="32" cy="30" r="16" fill="url(#geo-logo-globe)" />
      <g clipPath="url(#geo-logo-globe-clip)">
        <path d="M18 22 C22 19 23 16 27 15 L31 18 L29 22 L25 23 L23 27 L18 26 Z" fill="url(#geo-logo-land)" />
        <path d="M34 14 L40 16 L42 20 L39 23 L40 27 L35 29 L32 26 L34 22 L31 19 Z" fill="url(#geo-logo-land)" />
        <path d="M24 28 L29 29 L31 34 L28 39 L25 37 L24 33 L21 31 Z" fill="url(#geo-logo-land)" />
        <path d="M37 30 L43 28 L48 31 L45 36 L41 37 L39 42 L35 40 L36 35 L33 33 Z" fill="url(#geo-logo-land)" />
        <path d="M18 30 C25 27 32 28 39 30 C44 32 48 33 52 31" stroke="#bae6fd" strokeWidth="0.8" opacity="0.3" />
        <path d="M17 37 C25 34 34 36 43 38 C47 39 50 39 53 38" stroke="#bae6fd" strokeWidth="0.8" opacity="0.25" />
      </g>
      <circle cx="32" cy="30" r="16" stroke="#bae6fd" strokeWidth="0.8" opacity="0.45" />

      {/* Ocean basin */}
      <path d="M8 46 C15 41 22 42 29 46 C36 50 43 49 56 43 L58 55 C47 60 37 60 28 56 C19 52 14 53 8 56 Z" fill="url(#geo-logo-wave)" />
      <path d="M8 47 C16 43 23 44 30 48 C38 52 46 51 56 46" stroke="#e0f2fe" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
      <path d="M10 52 C17 49 23 50 30 53 C38 56 47 55 55 51" stroke="#0369a1" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />

      {/* Coral and marine life silhouettes */}
      <path d="M13 55 L13 49 M13 52 L10 49 M13 53 L16 49 M17 56 L17 51 M17 53 L20 50 M49 57 L49 51 M49 54 L46 51 M49 54 L52 49" stroke="#075985" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M29 51 C27 49 24 49 22 51 C24 53 27 53 29 51 Z M29 51 L32 49 L32 53 Z" fill="#075985" />
      <path d="M41 49 C39 46 36 46 34 48 C36 50 39 50 41 49 Z M41 49 L44 47 L44 51 Z" fill="#075985" />
      <path d="M22 47 C20 45 18 46 18 48 C20 49 22 49 24 48 C23 48 22 47 22 47 Z" fill="#075985" />

      {/* Small turtle */}
      <ellipse cx="37" cy="55" rx="3.5" ry="2.1" fill="#064e6b" />
      <circle cx="41" cy="54.5" r="1.1" fill="#064e6b" />
      <path d="M34.5 53 L32.5 51.8 M34.5 56 L32.5 57.2 M39.5 53 L41 51.5 M39.5 56 L41 57.2" stroke="#064e6b" strokeWidth="1.1" strokeLinecap="round" />

      {/* Leaf accent above the globe */}
      <path d="M28 12 C30 8 34 7 38 8 C36 12 33 14 28 14 Z" fill="#86efac" />
      <path d="M29 13 C32 11 34 10 36 9" stroke="#166534" strokeWidth="0.8" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

interface LogoFullProps {
  size?: number;
  className?: string;
}

export function LogoFull({ size = 36, className = '' }: LogoFullProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Logo size={size} />
      <div className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight text-white" style={{ fontFamily: "'Cairo', system-ui, sans-serif" }}>
          GEO
        </span>
        <span className="mt-0.5 text-[8px] font-semibold tracking-[0.18em] text-eco-300/70">G · E · O</span>
      </div>
    </div>
  );
}

interface GeoMeaningProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function GeoMeaning({ className = '', size = 'md' }: GeoMeaningProps) {
  const sizes = {
    sm: { letter: 'text-xs', word: 'text-[10px]', pipe: 'text-[10px]' },
    md: { letter: 'text-sm', word: 'text-xs', pipe: 'text-xs' },
    lg: { letter: 'text-base', word: 'text-sm', pipe: 'text-sm' },
  };
  const s = sizes[size];

  return (
    <div className={`flex flex-wrap items-center gap-x-1 gap-y-0.5 ${className}`}>
      <span className={`font-bold text-eco-300 ${s.letter}`}>G:</span>
      <span className={`font-semibold text-eco-200/80 ${s.word}`}>Green</span>
      <span className={`mx-1 text-white/20 ${s.pipe}`}>|</span>
      <span className={`font-bold text-amber2-300 ${s.letter}`}>E:</span>
      <span className={`font-semibold text-amber2-200/80 ${s.word}`}>Earth</span>
      <span className={`mx-1 text-white/20 ${s.pipe}`}>|</span>
      <span className={`font-bold text-ocean-300 ${s.letter}`}>O:</span>
      <span className={`font-semibold text-ocean-200/80 ${s.word}`}>Ocean</span>
    </div>
  );
}

interface LogoBadgeProps {
  size?: number;
  className?: string;
}

export function LogoBadge({ size = 56, className = '' }: LogoBadgeProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-eco-400/25 to-ocean-400/25 blur-lg" />
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-eco-400/15 to-ocean-400/15 blur-sm" />
      <div className="relative flex items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] p-2.5 backdrop-blur-sm">
        <Logo size={size} />
      </div>
    </div>
  );
}
