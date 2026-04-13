'use client';
import { useState, useCallback } from 'react';
import { Flashcard } from '@/types';
import { shuffleArray } from '@/lib/quiz-engine';

export function useFlashcardSession(flashcards: Flashcard[]) {
  const [deck, setDeck] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<string[]>([]);
  const [unknown, setUnknown] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const start = useCallback(() => {
    setDeck(shuffleArray(flashcards));
    setCurrentIndex(0);
    setFlipped(false);
    setKnown([]);
    setUnknown([]);
    setFinished(false);
  }, [flashcards]);

  const flip = useCallback(() => setFlipped(f => !f), []);

  const markKnown = useCallback(() => {
    const card = deck[currentIndex];
    if (!card) return;
    setKnown(prev => [...prev, card.id]);
    advance();
  }, [deck, currentIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  const markUnknown = useCallback(() => {
    const card = deck[currentIndex];
    if (!card) return;
    setUnknown(prev => [...prev, card.id]);
    advance();
  }, [deck, currentIndex]); // eslint-disable-line react-hooks/exhaustive-deps

  const advance = useCallback(() => {
    setFlipped(false);
    setCurrentIndex(i => {
      if (i + 1 >= deck.length) {
        setFinished(true);
        return i;
      }
      return i + 1;
    });
  }, [deck.length]);

  const restart = useCallback(() => {
    setDeck(shuffleArray(flashcards));
    setCurrentIndex(0);
    setFlipped(false);
    setKnown([]);
    setUnknown([]);
    setFinished(false);
  }, [flashcards]);

  return {
    deck,
    currentCard: deck[currentIndex] ?? null,
    currentIndex,
    total: deck.length,
    flipped,
    known,
    unknown,
    finished,
    start,
    flip,
    markKnown,
    markUnknown,
    restart,
  };
}
