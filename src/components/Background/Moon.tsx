import React from 'react';
import '../../styles/animations.css';

const Moon: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: '10%',
        right: '15%',
        width: '60px',
        height: '60px',
        zIndex: 1,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          backgroundColor: 'transparent',
          boxShadow: '-15px 8px 0 0 var(--moon-glow, #fffacd)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '-8px',
          left: '-23px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          animation: 'moonGlow 5s ease-in-out infinite',
        }}
      />
    </div>
  );
};

export default Moon;
