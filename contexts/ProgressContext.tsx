'use client';
import React, { createContext, useCallback, useEffect, useState } from 'react';
import {
  AppProgress,
  MockExamSession,
} from '@/types';
import {
  getProgress,
  markStudyComplete,
  recordQuizAttempt,
  updateFlashcardStats,
  saveExamSession,
  getOverallStats,
  updateStreak,
} from '@/lib/progress';

interface OverallStats {
  studiedTopics: number;
  totalTopics: number;
  overallQuizScore: number;
  totalQuizAnswered: number;
}

interface ProgressContextValue {
  progress: AppProgress;
  markStudy: (topicId: string) => void;
  recordQuiz: (topicId: string, answers: Record<string, string>, questionIds: string[], score: number, durationSeconds: number) => void;
  recordFlashcard: (topicId: string, known: string[], unknown: string[]) => void;
  saveExam: (session: MockExamSession) => void;
  overallStats: OverallStats;
}

export const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<AppProgress>(getProgress);

  useEffect(() => {
    updateStreak();
    setProgress(getProgress());
  }, []);

  const refresh = useCallback(() => setProgress(getProgress()), []);

  const markStudy = useCallback((topicId: string) => {
    markStudyComplete(topicId);
    refresh();
  }, [refresh]);

  const recordQuiz = useCallback((
    topicId: string,
    answers: Record<string, string>,
    questionIds: string[],
    score: number,
    durationSeconds: number
  ) => {
    recordQuizAttempt(topicId, {
      attemptId: Date.now().toString(),
      timestamp: Date.now(),
      questionIds,
      answers,
      score,
      durationSeconds,
    });
    refresh();
  }, [refresh]);

  const recordFlashcard = useCallback((topicId: string, known: string[], unknown: string[]) => {
    updateFlashcardStats(topicId, {
      totalSeen: known.length + unknown.length,
      known,
      unknown,
    });
    refresh();
  }, [refresh]);

  const saveExam = useCallback((session: MockExamSession) => {
    saveExamSession(session);
    refresh();
  }, [refresh]);

  const rawStats = getOverallStats();
  const studiedTopics = Object.values(progress.topics).filter(t => t.studyCompleted).length;
  const overallStats: OverallStats = {
    studiedTopics,
    totalTopics: 10,
    overallQuizScore: rawStats.totalQuestions > 0
      ? Math.round((rawStats.correctAnswers / rawStats.totalQuestions) * 100)
      : 0,
    totalQuizAnswered: rawStats.totalQuestions,
  };

  return (
    <ProgressContext.Provider value={{ progress, markStudy, recordQuiz, recordFlashcard, saveExam, overallStats }}>
      {children}
    </ProgressContext.Provider>
  );
}
