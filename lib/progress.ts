import {
  AppProgress,
  TopicProgress,
  QuizAttempt,
  MockExamSession,
  FlashcardStats,
} from '@/types';

const STORAGE_KEY = 'gkentei_progress';
const CURRENT_VERSION = 1;

function defaultTopicProgress(topicId: string): TopicProgress {
  return {
    topicId,
    studyCompleted: false,
    quizAttempts: [],
    flashcardStats: { totalSeen: 0, known: [], unknown: [] },
  };
}

function defaultProgress(): AppProgress {
  return {
    version: CURRENT_VERSION,
    topics: {},
    mockExams: [],
    streak: 0,
  };
}

export function getProgress(): AppProgress {
  if (typeof window === 'undefined') return defaultProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw) as AppProgress;
    if (parsed.version !== CURRENT_VERSION) return defaultProgress();
    return parsed;
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress: AppProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function markStudyComplete(topicId: string): void {
  const p = getProgress();
  if (!p.topics[topicId]) p.topics[topicId] = defaultTopicProgress(topicId);
  p.topics[topicId].studyCompleted = true;
  p.topics[topicId].studyLastVisited = Date.now();
  _updateStreakInPlace(p);
  saveProgress(p);
}

export function recordQuizAttempt(topicId: string, attempt: QuizAttempt): void {
  const p = getProgress();
  if (!p.topics[topicId]) p.topics[topicId] = defaultTopicProgress(topicId);
  p.topics[topicId].quizAttempts.push(attempt);
  _updateStreakInPlace(p);
  saveProgress(p);
}

export function updateFlashcardStats(topicId: string, stats: Partial<FlashcardStats>): void {
  const p = getProgress();
  if (!p.topics[topicId]) p.topics[topicId] = defaultTopicProgress(topicId);
  p.topics[topicId].flashcardStats = {
    ...p.topics[topicId].flashcardStats,
    ...stats,
    lastSession: Date.now(),
  };
  _updateStreakInPlace(p);
  saveProgress(p);
}

export function saveExamSession(session: MockExamSession): void {
  const p = getProgress();
  const idx = p.mockExams.findIndex(e => e.examId === session.examId);
  if (idx >= 0) {
    p.mockExams[idx] = session;
  } else {
    p.mockExams.push(session);
  }
  _updateStreakInPlace(p);
  saveProgress(p);
}

export function getExamSession(examId: string): MockExamSession | undefined {
  return getProgress().mockExams.find(e => e.examId === examId);
}

export function getOverallStats(p?: AppProgress) {
  const progress = p ?? getProgress();
  let totalQuestions = 0;
  let correctAnswers = 0;

  for (const tp of Object.values(progress.topics)) {
    for (const attempt of tp.quizAttempts) {
      const qCount = attempt.questionIds.length;
      totalQuestions += qCount;
      correctAnswers += Math.round((attempt.score / 100) * qCount);
    }
  }

  const examScores = progress.mockExams
    .filter(e => e.submitted && e.score !== undefined)
    .map(e => e.score as number);

  const studyCompletedCount = Object.values(progress.topics).filter(t => t.studyCompleted).length;

  return { totalQuestions, correctAnswers, studyCompletedCount, examScores, streak: progress.streak };
}

export function updateStreak(): void {
  const p = getProgress();
  _updateStreakInPlace(p);
  saveProgress(p);
}

function _updateStreakInPlace(p: AppProgress): void {
  const today = new Date().toISOString().slice(0, 10);
  if (p.lastActiveDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (p.lastActiveDate === yesterday) {
    p.streak += 1;
  } else {
    p.streak = 1;
  }
  p.lastActiveDate = today;
}
