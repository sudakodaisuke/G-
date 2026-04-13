import { Flashcard, FlashcardStats } from '@/types';
import { shuffleArray } from './quiz-engine';

export function getFlashcardsForSession(
  flashcards: Flashcard[],
  stats: Record<string, FlashcardStats>
): Flashcard[] {
  const unseen = flashcards.filter(fc => !stats[fc.id]);
  const notKnown = flashcards.filter(
    fc => stats[fc.id] && stats[fc.id].known.length < 2
  );
  const known = flashcards.filter(
    fc => stats[fc.id] && stats[fc.id].known.length >= 2
  );
  return [
    ...shuffleArray(unseen),
    ...shuffleArray(notKnown),
    ...shuffleArray(known),
  ];
}

export function calculateMastery(
  flashcards: Flashcard[],
  stats: Record<string, FlashcardStats>
): number {
  if (flashcards.length === 0) return 0;
  const knownCount = flashcards.filter(fc => stats[fc.id]?.known?.length >= 2).length;
  return Math.round((knownCount / flashcards.length) * 100);
}
