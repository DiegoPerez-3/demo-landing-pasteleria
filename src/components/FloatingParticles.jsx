import React, { useEffect, useState } from 'react';

export default function FloatingParticles({ count = 20 }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const types = ['circle', 'sparkle', 'star'];
    const colors = [
      'hsl(36, 45%, 65%)',  // Gold
      'hsl(350, 60%, 90%)', // Pastel Pink
      'hsl(350, 45%, 82%)', // Soft Pink
      'rgba(255, 255, 255, 0.7)'
    ];

    const generated = Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 8 + 4; // 4px to 12px
      const left = Math.random() * 100; // 0% to 100%
      const delay = Math.random() * 8; // 0s to 8s delay
      const duration = Math.random() * 15 + 15; // 15s to 30s duration
      const type = types[Math.floor(Math.random() * types.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      return {
        id: i,
        style: {
          position: 'absolute',
          left: `${left}%`,
          bottom: `-20px`,
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: type === 'circle' ? color : 'transparent',
          borderRadius: type === 'circle' ? '50%' : '0%',
          opacity: 0,
          animation: `float-particle ${duration}s linear infinite`,
          animationDelay: `${delay}s`,
          pointerEvents: 'none',
        },
        type,
        color,
        size
      };
    });

    setParticles(generated);
  }, [count]);

  return (
    <div className="particle-container">
      {particles.map((p) => {
        if (p.type === 'circle') {
          return <div key={p.id} style={p.style} />;
        } else if (p.type === 'sparkle') {
          return (
            <svg
              key={p.id}
              style={{ ...p.style, width: p.size, height: p.size }}
              viewBox="0 0 24 24"
              fill={p.color}
            >
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
            </svg>
          );
        } else {
          // Star shape
          return (
            <svg
              key={p.id}
              style={{ ...p.style, width: p.size, height: p.size }}
              viewBox="0 0 24 24"
              fill={p.color}
            >
              <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.62L12 2L9.19 8.62L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
            </svg>
          );
        }
      })}
      <style>{`
        @keyframes float-particle {
          0% {
            transform: translateY(0) rotate(0deg) scale(0.5);
            opacity: 0;
          }
          10% {
            opacity: 0.5;
          }
          90% {
            opacity: 0.5;
          }
          100% {
            transform: translateY(-110vh) rotate(360deg) scale(1);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
