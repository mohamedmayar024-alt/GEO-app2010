interface RecyclingTriangleProps {
  code: number;
  color: string;
  className?: string;
}

export function RecyclingTriangle({ code, color, className = 'h-14 w-14' }: RecyclingTriangleProps) {
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} role="img" aria-label={String(code)}>
      <path d="M32 6 L58 52 L6 52 Z" fill="none" stroke={color} strokeWidth="3" strokeLinejoin="round" />
      <path d="M47.5 33.4 L39.5 27.5 L46.5 23.5 Z" fill={color} />
      <path d="M27 52 L36 48 L36 56 Z" fill={color} />
      <path d="M21.5 24.6 L20.5 34.5 L13.5 30.5 Z" fill={color} />
      <text x="32" y="45" textAnchor="middle" fontSize="16" fontWeight="800" fill={color}>{code}</text>
    </svg>
  );
}
