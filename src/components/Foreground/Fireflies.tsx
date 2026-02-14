import React, { useMemo } from 'react';
import '../../styles/animations.css';

const FIREFLY_ANIMATIONS = ['fireflyFloat1', 'fireflyFloat2', 'fireflyFloat3'];

const Fireflies: React.FC = () => {
  const fireflies = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 80 + 10}%`,
      bottom: `${Math.random() * 40 + 20}%`,
      animation: FIREFLY_ANIMATIONS[i % 3],
      duration: `${Math.random() * 4 + 8}s`,
      delay: `${Math.random() * 5}s`,
    }));
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 15,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {fireflies.map((firefly) => (
        <div
          key={firefly.id}
          style={{
            position: 'absolute',
            left: firefly.left,
            bottom: firefly.bottom,
            width: '4px',
            height: '4px',
            backgroundColor: 'var(--fg-golden-yellow, #feca57)',
            borderRadius: '50%',
            boxShadow: '0 0 6px 2px var(--fg-golden-yellow, #feca57)',
            animation: `${firefly.animation} ${firefly.duration} linear infinite`,
            animationDelay: firefly.delay,
          }}
        />
      ))}
    </div>
  );
};

export default Fireflies;
