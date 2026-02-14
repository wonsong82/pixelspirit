import React from 'react';

const Mountains: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: '10%',
        left: 0,
        width: '100%',
        height: '40%',
        zIndex: 2,
        pointerEvents: 'none',
      }}
    >
      {/* Back Mountain Layer */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '10%',
          width: '60%',
          height: '80%',
          backgroundColor: 'var(--bg-deep-purple, #1a1025)',
          clipPath: 'polygon(0% 100%, 20% 40%, 45% 85%, 60% 30%, 80% 60%, 100% 100%)',
        }}
      />
      
      {/* Front Mountain Layer */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          right: '-10%',
          width: '80%',
          height: '60%',
          backgroundColor: 'var(--bg-midnight-blue, #0d1b2a)',
          clipPath: 'polygon(0% 100%, 15% 50%, 35% 80%, 55% 20%, 75% 60%, 100% 100%)',
        }}
      />
    </div>
  );
};

export default Mountains;
