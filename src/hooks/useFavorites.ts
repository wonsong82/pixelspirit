import { useState, useCallback, useEffect } from 'react';
import type { Quote } from '../types/index';

const STORAGE_KEY = 'pixelspirit-favorites';

function getStoredFavorites(): Quote[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as Quote[];
  } catch {
    return [];
  }
}

function saveFavorites(favorites: Quote[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // noop
  }
}

interface UseFavoritesReturn {
  favorites: Quote[];
  isFavorite: (quoteId: string) => boolean;
  toggleFavorite: (quote: Quote) => void;
  removeFavorite: (quoteId: string) => void;
}

export function useFavorites(): UseFavoritesReturn {
  const [favorites, setFavorites] = useState<Quote[]>(getStoredFavorites);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  const isFavorite = useCallback(
    (quoteId: string) => favorites.some(q => q.id === quoteId),
    [favorites]
  );

  const toggleFavorite = useCallback((quote: Quote) => {
    setFavorites(prev => {
      if (prev.some(q => q.id === quote.id)) {
        return prev.filter(q => q.id !== quote.id);
      }
      return [...prev, quote];
    });
  }, []);

  const removeFavorite = useCallback((quoteId: string) => {
    setFavorites(prev => prev.filter(q => q.id !== quoteId));
  }, []);

  return { favorites, isFavorite, toggleFavorite, removeFavorite };
}
