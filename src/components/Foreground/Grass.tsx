import React, { useMemo } from 'react';

interface GrassBlade {
  id: number;
  left: number;
  height: number;
  width: number;
  colorBase: string;
  hasTip: boolean;
  zIndex: number;
}

const Grass: React.FC = () => {
  const grassBlades = useMemo(() => {
    const blades: GrassBlade[] = [];
    const count = 60;
    
    for (let i = 0; i < count; i++) {
      const isTuft = Math.random() > 0.7;
      const width = 4 + Math.random() * 4;
      
      blades.push({
        id: i,
        left: Math.random() * 100,
        height: 15 + Math.random() * 25,
        width: isTuft ? width * 2 : width,
        colorBase: Math.random() > 0.5 ? '#2d5a27' : '#0a1f0a',
        hasTip: Math.random() > 0.6,
        zIndex: Math.floor(Math.random() * 10)
      });
    }
    
    return blades.sort((a, b) => a.zIndex - b.zIndex);
  }, []);

  return (
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      height: '100px',
      pointerEvents: 'none',
      zIndex: 10,
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '10px',
        backgroundColor: '#0a1f0a',
        zIndex: 5
      }} />

      {grassBlades.map((blade) => (
        <div
          key={blade.id}
          style={{
            position: 'absolute',
            left: `${blade.left}%`,
            bottom: '10px',
            width: `${blade.width}px`,
            height: `${blade.height}px`,
            backgroundColor: blade.colorBase,
            zIndex: blade.zIndex + 5,
            boxShadow: '2px 0 0 rgba(0,0,0,0.2)',
          }}
        >
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '4px',
            backgroundColor: blade.hasTip ? '#7bed9f' : blade.colorBase,
            opacity: blade.hasTip ? 0.8 : 1,
          }} />
          
          {blade.height > 25 && (
            <div style={{
              position: 'absolute',
              top: '4px',
              left: '2px',
              width: `${blade.width - 4}px`,
              height: '4px',
              backgroundColor: 'rgba(0,0,0,0.1)',
            }} />
          )}
        </div>
      ))}
    </div>
  );
};

export default Grass;
