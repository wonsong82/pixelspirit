import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { Quote } from '../../types';
import QuoteText from '../UI/QuoteText';
import FavoriteButton from '../UI/FavoriteButton';

interface DialogBubbleProps {
  quote: Quote | null;
  isVisible: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

const DialogBubble: React.FC<DialogBubbleProps> = ({ quote, isVisible, isFavorite = false, onToggleFavorite }) => {
  const prefersReducedMotion = useReducedMotion();
  
  return (
    <AnimatePresence>
      {isVisible && quote && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={`Quote: ${quote.text}${quote.author ? ` by ${quote.author}` : ''}`}
          initial={prefersReducedMotion ? { opacity: 0, x: '-50%' } : { opacity: 0, scale: 0.8, x: '-50%', y: 10 }}
          animate={prefersReducedMotion ? { opacity: 1, x: '-50%' } : { opacity: 1, scale: 1, x: '-50%', y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0, x: '-50%' } : { opacity: 0, scale: 0.9, x: '-50%', transition: { duration: 0.2 } }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.4, ease: "backOut" }}
          style={{
            position: 'absolute',
            bottom: '100%',
            left: '50%',
            marginBottom: '160px',
            width: 'max-content',
            maxWidth: 'var(--bubble-max-width, 320px)',
            backgroundColor: 'var(--bubble-bg)',
            border: '3px solid var(--bubble-border)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            zIndex: 40,
            boxShadow: '4px 4px 0px rgba(0,0,0,0.2)',
          }}
        >
          <QuoteText text={quote.text} author={quote.author} />
          
          {onToggleFavorite && (
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
              <FavoriteButton isFavorite={isFavorite} onToggle={onToggleFavorite} />
            </div>
          )}

          <div
            style={{
              position: 'absolute',
              bottom: '-12px',
              left: '50%',
              marginLeft: '-10px',
              width: '0',
              height: '0',
              borderLeft: '10px solid transparent',
              borderRight: '10px solid transparent',
              borderTop: '10px solid var(--bubble-border)',
              zIndex: 41,
            }}
          />
           <div
            style={{
              position: 'absolute',
              bottom: '-8px',
              left: '50%',
              marginLeft: '-7px',
              width: '0',
              height: '0',
              borderLeft: '7px solid transparent',
              borderRight: '7px solid transparent',
              borderTop: '7px solid var(--bubble-bg)',
              zIndex: 42,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DialogBubble;
