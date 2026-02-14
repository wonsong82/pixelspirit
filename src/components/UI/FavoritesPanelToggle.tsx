import React from 'react';

interface FavoritesPanelToggleProps {
  onClick: () => void;
  count: number;
}

const FavoritesPanelToggle: React.FC<FavoritesPanelToggleProps> = ({ onClick, count }) => {
  return (
    <button
      onClick={onClick}
      aria-label={`Open favorites panel (${count} saved)`}
      style={{
        position: 'fixed',
        top: '60px',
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
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'relative',
          width: '14px',
          height: '12px',
        }}>
          <div style={{
            position: 'absolute',
            top: '0',
            left: '0',
            width: '7px',
            height: '7px',
            backgroundColor: 'var(--fg-soft-pink)',
            borderRadius: '50% 50% 0 0',
            transform: 'rotate(-45deg)',
            transformOrigin: 'bottom right',
          }} />
          <div style={{
            position: 'absolute',
            top: '0',
            right: '0',
            width: '7px',
            height: '7px',
            backgroundColor: 'var(--fg-soft-pink)',
            borderRadius: '50% 50% 0 0',
            transform: 'rotate(45deg)',
            transformOrigin: 'bottom left',
          }} />
        </div>
        {count > 0 && (
          <div style={{
            position: 'absolute',
            top: '-6px',
            right: '-8px',
            minWidth: '14px',
            height: '14px',
            backgroundColor: 'var(--fg-warm-orange)',
            borderRadius: '7px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 3px',
          }}>
            <span style={{
              color: '#fff',
              fontSize: '8px',
              fontFamily: "'Press Start 2P', monospace",
              lineHeight: 1,
            }}>
              {count > 99 ? '99' : count}
            </span>
          </div>
        )}
      </div>
    </button>
  );
};

export default FavoritesPanelToggle;
