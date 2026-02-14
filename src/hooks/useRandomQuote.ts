import { useState, useCallback } from 'react';
import type { Quote } from '../types/index';
import { quotes } from '../data/quotes';

interface UseRandomQuoteReturn {
  quote: Quote;
  getNextQuote: () => void;
}

export function useRandomQuote(): UseRandomQuoteReturn {
  const [seenQuotes, setSeenQuotes] = useState<Set<string>>(new Set());
  const [currentQuote, setCurrentQuote] = useState<Quote>(quotes[0]);

  const getNextQuote = useCallback(() => {
    const remainingQuotes = quotes.filter(q => !seenQuotes.has(q.id));

    if (remainingQuotes.length === 0) {
      setSeenQuotes(new Set());
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setCurrentQuote(randomQuote);
      return;
    }

    const randomQuote = remainingQuotes[Math.floor(Math.random() * remainingQuotes.length)];
    setCurrentQuote(randomQuote);
    setSeenQuotes(prev => new Set([...prev, randomQuote.id]));
  }, [seenQuotes]);

  return {
    quote: currentQuote,
    getNextQuote,
  };
}
