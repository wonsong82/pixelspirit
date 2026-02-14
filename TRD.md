# Technical Requirements Document (TRD)

## Project: Pixel Spirit - Inspirational Quote App

### Technology Stack

#### Frontend Framework

- **React 18+** with TypeScript
- **Vite** for build tooling (fast HMR, optimized builds)
- **CSS Modules** or **Tailwind CSS** for styling

#### Animation

- **Framer Motion** for UI animations (dialog bubble, text)
- **CSS Animations** for simple loops (twinkling stars, idle animations)
- **Canvas API** or **Pixi.js** (optional) for particle effects (fireflies)

#### State Management

- **React Context** for simple app state (current quote, settings)
- **Local Storage** for persistence (favorites, seen quotes)

---

## Project Structure

```
src/
├── components/
│   ├── Background/
│   │   ├── StarrySky.tsx       # Animated star field
│   │   ├── Moon.tsx            # Moon with glow effect
│   │   ├── Trees.tsx           # Silhouetted forest trees
│   │   └── Mountains.tsx       # Background hills/mountains
│   ├── Foreground/
│   │   ├── Flowers.tsx         # Pixel flower decorations
│   │   ├── Grass.tsx           # Grass tufts and plants
│   │   └── AmbientAnimals.tsx  # Background cute animals
│   ├── Character/
│   │   ├── MainCharacter.tsx   # Interactive quote-giving character
│   │   ├── DialogBubble.tsx    # Speech bubble with quote
│   │   └── sprites/            # Character sprite sheets
│   └── UI/
│       └── QuoteText.tsx       # Animated quote text component
├── data/
│   └── quotes.ts               # Quote pool with attributions
├── hooks/
│   ├── useRandomQuote.ts       # Hook for random quote selection
│   └── useAnimation.ts         # Shared animation utilities
├── styles/
│   ├── globals.css             # Global styles, CSS variables
│   ├── colors.ts               # Color palette constants
│   └── animations.css          # Keyframe animations
├── types/
│   └── index.ts                # TypeScript interfaces
├── App.tsx                     # Main app component
└── main.tsx                    # Entry point
```

---

## Data Models

### Quote Interface

```typescript
interface Quote {
  id: string;
  text: string;
  author?: string;
  category?: QuoteCategory;
}

type QuoteCategory = 
  | 'spiritual' 
  | 'mindfulness' 
  | 'nature' 
  | 'gratitude' 
  | 'self-love';
```

### Character State

```typescript
type CharacterState = 'idle' | 'clicked' | 'speaking';

interface CharacterProps {
  state: CharacterState;
  onClick: () => void;
}
```

---

## Color Palette

### Background (Dark)

```css
--bg-deep-purple: #1a1025;
--bg-midnight-blue: #0d1b2a;
--bg-dark-forest: #0a1f0a;
--star-color: #ffd700;
--moon-glow: #fffacd;
```

### Foreground (Vibrant)

```css
--fg-warm-orange: #ff9f43;
--fg-soft-pink: #ff6b9d;
--fg-mint-green: #7bed9f;
--fg-golden-yellow: #feca57;
--fg-lavender: #a29bfe;
```

### UI Elements

```css
--bubble-bg: rgba(255, 255, 255, 0.9);
--bubble-border: #2d3436;
--text-primary: #2d3436;
--text-secondary: #636e72;
```

---

## Animation Specifications

### Background Animations

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Stars | Twinkle (opacity) | 2-4s random | ease-in-out |
| Moon | Subtle glow pulse | 5s | ease-in-out |
| Fireflies | Float path | 8-12s | linear |

### Character Animations

| State | Animation | Duration |
|-------|-----------|----------|
| Idle | Gentle bob + blink | 2s loop |
| Clicked | Bounce up | 300ms |
| Speaking | Sparkle particles | While showing |

### Dialog Bubble

| Element | Animation | Duration |
|---------|-----------|----------|
| Bubble appear | Scale + fade in | 400ms |
| Text | Typewriter effect | 50ms/char |
| Bubble dismiss | Fade out | 200ms |

---

## Sprite Specifications

### Main Character

- **Size**: 64x64 pixels (displayed at 2x or 3x)
- **Format**: PNG with transparency
- **Sprite Sheet**: Single image with animation frames
- **Frame Count**: 
  - Idle: 4 frames
  - Click reaction: 3 frames
  - Speaking: 4 frames

### Ambient Animals

- **Size**: 32x32 pixels
- **Count**: 2-3 different animals
- **Animations**: Simple 2-frame idle loops

---

## Performance Targets

| Metric | Target |
|--------|--------|
| First Contentful Paint | < 1.5s |
| Time to Interactive | < 2.5s |
| Bundle Size (gzipped) | < 150KB |
| Animation FPS | 60fps |

---

## Responsive Breakpoints

```css
/* Mobile first approach */
--mobile: 320px;
--tablet: 768px;
--desktop: 1024px;
--large: 1440px;
```

### Layout Adjustments

- **Mobile**: Character centered, minimal ambient animals
- **Tablet+**: Full scene with all decorative elements
- **Large**: Expanded canvas with more visual details

---

## Accessibility Requirements

- **Contrast Ratio**: Min 4.5:1 for quote text
- **Focus States**: Visible keyboard focus on interactive elements
- **Reduced Motion**: Respect `prefers-reduced-motion` media query
- **Screen Reader**: Announce new quotes with `aria-live`
- **Touch Targets**: Min 44x44px for clickable areas

---

## Testing Strategy

### Unit Tests

- Quote randomization logic
- State transitions

### Component Tests

- Character interaction flows
- Dialog bubble rendering

### E2E Tests

- Full user flow: load → click → see quote
- Multiple quote cycling

---

## Build & Deployment

### Development

```bash
npm run dev       # Start dev server
npm run lint      # ESLint + TypeScript check
npm run test      # Run tests
```

### Production

```bash
npm run build     # Production build
npm run preview   # Preview production build
```

### Deployment Target

- **Vercel** or **Netlify** for static hosting
- **GitHub Pages** as fallback option

---

## Dependencies (Minimal)

### Core

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "framer-motion": "^10.x"
}
```

### Dev Dependencies

```json
{
  "typescript": "^5.x",
  "vite": "^5.x",
  "@types/react": "^18.x",
  "eslint": "^8.x"
}
```

---

## File Naming Conventions

- Components: `PascalCase.tsx`
- Hooks: `camelCase.ts` with `use` prefix
- Styles: `component-name.module.css`
- Types: `PascalCase` for interfaces, `camelCase` for type aliases
- Constants: `SCREAMING_SNAKE_CASE`
