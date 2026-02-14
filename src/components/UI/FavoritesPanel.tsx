import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Quote } from '../../types';

interface FavoritesPanelProps {
  isOpen: boolean;
  favorites: Quote[];
  onRemove: (quoteId: string) => void;
  onClose: () => void;
}

const FavoritesPanel: React.FC<FavoritesPanelProps> = ({ isOpen, favorites, onRemove, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.4)',
              zIndex: 49,
            }}
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: '100%',
              maxWidth: '350px',
              height: '100%',
              backgroundColor: 'var(--bg-deep-purple)',
              borderLeft: '3px solid var(--bubble-border)',
              zIndex: 50,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px',
              borderBottom: '2px solid var(--bubble-border)',
            }}>
              <h2 style={{
                color: 'var(--fg-golden-yellow)',
                fontFamily: "'Press Start 2P', monospace",
                fontSize: '12px',
                margin: 0,
              }}>
                Favorites
              </h2>
              <button
                onClick={onClose}
                aria-label="Close favorites panel"
                style={{
                  width: '28px',
                  height: '28px',
                  background: 'transparent',
                  border: '2px solid var(--bubble-border)',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--fg-warm-orange)',
                  fontSize: '14px',
                  fontFamily: 'monospace',
                  padding: 0,
                }}
              >
                X
              </button>
            </div>

            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '12px',
            }}>
              {favorites.length === 0 ? (
                <p style={{
                  color: 'var(--text-secondary)',
                  fontFamily: "'Press Start 2P', monospace",
                  fontSize: '10px',
                  textAlign: 'center',
                  marginTop: '32px',
                  lineHeight: 1.8,
                }}>
                  No favorites yet. Click the heart on a quote to save it!
                </p>
              ) : (
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {favorites.map(fav => (
                    <li
                      key={fav.id}
                      style={{
                        backgroundColor: 'var(--bg-midnight-blue)',
                        border: '2px solid var(--bubble-border)',
                        borderRadius: 'var(--radius-md)',
                        padding: '12px',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                      }}
                    >
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{
                          color: 'var(--moon-glow)',
                          fontFamily: "'Press Start 2P', monospace",
                          fontSize: '9px',
                          lineHeight: 1.8,
                          margin: 0,
                          wordBreak: 'break-word',
                        }}>
                          {fav.text}
                        </p>
                        {fav.author && (
                          <span style={{
                            color: 'var(--text-secondary)',
                            fontSize: '8px',
                            fontStyle: 'italic',
                            fontFamily: 'monospace',
                          }}>
                            — {fav.author}
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => onRemove(fav.id)}
                        aria-label={`Remove "${fav.text}" from favorites`}
                        style={{
                          width: '20px',
                          height: '20px',
                          flexShrink: 0,
                          background: 'transparent',
                          border: '1px solid var(--fg-soft-pink)',
                          borderRadius: 'var(--radius-sm)',
                          cursor: 'pointer',
                          color: 'var(--fg-soft-pink)',
                          fontSize: '10px',
                          fontFamily: 'monospace',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: 0,
                        }}
                      >
                        x
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FavoritesPanel;
