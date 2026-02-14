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
        cursor: 'pointer',
        zIndex: 30,
        imageRendering: 'pixelated',
      }}
      aria-label="Ask the pixel fox for a quote"
    >
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        
        <div style={{
          position: 'absolute',
          bottom: '4px',
          right: '-8px',
          width: '24px',
          height: '28px',
          backgroundColor: 'var(--fg-warm-orange)',
          borderRadius: '4px',
          transform: 'rotate(15deg)',
        }}>
           <div style={{
             position: 'absolute',
             top: 0,
             right: 0,
             width: '8px',
             height: '8px',
             backgroundColor: 'white',
             borderRadius: '0 4px 0 0',
           }} />
        </div>

        <div style={{
          position: 'absolute',
          bottom: '0',
          left: '14px',
          width: '36px',
          height: '28px',
          backgroundColor: 'var(--fg-warm-orange)',
          borderRadius: '4px 4px 2px 2px',
        }}>
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '8px',
            width: '20px',
            height: '20px',
            backgroundColor: '#fff',
            borderRadius: '8px 8px 0 0',
          }} />
        </div>

        <div style={{
          position: 'absolute',
          top: '8px',
          left: '8px',
          width: '48px',
          height: '36px',
          zIndex: 2,
        }}>
           <div style={{
             position: 'absolute',
             top: '-8px',
             left: '4px',
             width: '12px',
             height: '16px',
             backgroundColor: 'var(--fg-warm-orange)',
             clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
           }}>
             <div style={{
               position: 'absolute',
               top: '4px',
               left: '3px',
               width: '6px',
               height: '8px',
               backgroundColor: '#2d3436',
               clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
             }} />
           </div>
           
           <div style={{
             position: 'absolute',
             top: '-8px',
             right: '4px',
             width: '12px',
             height: '16px',
             backgroundColor: 'var(--fg-warm-orange)',
             clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
           }}>
             <div style={{
                position: 'absolute',
                top: '4px',
                left: '3px',
                width: '6px',
                height: '8px',
                backgroundColor: '#2d3436',
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
              }} />
           </div>

           <div style={{
             position: 'absolute',
             top: '0',
             left: '0',
             width: '100%',
             height: '100%',
             backgroundColor: 'var(--fg-warm-orange)',
             borderRadius: '8px',
             boxShadow: '0 4px 0 rgba(0,0,0,0.1)',
           }}>
              <div style={{
                position: 'absolute',
                bottom: '0',
                left: '4px',
                width: '12px',
                height: '16px',
                backgroundColor: 'white',
                borderRadius: '4px 4px 0 0',
              }} />
              <div style={{
                position: 'absolute',
                bottom: '0',
                right: '4px',
                width: '12px',
                height: '16px',
                backgroundColor: 'white',
                borderRadius: '4px 4px 0 0',
              }} />
              
              <div style={{
                position: 'absolute',
                top: '14px',
                left: '12px',
                width: '4px',
                height: '4px',
                backgroundColor: '#000',
                boxShadow: isSpeaking ? '0 0 0 1px #fff' : 'none',
                animation: isIdle ? 'blink 3s ease-in-out infinite' : 'none',
              }} />
              <div style={{
                position: 'absolute',
                top: '14px',
                right: '12px',
                width: '4px',
                height: '4px',
                backgroundColor: '#000',
                boxShadow: isSpeaking ? '0 0 0 1px #fff' : 'none',
                animation: isIdle ? 'blink 3s ease-in-out infinite' : 'none',
              }} />

              <div style={{
                position: 'absolute',
                top: '20px',
                left: '50%',
                marginLeft: '-3px',
                width: '6px',
                height: '4px',
                backgroundColor: '#000',
                borderRadius: '2px',
              }} />
           </div>
        </div>
      </div>
    </motion.button>
  );
};

export default MainCharacter;
