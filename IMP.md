# Implementation Plan (IMP.md)

## Project: Pixel Spirit

> Trackable implementation plan. Each task has a status checkbox. Update status as work progresses.

**Status Legend**: `[ ]` Not started | `[~]` In progress | `[x]` Complete | `[-]` Skipped

---

## Phase 1: Foundation

> Goal: Project scaffolding, basic structure, and static scene rendering.

| # | Task | Status | Notes |
|---|------|--------|-------|
| 1.1 | Project setup (Vite + React + TypeScript) | `[x]` | Follow TRD dependency versions |
| 1.2 | Configure ESLint, TypeScript strict mode | `[x]` | Vite template includes both |
| 1.3 | Set up project folder structure per TRD | `[x]` | See TRD → Project Structure |
| 1.4 | Define TypeScript interfaces (`Quote`, `CharacterState`) | `[x]` | See TRD → Data Models |
| 1.5 | Create quote data pool (50+ quotes) | `[x]` | 55 quotes across 5 categories |
| 1.6 | Implement `useRandomQuote` hook | `[x]` | No repeat until pool exhausted |
| 1.7 | Build static background scene (sky, moon, trees, mountains) | `[x]` | CSS-based pixel art, no images |
| 1.8 | Build static foreground (flowers, grass) | `[x]` | Pixel flowers, mushrooms, grass tufts |
| 1.9 | Global styles and CSS variables | `[x]` | See TRD → Color Palette |

**Phase 1 Complete**: `[x]`

---

## Phase 2: Core Experience

> Goal: Interactive character, dialog bubble, and working quote display.

| # | Task | Status | Notes |
|---|------|--------|-------|
| 2.1 | Create MainCharacter component with click handler | `[x]` | Pixel art fox, CSS-based, 64x64 scaled 3x |
| 2.2 | Implement character state machine (idle → clicked → speaking) | `[x]` | See TRD → Character State |
| 2.3 | Build DialogBubble component | `[x]` | Pixel-art styled speech bubble |
| 2.4 | Connect quote display to dialog bubble | `[x]` | Show random quote on click |
| 2.5 | Basic bubble appear/disappear animation | `[x]` | Framer Motion, 400ms scale+fade |
| 2.6 | Quote cycling logic (click again → new quote) | `[x]` | 300ms delay before new quote |
| 2.7 | Compose full scene layout (background + character + foreground) | `[x]` | See AGENTS.md → Component Map |

**Phase 2 Complete**: `[x]`

---

## Phase 3: Polish

> Goal: Animations, ambient life, and typewriter text effect.

| # | Task | Status | Notes |
|---|------|--------|-------|
| 3.1 | Star twinkle animation | `[x]` | CSS, 2-4s random, ease-in-out |
| 3.2 | Moon glow pulse | `[x]` | 5s cycle |
| 3.3 | Firefly/particle float animation | `[x]` | 8-12s paths |
| 3.4 | Character idle animation (bob + blink) | `[x]` | 2s bob loop + 3s blink |
| 3.5 | Character click reaction (bounce) | `[x]` | 300ms squash-stretch |
| 3.6 | Typewriter text effect for quotes | `[x]` | 50ms per character |
| 3.7 | Add ambient animals (2-3 small pixel creatures) | `[x]` | Bunny, owl, mushroom (32x32) |
| 3.8 | Ambient animal idle animations | `[x]` | Bob + eye blink (owl) |

**Phase 3 Complete**: `[x]`

---

## Phase 4: Enhancement

> Goal: Accessibility, performance, and optional enhancements.

| # | Task | Status | Notes |
|---|------|--------|-------|
| 4.1 | Accessibility audit (contrast, focus, aria-live) | `[x]` | aria-live on quotes, focus visible |
| 4.2 | `prefers-reduced-motion` support | `[x]` | CSS + Framer Motion |
| 4.3 | Responsive layout (mobile, tablet, desktop) | `[x]` | CSS vars for scale, font, bubble width |
| 4.4 | Performance optimization (bundle size, FPS) | `[x]` | 107KB gzipped, GPU animations |
| 4.5 | Sound effects (optional) | `[x]` | Web Audio API click sound, MuteButton UI |
| 4.6 | Local storage for favorites (optional) | `[x]` | useFavorites hook, FavoriteButton, FavoritesPanel |
| 4.7 | Final cross-browser testing | `[x]` | Playwright verified: rendering, clicks, favorites, localStorage, mobile responsive |

**Phase 4 Complete**: `[x]`

---

## Implementation Rules

1. **Follow TRD strictly** — all technical decisions (stack, structure, naming, colors, animations) come from TRD.md
2. **Follow IMP order** — complete each phase before moving to the next
3. **Update status** — mark tasks `[~]` when starting, `[x]` when done
4. **No skipping** — if a task must be skipped, mark `[-]` with a reason in Notes
5. **Consult PRD** — verify every feature aligns with product requirements before implementing
6. **Update docs** — if implementation reveals needed changes to TRD or PRD, update them first

---

## Progress Summary

| Phase | Status | Tasks Done |
|-------|--------|------------|
| Phase 1: Foundation | Complete | 9/9 |
| Phase 2: Core Experience | Complete | 7/7 |
| Phase 3: Polish | Complete | 8/8 |
| Phase 4: Enhancement | Complete | 7/7 |
| **Total** | **Complete** | **31/31** |
