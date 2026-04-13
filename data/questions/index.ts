import { Question } from '@/types';
import { topic01Questions } from './topic-01-questions';
import { topic02Questions } from './topic-02-questions';
import { topic03Questions } from './topic-03-questions';
import { topic04Questions } from './topic-04-questions';
import { topic05Questions } from './topic-05-questions';
import { topic06Questions } from './topic-06-questions';
import { topic07Questions } from './topic-07-questions';
import { topic08Questions } from './topic-08-questions';
import { topic09Questions } from './topic-09-questions';
import { topic10Questions } from './topic-10-questions';

export const ALL_QUESTIONS: Question[] = [
  ...topic01Questions,
  ...topic02Questions,
  ...topic03Questions,
  ...topic04Questions,
  ...topic05Questions,
  ...topic06Questions,
  ...topic07Questions,
  ...topic08Questions,
  ...topic09Questions,
  ...topic10Questions,
];

export const QUESTIONS_BY_TOPIC: Record<string, Question[]> = {
  'topic-01': topic01Questions,
  'topic-02': topic02Questions,
  'topic-03': topic03Questions,
  'topic-04': topic04Questions,
  'topic-05': topic05Questions,
  'topic-06': topic06Questions,
  'topic-07': topic07Questions,
  'topic-08': topic08Questions,
  'topic-09': topic09Questions,
  'topic-10': topic10Questions,
};
