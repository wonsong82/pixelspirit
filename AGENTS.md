# AGENTS.md - Project Knowledge Base

## Project: Pixel Spirit

> An inspirational quote app with pixel-art aesthetics and lo-fi forest night theme.

---

## Quick Reference

| Document | Purpose | Path |
|----------|---------|------|
| **PRD.md** | Product requirements, features, UX flow, visual design specs | `/PRD.md` |
| **TRD.md** | Technical architecture, code structure, color palette, animations | `/TRD.md` |
| **IMP.md** | Trackable implementation plan with phased tasks and status | `/IMP.md` |

---

## Before Making Changes

### Always Consult

1. **PRD.md** for:
   - Feature requirements and scope
   - Visual design specifications (colors, themes, elements)
   - User experience flow
   - Mood and atmosphere guidelines
   - Quote pool requirements

2. **TRD.md** for:
   - Project structure and file organization
   - Data models and TypeScript interfaces
   - Animation specifications
   - Color palette values
   - Performance targets
   - Accessibility requirements

3. **IMP.md** for:
   - Current implementation phase and progress
   - Task-level status tracking
   - Phase completion gates

---

## Key Design Decisions

### Visual Theme

- **Background**: Dark (deep purples, midnight blues, dark greens)
- **Foreground**: Vibrant (warm oranges, soft pinks, mint greens)
- **Style**: Pixel art, lo-fi, cozy forest night

### Core Interaction

- User clicks pixel animal character → receives random inspirational quote in dialog bubble
- Single-button simplicity
- Ambient animations create atmosphere

### Tech Stack

- React 18+ with TypeScript
- Vite build tool
- Framer Motion for animations
- CSS for simple animation loops

---

## Modification Protocol

When implementing changes:

1. **Check IMP.md** - What phase/task are we on? Only work on current phase tasks.
2. **Check PRD.md** - Does the change align with product vision?
3. **Check TRD.md** - Does the change follow technical patterns?
4. **Update IMP.md** - Mark tasks `[~]` when starting, `[x]` when done
5. **Update docs** - If change affects requirements or architecture, update PRD.md and/or TRD.md
6. **Maintain consistency** - Follow established color palette, naming conventions, and component structure

### Strict Implementation Rules

- **Follow IMP.md phase order** — complete each phase before moving to the next
- **Follow TRD.md exactly** — all technical decisions (stack, structure, naming, colors, animations) come from TRD.md
- **No skipping tasks** — if a task must be skipped, mark `[-]` with a reason in IMP.md
- **Always update IMP.md** — status must reflect actual progress at all times

---

## Component Map

```
Scene Layout:
┌────────────────────────────────────────┐
│  StarrySky (stars, moon)               │  ← Background layer
│  Trees, Mountains                       │
├────────────────────────────────────────┤
│                                        │
│         [Dialog Bubble]                │  ← UI layer
│              ↑                         │
│     [Main Character] 🦊                │  ← Interactive layer
│                                        │
├────────────────────────────────────────┤
│  Flowers, Grass, AmbientAnimals        │  ← Foreground layer
└────────────────────────────────────────┘
```

---

## Quote Guidelines

From PRD.md:
- Minimum 50 quotes at launch
- Under 150 characters ideal
- Positive, uplifting, spiritually inclusive (non-religious)
- Include attribution when applicable

---

## Animation Reference

Quick lookup from TRD.md:

| Element | Animation | Duration |
|---------|-----------|----------|
| Stars | Twinkle | 2-4s |
| Character idle | Bob + blink | 2s loop |
| Character click | Bounce | 300ms |
| Dialog appear | Scale + fade | 400ms |
| Quote text | Typewriter | 50ms/char |

---

## Color Quick Reference

### Background
- Deep purple: `#1a1025`
- Midnight blue: `#0d1b2a`
- Dark forest: `#0a1f0a`

### Foreground
- Warm orange: `#ff9f43`
- Soft pink: `#ff6b9d`
- Mint green: `#7bed9f`
- Golden yellow: `#feca57`

---

## Session Continuity Notes

*This section is for tracking ongoing work and decisions made during development.*

### Decisions Log

| Date | Decision | Rationale |
|------|----------|-----------|
| Initial | React + Vite stack | Modern, fast, good DX |
| Initial | Framer Motion for animations | Declarative, React-native |
| Initial | Pixel art style | Matches lo-fi aesthetic goal |

### Open Questions

- [ ] Which animal for main character? (cat, fox, owl, bunny, bear)
- [ ] Include ambient audio? (lo-fi music, nature sounds)
- [ ] Color scheme variations for future seasons?

---

## Related Files

When working on specific areas, reference these files:

| Area | Primary Files |
|------|---------------|
| Quotes | `src/data/quotes.ts`, `src/hooks/useRandomQuote.ts` |
| Character | `src/components/Character/*` |
| Background | `src/components/Background/*` |
| Foreground | `src/components/Foreground/*` |
| Styles | `src/styles/*`, `TRD.md` (Color Palette section) |
| Animations | `TRD.md` (Animation Specifications section) |
