// Quote type definitions
export type QuoteCategory = 'spiritual' | 'mindfulness' | 'nature' | 'gratitude' | 'self-love';

export interface Quote {
  id: string;
  text: string;
  author?: string;
  category?: QuoteCategory;
}

// Character animation states
export type CharacterState = 'idle' | 'clicked' | 'speaking';

export interface CharacterProps {
  state: CharacterState;
  onClick: () => void;
}
