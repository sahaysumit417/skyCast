import React from 'react';

export const Moon = () => {
  return (
    <div className="absolute top-16 right-20 w-32 h-32 pointer-events-none z-0">
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
        {/* Masking logic to create a crescent shape */}
        <defs>
          <mask id="moon-mask">
            <circle cx="50" cy="50" r="35" fill="white" />
            <circle cx="65" cy="50" r="35" fill="black" />
          </mask>
        </defs>
        
        {/* Main Moon Body */}
        <circle 
          cx="50" 
          cy="50" 
          r="35" 
          fill="url(#moon-gradient)" 
          mask="url(#moon-mask)"
          className="animate-pulse"
          style={{ animationDuration: '4s' }}
        />

        <linearGradient id="moon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
      </svg>
      
      {/* Background Glow Effect */}
      <div className="absolute inset-0 bg-blue-400/20 blur-[60px] rounded-full -z-10" />
    </div>
  );
};