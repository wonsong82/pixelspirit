import React from 'react';

interface MuteButtonProps {
  isMuted: boolean;
  onToggle: () => void;
}

const MuteButton: React.FC<MuteButtonProps> = ({ isMuted, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
      style={{
        position: 'fixed',
        top: '16px',
        right: '16px',
        zIndex: 50,
        width: '36px',
        height: '36px',
        background: 'rgba(26, 16, 37, 0.7)',
        border: '2px solid var(--bubble-border)',
        borderRadius: 'var(--radius-md)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        imageRendering: 'pixelated',
      }}
    >
      <div style={{ position: 'relative', width: '20px', height: '16px' }}>
        <div style={{
          position: 'absolute',
          left: '0',
          top: '4px',
          width: '6px',
          height: '8px',
          backgroundColor: 'var(--fg-warm-orange)',
        }} />
        <div style={{
          position: 'absolute',
          left: '6px',
          top: '2px',
          width: '6px',
          height: '12px',
          backgroundColor: 'var(--fg-warm-orange)',
          clipPath: 'polygon(0 25%, 0 75%, 100% 100%, 100% 0)',
        }} />

        {isMuted ? (
          <>
            <div style={{
              position: 'absolute',
              right: '0',
              top: '3px',
              width: '8px',
              height: '2px',
              backgroundColor: 'var(--fg-soft-pink)',
              transform: 'rotate(45deg)',
              transformOrigin: 'center',
            }} />
            <div style={{
              position: 'absolute',
              right: '0',
              top: '3px',
              width: '8px',
              height: '2px',
              backgroundColor: 'var(--fg-soft-pink)',
              transform: 'rotate(-45deg)',
              transformOrigin: 'center',
            }} />
          </>
        ) : (
          <>
            <div style={{
              position: 'absolute',
              right: '4px',
              top: '5px',
              width: '2px',
              height: '6px',
              backgroundColor: 'var(--fg-mint-green)',
              borderRadius: '1px',
            }} />
            <div style={{
              position: 'absolute',
              right: '0',
              top: '3px',
              width: '2px',
              height: '10px',
              backgroundColor: 'var(--fg-mint-green)',
              borderRadius: '1px',
              opacity: 0.6,
            }} />
          </>
        )}
      </div>
    </button>
  );
};

export default MuteButton;
