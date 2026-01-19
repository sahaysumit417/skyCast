'use client';
import { useState, useEffect } from 'react';

export const Stars = () => {
  const [mounted, setMounted] = useState(false);

  // Jab component mount ho jaye (browser par aa jaye), tabhi dikhao
  useEffect(() => {
    setMounted(true);
  }, []);

  // Jab tak mount nahi hota, kuch mat dikhao (Server side blank rahega)
  if (!mounted) return null;

  return (
    <div className="absolute inset-0 z-0">
      {[...Array(60)].map((_, i) => (
        <div 
          key={i}
          className="absolute bg-white rounded-full animate-pulse"
          style={{
            width: Math.random() * 2 + 1 + 'px',
            height: Math.random() * 2 + 1 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            opacity: Math.random() * 0.7,
          }}
        />
      ))}
    </div>
  );
};