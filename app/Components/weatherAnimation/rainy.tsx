"use client"
// Components/background/Graphics/Rain.tsx
export const Rain = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <svg width="100%" height="100%">
      {[...Array(50)].map((_, i) => (
        <line
          key={i}
          x1={`${Math.random() * 100}%`}
          y1="-10%"
          x2={`${(Math.random() * 100) + 2}%`} // Slightly tilted
          y2="0%"
          stroke="white"
          strokeWidth="1"
          strokeOpacity="0.4"
          className="animate-rain-drop"
          style={{
            animation: `rain-fall ${0.5 + Math.random()}s linear infinite`,
            animationDelay: `${Math.random() * 2}s`
          }}
        />
      ))}
    </svg>
    <style jsx>{`
      @keyframes rain-fall {
        to { transform: translateY(110vh); }
      }
    `}</style>
  </div>
);