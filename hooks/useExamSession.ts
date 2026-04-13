'use client';
import { useState, useCallback, useEffect, useRef } from 'react';
import { Question, MockExamSession } from '@/types';
import { buildExam, EXAM_DURATION_SECONDS } from '@/lib/exam-engine';

export type ExamStatus = 'idle' | 'active' | 'submitted';

export function useExamSession(allQuestions: Question[]) {
  const [status, setStatus] = useState<ExamStatus>('idle');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(EXAM_DURATION_SECONDS);
  const [startTime, setStartTime] = useState(0);
  const [session, setSession] = useState<MockExamSession | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const submitExam = useCallback((qs: Question[], ans: Record<string, string>, st: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    const endTime = Date.now();
    const correct = qs.filter(q => ans[q.id] === q.correctChoiceId).length;
    const score = qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0;
    const topicBreakdown: Record<string, { correct: number; total: number }> = {};
    for (const q of qs) {
      if (!topicBreakdown[q.topicId]) topicBreakdown[q.topicId] = { correct: 0, total: 0 };
      topicBreakdown[q.topicId].total++;
      if (ans[q.id] === q.correctChoiceId) topicBreakdown[q.topicId].correct++;
    }
    const newSession: MockExamSession = {
      examId: st.toString(),
      startTime: st,
      endTime,
      questionIds: qs.map(q => q.id),
      answers: ans,
      flagged: Array.from(flagged).map(i => qs[i]?.id).filter(Boolean) as string[],
      submitted: true,
      score,
      topicBreakdown,
    };
    setSession(newSession);
    setStatus('submitted');
  }, [flagged]);

  const startExam = useCallback(() => {
    const qs = buildExam(allQuestions);
    const st = Date.now();
    setQuestions(qs);
    setAnswers({});
    setFlagged(new Set());
    setCurrentIndex(0);
    setTimeRemaining(EXAM_DURATION_SECONDS);
    setStartTime(st);
    setStatus('active');
  }, [allQuestions]);

  useEffect(() => {
    if (status !== 'active') return;
    timerRef.current = setInterval(() => {
      setTimeRemaining(t => {
        if (t <= 1) {
          submitExam(questions, answers, startTime);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status, questions, answers, startTime, submitExam]);

  const answer = useCallback((choiceId: string) => {
    const q = questions[currentIndex];
    if (!q) return;
    setAnswers(prev => ({ ...prev, [q.id]: choiceId }));
  }, [currentIndex, questions]);

  const toggleFlag = useCallback(() => {
    setFlagged(prev => {
      const next = new Set(prev);
      if (next.has(currentIndex)) next.delete(currentIndex);
      else next.add(currentIndex);
      return next;
    });
  }, [currentIndex]);

  const goTo = useCallback((index: number) => setCurrentIndex(index), []);

  const answeredCount = Object.keys(answers).length;

  return {
    status, questions, answers, flagged, currentIndex,
    currentQuestion: questions[currentIndex] ?? null,
    timeRemaining, answeredCount, session,
    startExam, submitExam: () => submitExam(questions, answers, startTime),
    answer, toggleFlag, goTo,
  };
}
