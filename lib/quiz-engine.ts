import { Question } from '@/types';

export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getQuestionsForTopic(
  questions: Question[],
  topicId: string,
  count?: number
): Question[] {
  const topicQuestions = questions.filter(q => q.topicId === topicId);
  const shuffled = shuffleArray(topicQuestions);
  return count ? shuffled.slice(0, count) : shuffled;
}
