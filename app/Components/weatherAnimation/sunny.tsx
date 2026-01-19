"use client";
// Components/background/Graphics/Sun.tsx
export const Sun = () => (
  <div className="absolute top-10 right-10 w-64 h-64 flex items-center justify-center opacity-70">
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {/* Sun Core */}
      <circle cx="50" cy="50" r="20" fill="#fbbf24" className="animate-pulse" />
      {/* Sun Rays - Vector Lines */}
      <g className="animate-[spin_10s_linear_infinite]" style={{ transformOrigin: 'center' }}>
        {[...Array(8)].map((_, i) => (
          <line
            key={i}
            x1="50" y1="10" x2="50" y2="25"
            stroke="#fbbf24" strokeWidth="4" strokeLinecap="round"
            transform={`rotate(${i * 45} 50 50)`}
          />
        ))}
      </g>
    </svg>
    {/* Glow effect behind SVG */}
    <div className="absolute inset-0 bg-yellow-400 blur-[80px] -z-10 rounded-full" />
  </div>
);