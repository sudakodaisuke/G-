'use client';
import { useState, useCallback } from 'react';
import { Question } from '@/types';
import { shuffleArray } from '@/lib/quiz-engine';

type QuizStatus = 'idle' | 'active' | 'finished';

interface LocalAttempt {
  questionId: string;
  choiceId: string;
  isCorrect: boolean;
}

export function useQuizSession(questions: Question[]) {
  const [status, setStatus] = useState<QuizStatus>('idle');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [attempts, setAttempts] = useState<LocalAttempt[]>([]);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [startTime, setStartTime] = useState(0);

  const start = useCallback(() => {
    setShuffledQuestions(shuffleArray(questions));
    setCurrentIndex(0);
    setAttempts([]);
    setSelectedChoiceId(null);
    setShowExplanation(false);
    setStartTime(Date.now());
    setStatus('active');
  }, [questions]);

  const answer = useCallback((choiceId: string) => {
    if (selectedChoiceId !== null) return;
    const question = shuffledQuestions[currentIndex];
    const isCorrect = choiceId === question.correctChoiceId;
    setSelectedChoiceId(choiceId);
    setShowExplanation(true);
    setAttempts(prev => [...prev, { questionId: question.id, choiceId, isCorrect }]);
  }, [selectedChoiceId, shuffledQuestions, currentIndex]);

  const next = useCallback(() => {
    if (currentIndex + 1 >= shuffledQuestions.length) {
      setStatus('finished');
    } else {
      setCurrentIndex(i => i + 1);
      setSelectedChoiceId(null);
      setShowExplanation(false);
    }
  }, [currentIndex, shuffledQuestions.length]);

  const reset = useCallback(() => {
    setStatus('idle');
    setCurrentIndex(0);
    setAttempts([]);
    setSelectedChoiceId(null);
    setShowExplanation(false);
  }, []);

  const score = attempts.filter(a => a.isCorrect).length;
  const total = shuffledQuestions.length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const durationSeconds = Math.floor((Date.now() - startTime) / 1000);

  // Build data in the format the progress system expects
  const answersRecord: Record<string, string> = {};
  const questionIds: string[] = shuffledQuestions.map(q => q.id);
  for (const a of attempts) {
    answersRecord[a.questionId] = a.choiceId;
  }

  const byDifficulty: Record<string, { correct: number; total: number }> = {
    basic: { correct: 0, total: 0 },
    standard: { correct: 0, total: 0 },
    advanced: { correct: 0, total: 0 },
  };
  for (const a of attempts) {
    const q = shuffledQuestions.find(q => q.id === a.questionId);
    if (q) {
      byDifficulty[q.difficulty].total++;
      if (a.isCorrect) byDifficulty[q.difficulty].correct++;
    }
  }

  const results = status === 'finished' ? {
    score, total, percentage, byDifficulty,
    answersRecord, questionIds, durationSeconds,
  } : null;

  return {
    status, currentQuestion: shuffledQuestions[currentIndex] ?? null,
    currentIndex, total: shuffledQuestions.length,
    attempts, selectedChoiceId, showExplanation, results,
    start, answer, next, reset,
  };
}
