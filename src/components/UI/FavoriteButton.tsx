import React from 'react';

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ isFavorite, onToggle }) => {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      style={{
        width: '24px',
        height: '24px',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 0,
        imageRendering: 'pixelated',
        transition: 'transform var(--transition-fast)',
      }}
    >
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
          backgroundColor: isFavorite ? 'var(--fg-soft-pink)' : 'transparent',
          border: `2px solid var(--fg-soft-pink)`,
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
          backgroundColor: isFavorite ? 'var(--fg-soft-pink)' : 'transparent',
          border: `2px solid var(--fg-soft-pink)`,
          borderRadius: '50% 50% 0 0',
          transform: 'rotate(45deg)',
          transformOrigin: 'bottom left',
        }} />
      </div>
    </button>
  );
};

export default FavoriteButton;
