import React from 'react';

const Trees: React.FC = () => {
  const trees = [
    { id: 1, left: '5%', height: 120, scale: 1.0, color: 'var(--bg-dark-forest, #0a1f0a)' },
    { id: 2, left: '15%', height: 160, scale: 1.2, color: 'var(--bg-deep-purple, #1a1025)' },
    { id: 3, left: '35%', height: 100, scale: 0.8, color: 'var(--bg-dark-forest, #0a1f0a)' },
    { id: 4, left: '60%', height: 180, scale: 1.3, color: 'var(--bg-dark-forest, #0a1f0a)' },
    { id: 5, left: '75%', height: 140, scale: 1.1, color: 'var(--bg-deep-purple, #1a1025)' },
    { id: 6, left: '85%', height: 110, scale: 0.9, color: 'var(--bg-dark-forest, #0a1f0a)' },
    { id: 7, left: '92%', height: 150, scale: 1.15, color: 'var(--bg-deep-purple, #1a1025)' },
  ];

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '30%',
        zIndex: 3,
        pointerEvents: 'none',
      }}
    >
      {trees.map((tree) => (
        <div
          key={tree.id}
          style={{
            position: 'absolute',
            left: tree.left,
            bottom: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: `${20 * tree.scale}px solid transparent`,
              borderRight: `${20 * tree.scale}px solid transparent`,
              borderBottom: `${40 * tree.scale}px solid ${tree.color}`,
              marginBottom: `-${15 * tree.scale}px`,
              zIndex: 3,
            }}
          />
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: `${25 * tree.scale}px solid transparent`,
              borderRight: `${25 * tree.scale}px solid transparent`,
              borderBottom: `${50 * tree.scale}px solid ${tree.color}`,
              marginBottom: `-${15 * tree.scale}px`,
              zIndex: 2,
            }}
          />
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: `${30 * tree.scale}px solid transparent`,
              borderRight: `${30 * tree.scale}px solid transparent`,
              borderBottom: `${60 * tree.scale}px solid ${tree.color}`,
              zIndex: 1,
            }}
          />
          <div
            style={{
              width: `${10 * tree.scale}px`,
              height: `${20 * tree.scale}px`,
              backgroundColor: tree.color,
              marginTop: 0,
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default Trees;
