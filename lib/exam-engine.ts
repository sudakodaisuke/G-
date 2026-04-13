import { Question, MockExamSession } from '@/types';
import { shuffleArray } from './quiz-engine';

export const EXAM_QUESTIONS_PER_TOPIC = 9;
export const EXAM_DURATION_SECONDS = 3 * 60 * 60; // 3 hours

export function buildExam(allQuestions: Question[]): Question[] {
  const topicIds = [
    'topic-01', 'topic-02', 'topic-03', 'topic-04', 'topic-05',
    'topic-06', 'topic-07', 'topic-08', 'topic-09', 'topic-10',
  ];
  const examQuestions: Question[] = [];
  for (const topicId of topicIds) {
    const topicQs = allQuestions.filter(q => q.topicId === topicId);
    const selected = shuffleArray(topicQs).slice(0, EXAM_QUESTIONS_PER_TOPIC);
    examQuestions.push(...selected);
  }
  return shuffleArray(examQuestions);
}

export function scoreExam(session: MockExamSession, questions: Question[]): {
  total: number;
  correct: number;
  percentage: number;
  byTopic: Record<string, { correct: number; total: number }>;
  passed: boolean;
} {
  // If topicBreakdown is already stored, use it
  if (session.topicBreakdown && session.score !== undefined) {
    const total = session.questionIds.length;
    const correct = Math.round((session.score / 100) * total);
    return {
      total,
      correct,
      percentage: session.score,
      byTopic: session.topicBreakdown,
      passed: session.score >= 70,
    };
  }

  // Compute from scratch
  const questionMap = new Map(questions.map(q => [q.id, q]));
  let correct = 0;
  const byTopic: Record<string, { correct: number; total: number }> = {};
  const total = session.questionIds.length;

  for (const qId of session.questionIds) {
    const q = questionMap.get(qId);
    if (!q) continue;
    if (!byTopic[q.topicId]) byTopic[q.topicId] = { correct: 0, total: 0 };
    byTopic[q.topicId].total++;
    if (session.answers[qId] === q.correctChoiceId) {
      correct++;
      byTopic[q.topicId].correct++;
    }
  }

  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  return { total, correct, percentage, byTopic, passed: percentage >= 70 };
}
