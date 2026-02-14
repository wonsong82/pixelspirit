import React, { useMemo } from 'react';

type FlowerType = 'flower-small' | 'flower-medium' | 'mushroom';

interface FlowerItem {
  id: number;
  type: FlowerType;
  left: number;
  bottom: number;
  color: string;
  scale: number;
  zIndex: number;
}

const FLOWER_COLORS = [
  '#ff9f43',
  '#ff6b9d',
  '#7bed9f',
  '#feca57',
  '#a29bfe',
];

const Flowers: React.FC = () => {
  const items = useMemo(() => {
    const generated: FlowerItem[] = [];
    const count = 12;

    for (let i = 0; i < count; i++) {
      const typeRand = Math.random();
      let type: FlowerType = 'flower-small';
      if (typeRand > 0.6) type = 'flower-medium';
      if (typeRand > 0.85) type = 'mushroom';

      generated.push({
        id: i,
        type,
        left: Math.random() * 95, 
        bottom: 5 + Math.random() * 10,
        color: FLOWER_COLORS[Math.floor(Math.random() * FLOWER_COLORS.length)],
        scale: 0.8 + Math.random() * 0.4,
        zIndex: 20 + Math.floor(Math.random() * 10)
      });
    }

    return generated.sort((a, b) => b.bottom - a.bottom);
  }, []);

  const renderFlowerSmall = (color: string) => (
    <div style={{ width: '12px', height: '12px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '4px', left: '4px', width: '4px', height: '4px', backgroundColor: '#fff' }} />
      <div style={{ position: 'absolute', top: '0', left: '4px', width: '4px', height: '4px', backgroundColor: color }} />
      <div style={{ position: 'absolute', bottom: '0', left: '4px', width: '4px', height: '4px', backgroundColor: color }} />
      <div style={{ position: 'absolute', top: '4px', left: '0', width: '4px', height: '4px', backgroundColor: color }} />
      <div style={{ position: 'absolute', top: '4px', right: '0', width: '4px', height: '4px', backgroundColor: color }} />
      <div style={{ position: 'absolute', top: '12px', left: '4px', width: '2px', height: '6px', backgroundColor: '#2d5a27' }} />
    </div>
  );

  const renderFlowerMedium = (color: string) => (
    <div style={{ width: '16px', height: '16px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: '4px', left: '4px', width: '8px', height: '8px', backgroundColor: '#fff' }} />
      
      <div style={{ position: 'absolute', top: '0', left: '4px', width: '8px', height: '4px', backgroundColor: color }} />
      <div style={{ position: 'absolute', bottom: '0', left: '4px', width: '8px', height: '4px', backgroundColor: color }} />
      <div style={{ position: 'absolute', top: '4px', left: '0', width: '4px', height: '8px', backgroundColor: color }} />
      <div style={{ position: 'absolute', top: '4px', right: '0', width: '4px', height: '8px', backgroundColor: color }} />
      
      <div style={{ position: 'absolute', top: '0', left: '0', width: '4px', height: '4px', backgroundColor: color, opacity: 0.5 }} />
      <div style={{ position: 'absolute', top: '0', right: '0', width: '4px', height: '4px', backgroundColor: color, opacity: 0.5 }} />
      <div style={{ position: 'absolute', bottom: '0', left: '0', width: '4px', height: '4px', backgroundColor: color, opacity: 0.5 }} />
      <div style={{ position: 'absolute', bottom: '0', right: '0', width: '4px', height: '4px', backgroundColor: color, opacity: 0.5 }} />

      <div style={{ position: 'absolute', top: '16px', left: '6px', width: '4px', height: '8px', backgroundColor: '#2d5a27' }} />
    </div>
  );

  const renderMushroom = () => (
    <div style={{ width: '16px', height: '16px', position: 'relative' }}>
      <div style={{ position: 'absolute', bottom: '0', left: '6px', width: '4px', height: '6px', backgroundColor: '#f0f0f0' }} />
      
      <div style={{ position: 'absolute', top: '2px', left: '2px', width: '12px', height: '8px', backgroundColor: '#e74c3c' }} />
      <div style={{ position: 'absolute', top: '0', left: '4px', width: '8px', height: '2px', backgroundColor: '#e74c3c' }} />
      
      <div style={{ position: 'absolute', top: '4px', left: '4px', width: '2px', height: '2px', backgroundColor: '#fff', opacity: 0.8 }} />
      <div style={{ position: 'absolute', top: '3px', right: '4px', width: '2px', height: '2px', backgroundColor: '#fff', opacity: 0.8 }} />
    </div>
  );

  return (
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 20,
      overflow: 'hidden'
    }}>
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            position: 'absolute',
            left: `${item.left}%`,
            bottom: `${item.bottom}%`,
            zIndex: item.zIndex,
            transform: `scale(${item.scale})`,
            transformOrigin: 'bottom center'
          }}
        >
          {item.type === 'flower-small' && renderFlowerSmall(item.color)}
          {item.type === 'flower-medium' && renderFlowerMedium(item.color)}
          {item.type === 'mushroom' && renderMushroom()}
        </div>
      ))}
    </div>
  );
};

export default Flowers;
