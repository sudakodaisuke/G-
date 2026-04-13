import { Flashcard } from '@/types';
import { topic01Flashcards } from './topic-01-flashcards';
import { topic02Flashcards } from './topic-02-flashcards';
import { topic03Flashcards } from './topic-03-flashcards';
import { topic04Flashcards } from './topic-04-flashcards';
import { topic05Flashcards } from './topic-05-flashcards';
import { topic06Flashcards } from './topic-06-flashcards';
import { topic07Flashcards } from './topic-07-flashcards';
import { topic08Flashcards } from './topic-08-flashcards';
import { topic09Flashcards } from './topic-09-flashcards';
import { topic10Flashcards } from './topic-10-flashcards';

export const ALL_FLASHCARDS: Flashcard[] = [
  ...topic01Flashcards, ...topic02Flashcards, ...topic03Flashcards,
  ...topic04Flashcards, ...topic05Flashcards, ...topic06Flashcards,
  ...topic07Flashcards, ...topic08Flashcards, ...topic09Flashcards,
  ...topic10Flashcards,
];

export const FLASHCARDS_BY_TOPIC: Record<string, Flashcard[]> = {
  'topic-01': topic01Flashcards, 'topic-02': topic02Flashcards,
  'topic-03': topic03Flashcards, 'topic-04': topic04Flashcards,
  'topic-05': topic05Flashcards, 'topic-06': topic06Flashcards,
  'topic-07': topic07Flashcards, 'topic-08': topic08Flashcards,
  'topic-09': topic09Flashcards, 'topic-10': topic10Flashcards,
};
