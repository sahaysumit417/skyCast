'use client';
import React from 'react';
import { Sun } from '../weatherAnimation/sunny';
import { Rain } from '../weatherAnimation/rainy';
import { Clouds } from '../weatherAnimation/cloud';
import { Stars } from '../weatherAnimation/star';
import { Moon } from '../weatherAnimation/moon';

interface BackgroundProps {
  temp: number | null;
  condition: string;
  isDay: boolean; 
  children: React.ReactNode;

}
const Background = ({ temp, condition, isDay, children }: BackgroundProps) => {
  
  const getBackgroundStyle = () => {
    if (temp === null) return "linear-gradient(to bottom right, #0f172a, #1e293b)";

    // RAAT KA LOGIC (Night Gradients)
    if (!isDay) {
      if (condition === 'Rain' || condition === 'Drizzle') return "linear-gradient(to bottom, #020617, #1e1b4b, #000000)";
      return "linear-gradient(to bottom, #020617, #0f172a, #1e1b4b)";
    }
    
    // DIN KA LOGIC (Day Gradients)
    switch (condition) {
      case 'Rain':
      case 'Drizzle':
        return "linear-gradient(to bottom right, #1e293b, #1e3a8a, #020617)";
      case 'Thunderstorm':
        return "linear-gradient(to bottom right, #020617, #312e81, #020617)";
      case 'Clear':
        return temp > 30 
          ? "linear-gradient(to bottom right, #ea580c, #ef4444, #eab308)" 
          : "linear-gradient(to bottom right, #38bdf8, #818cf8)";
      default:
        return temp <= 15 
          ? "linear-gradient(to bottom right, #2563eb, #06b6d4, #60a5fa)" 
          : "linear-gradient(to bottom right, #38bdf8, #5eead4, #10b981)";
    }
  };

  return (
    <div 
      style={{ 
        backgroundImage: getBackgroundStyle(),
        transition: 'background 2s ease-in-out' // Smooth change for day/night
      }} 
      className={`min-h-screen w-full relative overflow-hidden ${condition === 'Thunderstorm' ? 'animate-thunder-flash' : ''}`}
    >
      
      {/* --- RAAT KE GRAPHICS --- */}
      {!isDay && (
        <>
          <Stars /> {/* Taare hamesha raat ko */}
          {condition === 'Clear' && <Moon />} {/* Chand sirf clear raat mein */}
        </>
      )}
      
      {/* --- DIN KE GRAPHICS --- */}
      {isDay && (condition === 'Clear' || (temp && temp > 32)) && <Sun />}

      {/* --- MAUSAM KE GRAPHICS (Din aur Raat dono ke liye) --- */}
      {(condition === 'Clouds' || condition === 'Rain' || condition === 'Thunderstorm') && <Clouds />}
      {(condition === 'Rain' || condition === 'Drizzle' || condition === 'Thunderstorm') && <Rain />}

      {/* --- CONTENT LAYER --- */}
      <div className="relative z-10 w-full">
        {children}
      </div>

      <style jsx global>{`
        @keyframes thunder-bg {
          0%, 90%, 100% { opacity: 1; }
          92%, 95% { opacity: 0.8; filter: brightness(2.5); }
        }
        .animate-thunder-flash {
          animation: thunder-bg 6s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default Background;