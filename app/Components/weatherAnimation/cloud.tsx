// app/Components/weatherAnimation/cloud.tsx
"use client"
import React from 'react';

// 1. 'export' keyword likhna zaroori hai
export const Clouds = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
       {/* Badal ka vector code yahan aayega */}
       <div className="absolute top-20 left-[10%] w-72 h-24 bg-white/20 blur-3xl rounded-full animate-pulse" />
       <div className="absolute top-60 right-[15%] w-96 h-32 bg-white/10 blur-[100px] rounded-full" />
    </div>
  );
};