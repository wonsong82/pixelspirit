import React from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import type { CharacterProps } from '../../types';
import '../../styles/animations.css';

const MainCharacter: React.FC<CharacterProps> = ({ state, onClick }) => {
  const isSpeaking = state === 'speaking';
  const isIdle = state === 'idle';
  const prefersReducedMotion = useReducedMotion();
  
  const containerVariants: Variants = prefersReducedMotion
    ? {
        idle: {},
        clicked: { scale: 0.95, transition: { duration: 0.1 } },
        speaking: {},
      }
    : {
        idle: {
          y: [0, -4, 0],
          scaleY: 1,
          scaleX: 1,
          transition: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }
        },
        clicked: {
          y: [0, 4, -15, 0],
          scaleY: [1, 0.85, 1.1, 1],
          scaleX: [1, 1.1, 0.95, 1],
          transition: { 
            duration: 0.3,
            ease: "easeOut"
          }
        },
        speaking: {
          y: [0, -2, 0],
          rotate: [0, -1, 1, 0],
          transition: {
            duration: 0.2,
            repeat: Infinity,
          }
        }
      };

  // Box shadow pixel map (16x16 grid, 4px scale)
  const pixelShadows = `16px 0px 0 0 var(--fg-warm-orange), 48px 0px 0 0 var(--fg-warm-orange), 12px 4px 0 0 var(--fg-warm-orange), 16px 4px 0 0 #2d3436, 20px 4px 0 0 var(--fg-warm-orange), 44px 4px 0 0 var(--fg-warm-orange), 48px 4px 0 0 #2d3436, 52px 4px 0 0 var(--fg-warm-orange), 12px 8px 0 0 var(--fg-warm-orange), 16px 8px 0 0 #2d3436, 20px 8px 0 0 var(--fg-warm-orange), 44px 8px 0 0 var(--fg-warm-orange), 48px 8px 0 0 #2d3436, 52px 8px 0 0 var(--fg-warm-orange), 12px 12px 0 0 var(--fg-warm-orange), 16px 12px 0 0 var(--fg-warm-orange), 20px 12px 0 0 var(--fg-warm-orange), 24px 12px 0 0 var(--fg-warm-orange), 28px 12px 0 0 var(--fg-warm-orange), 32px 12px 0 0 var(--fg-warm-orange), 36px 12px 0 0 var(--fg-warm-orange), 40px 12px 0 0 var(--fg-warm-orange), 44px 12px 0 0 var(--fg-warm-orange), 48px 12px 0 0 var(--fg-warm-orange), 12px 16px 0 0 var(--fg-warm-orange), 16px 16px 0 0 var(--fg-warm-orange), 20px 16px 0 0 var(--fg-warm-orange), 24px 16px 0 0 var(--fg-warm-orange), 28px 16px 0 0 var(--fg-warm-orange), 32px 16px 0 0 var(--fg-warm-orange), 36px 16px 0 0 var(--fg-warm-orange), 40px 16px 0 0 var(--fg-warm-orange), 44px 16px 0 0 var(--fg-warm-orange), 48px 16px 0 0 var(--fg-warm-orange), 12px 20px 0 0 var(--fg-warm-orange), 16px 20px 0 0 var(--fg-warm-orange), 24px 20px 0 0 var(--fg-warm-orange), 28px 20px 0 0 var(--fg-warm-orange), 32px 20px 0 0 var(--fg-warm-orange), 36px 20px 0 0 var(--fg-warm-orange), 44px 20px 0 0 var(--fg-warm-orange), 48px 20px 0 0 var(--fg-warm-orange), 12px 24px 0 0 var(--fg-warm-orange), 16px 24px 0 0 #fff, 20px 24px 0 0 var(--fg-warm-orange), 24px 24px 0 0 var(--fg-warm-orange), 28px 24px 0 0 var(--fg-warm-orange), 32px 24px 0 0 var(--fg-warm-orange), 36px 24px 0 0 var(--fg-warm-orange), 40px 24px 0 0 var(--fg-warm-orange), 44px 24px 0 0 #fff, 48px 24px 0 0 var(--fg-warm-orange), 12px 28px 0 0 var(--fg-warm-orange), 16px 28px 0 0 #fff, 20px 28px 0 0 #fff, 24px 28px 0 0 var(--fg-warm-orange), 28px 28px 0 0 #000, 32px 28px 0 0 #000, 36px 28px 0 0 var(--fg-warm-orange), 40px 28px 0 0 #fff, 44px 28px 0 0 #fff, 48px 28px 0 0 var(--fg-warm-orange), 16px 32px 0 0 var(--fg-warm-orange), 20px 32px 0 0 var(--fg-warm-orange), 24px 32px 0 0 #fff, 28px 32px 0 0 #fff, 32px 32px 0 0 #fff, 36px 32px 0 0 #fff, 40px 32px 0 0 var(--fg-warm-orange), 44px 32px 0 0 var(--fg-warm-orange), 16px 36px 0 0 var(--fg-warm-orange), 20px 36px 0 0 var(--fg-warm-orange), 24px 36px 0 0 #fff, 28px 36px 0 0 #fff, 32px 36px 0 0 #fff, 36px 36px 0 0 #fff, 40px 36px 0 0 var(--fg-warm-orange), 44px 36px 0 0 var(--fg-warm-orange), 16px 40px 0 0 var(--fg-warm-orange), 20px 40px 0 0 var(--fg-warm-orange), 24px 40px 0 0 var(--fg-warm-orange), 28px 40px 0 0 #fff, 32px 40px 0 0 #fff, 36px 40px 0 0 #fff, 40px 40px 0 0 #fff, 44px 40px 0 0 var(--fg-warm-orange), 48px 40px 0 0 var(--fg-warm-orange), 52px 40px 0 0 var(--fg-warm-orange), 12px 44px 0 0 var(--fg-warm-orange), 16px 44px 0 0 var(--fg-warm-orange), 20px 44px 0 0 var(--fg-warm-orange), 40px 44px 0 0 var(--fg-warm-orange), 44px 44px 0 0 var(--fg-warm-orange), 48px 44px 0 0 var(--fg-warm-orange), 52px 44px 0 0 var(--fg-warm-orange), 56px 44px 0 0 var(--fg-warm-orange), 12px 48px 0 0 var(--fg-warm-orange), 16px 48px 0 0 var(--fg-warm-orange), 44px 48px 0 0 var(--fg-warm-orange), 48px 48px 0 0 var(--fg-warm-orange), 52px 48px 0 0 var(--fg-warm-orange), 56px 48px 0 0 var(--fg-warm-orange), 44px 52px 0 0 var(--fg-warm-orange), 48px 52px 0 0 var(--fg-warm-orange), 52px 52px 0 0 var(--fg-warm-orange), 56px 52px 0 0 #fff, 48px 56px 0 0 #fff, 52px 56px 0 0 #fff`;

  return (
    <motion.button
      onClick={onClick}
      variants={containerVariants}
      animate={state}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      style={{
        position: 'relative',
        width: '64px',
        height: '64px',
        background: 'transparent',
        border: 'none',
        outline: 'none',
        cursor: 'pointer',
        zIndex: 30,
        imageRendering: 'pixelated',
      }}
      aria-label="Ask the pixel fox for a quote"
    >
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        {/* Main Body (Box Shadow Sprite) */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '4px',
          height: '4px',
          backgroundColor: 'transparent',
          boxShadow: pixelShadows,
        }} />

        {/* Left Eye */}
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          width: '4px',
          height: '4px',
          backgroundColor: '#000',
          boxShadow: isSpeaking ? '0 0 0 1px #fff' : 'none',
          animation: isIdle ? 'blink 3s ease-in-out infinite' : 'none',
        }} />

        {/* Right Eye */}
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '40px',
          width: '4px',
          height: '4px',
          backgroundColor: '#000',
          boxShadow: isSpeaking ? '0 0 0 1px #fff' : 'none',
          animation: isIdle ? 'blink 3s ease-in-out infinite' : 'none',
        }} />
      </div>
    </motion.button>

  );
};

export default MainCharacter;
