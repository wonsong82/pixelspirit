import React, { useState, useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';
import '../../styles/animations.css';

interface QuoteTextProps {
  text: string;
  author?: string;
}

const QuoteText: React.FC<QuoteTextProps> = ({ text, author }) => {
  const prefersReducedMotion = useReducedMotion();
  const [displayedText, setDisplayedText] = useState('');
  const [showAuthor, setShowAuthor] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedText(text);
      setShowAuthor(true);
      return;
    }

    setDisplayedText('');
    setShowAuthor(false);
    
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
        if (author) {
          setTimeout(() => setShowAuthor(true), 200);
        }
      }
    }, 50);

    return () => clearInterval(interval);
  }, [text, author, prefersReducedMotion]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <p style={{
        color: 'var(--text-primary)',
        fontSize: 'var(--quote-font-size, 16px)',
        lineHeight: '1.5',
        fontFamily: "'Press Start 2P', monospace",
        margin: 0,
        minHeight: '1.5em',
      }}>
        {displayedText}
        <span style={{ 
          opacity: displayedText.length < text.length ? 1 : 0,
          animation: 'cursorBlink 0.5s step-end infinite',
        }}>▌</span>
      </p>
      {author && showAuthor && (
        <span style={{
          color: 'var(--text-secondary)',
          fontSize: '12px',
          fontStyle: 'italic',
          alignSelf: 'flex-end',
          fontFamily: "monospace",
        }}>
          — {author}
        </span>
      )}
    </div>
  );
};

export default QuoteText;
