import React, { useMemo } from 'react';
import '../../styles/animations.css';

const PixelBunny: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ 
    position: 'relative', 
    width: '32px', 
    height: '32px',
    ...style 
  }}>
    <div style={{
      position: 'absolute',
      top: '2px',
      left: '8px',
      width: '6px',
      height: '12px',
      backgroundColor: '#fff',
      borderRadius: '3px',
    }} />
    <div style={{
      position: 'absolute',
      top: '2px',
      right: '8px',
      width: '6px',
      height: '12px',
      backgroundColor: '#fff',
      borderRadius: '3px',
    }} />
    <div style={{
      position: 'absolute',
      top: '12px',
      left: '6px',
      width: '20px',
      height: '16px',
      backgroundColor: '#fff',
      borderRadius: '8px',
    }}>
      <div style={{
        position: 'absolute',
        top: '4px',
        left: '4px',
        width: '3px',
        height: '3px',
        backgroundColor: '#000',
        borderRadius: '50%',
      }} />
      <div style={{
        position: 'absolute',
        top: '4px',
        right: '4px',
        width: '3px',
        height: '3px',
        backgroundColor: '#000',
        borderRadius: '50%',
      }} />
      <div style={{
        position: 'absolute',
        top: '9px',
        left: '50%',
        marginLeft: '-2px',
        width: '4px',
        height: '3px',
        backgroundColor: 'var(--fg-soft-pink)',
        borderRadius: '2px',
      }} />
    </div>
  </div>
);

const PixelOwl: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ 
    position: 'relative', 
    width: '32px', 
    height: '32px',
    ...style 
  }}>
    <div style={{
      position: 'absolute',
      top: '0px',
      left: '4px',
      width: '8px',
      height: '8px',
      backgroundColor: '#8b5e3c',
      clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
    }} />
    <div style={{
      position: 'absolute',
      top: '0px',
      right: '4px',
      width: '8px',
      height: '8px',
      backgroundColor: '#8b5e3c',
      clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
    }} />
    <div style={{
      position: 'absolute',
      top: '6px',
      left: '4px',
      width: '24px',
      height: '22px',
      backgroundColor: '#8b5e3c',
      borderRadius: '10px 10px 6px 6px',
    }}>
      <div style={{
        position: 'absolute',
        top: '4px',
        left: '3px',
        width: '8px',
        height: '8px',
        backgroundColor: '#feca57',
        borderRadius: '50%',
      }}>
        <div style={{
          position: 'absolute',
          top: '2px',
          left: '2px',
          width: '4px',
          height: '4px',
          backgroundColor: '#000',
          borderRadius: '50%',
          animation: 'blink 4s ease-in-out infinite',
        }} />
      </div>
      <div style={{
        position: 'absolute',
        top: '4px',
        right: '3px',
        width: '8px',
        height: '8px',
        backgroundColor: '#feca57',
        borderRadius: '50%',
      }}>
        <div style={{
          position: 'absolute',
          top: '2px',
          left: '2px',
          width: '4px',
          height: '4px',
          backgroundColor: '#000',
          borderRadius: '50%',
          animation: 'blink 4s ease-in-out infinite',
          animationDelay: '0.1s',
        }} />
      </div>
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '50%',
        marginLeft: '-3px',
        width: '6px',
        height: '5px',
        backgroundColor: '#ff9f43',
        clipPath: 'polygon(50% 100%, 0% 0%, 100% 0%)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '2px',
        left: '6px',
        width: '12px',
        height: '6px',
        backgroundColor: '#d4a574',
        borderRadius: '4px 4px 0 0',
      }} />
    </div>
  </div>
);

const PixelMushroom: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div style={{ 
    position: 'relative', 
    width: '32px', 
    height: '32px',
    ...style 
  }}>
    <div style={{
      position: 'absolute',
      bottom: '0px',
      left: '12px',
      width: '8px',
      height: '10px',
      backgroundColor: '#fff',
      borderRadius: '2px',
    }} />
    <div style={{
      position: 'absolute',
      bottom: '8px',
      left: '4px',
      width: '24px',
      height: '14px',
      backgroundColor: 'var(--fg-soft-pink)',
      borderRadius: '12px 12px 4px 4px',
    }}>
      <div style={{
        position: 'absolute',
        top: '3px',
        left: '4px',
        width: '4px',
        height: '4px',
        backgroundColor: '#fff',
        borderRadius: '50%',
      }} />
      <div style={{
        position: 'absolute',
        top: '5px',
        right: '6px',
        width: '3px',
        height: '3px',
        backgroundColor: '#fff',
        borderRadius: '50%',
      }} />
      <div style={{
        position: 'absolute',
        top: '2px',
        left: '50%',
        marginLeft: '-2px',
        width: '4px',
        height: '4px',
        backgroundColor: '#fff',
        borderRadius: '50%',
      }} />
    </div>
  </div>
);

const AmbientAnimals: React.FC = () => {
  const animals = useMemo(() => [
    { id: 1, type: 'bunny', left: '8%', bottom: '8%', animationDelay: '0s', hideOnMobile: false },
    { id: 2, type: 'owl', left: '85%', bottom: '25%', animationDelay: '0.5s', hideOnMobile: true },
    { id: 3, type: 'mushroom', left: '75%', bottom: '5%', animationDelay: '1s', hideOnMobile: true },
  ], []);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 20,
        pointerEvents: 'none',
      }}
    >
      {animals.map((animal) => {
        const AnimalComponent = 
          animal.type === 'bunny' ? PixelBunny : 
          animal.type === 'owl' ? PixelOwl : 
          PixelMushroom;
        
        return (
          <div
            key={animal.id}
            className={animal.hideOnMobile ? 'hide-on-mobile' : undefined}
            style={{
              position: 'absolute',
              left: animal.left,
              bottom: animal.bottom,
              animation: 'bob 3s ease-in-out infinite',
              animationDelay: animal.animationDelay,
            }}
          >
            <AnimalComponent />
          </div>
        );
      })}
    </div>
  );
};

export default AmbientAnimals;
