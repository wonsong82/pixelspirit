export const COLORS = {
  /* Background (Dark) */
  bgDeepPurple: '#1a1025',
  bgMidnightBlue: '#0d1b2a',
  bgDarkForest: '#0a1f0a',
  starColor: '#ffd700',
  moonGlow: '#fffacd',

  /* Foreground (Vibrant) */
  fgWarmOrange: '#ff9f43',
  fgSoftPink: '#ff6b9d',
  fgMintGreen: '#7bed9f',
  fgGoldenYellow: '#feca57',
  fgLavender: '#a29bfe',

  /* UI Elements */
  bubbleBg: 'rgba(255, 255, 255, 0.9)',
  bubbleBorder: '#2d3436',
  textPrimary: '#2d3436',
  textSecondary: '#636e72',
} as const;

export type ColorKey = keyof typeof COLORS;
