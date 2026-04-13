'use client';
import { use } from 'react';
import { notFound } from 'next/navigation';
import { TOPIC_MAP } from '@/data/topics';
import { QUESTIONS_BY_TOPIC } from '@/data/questions';
import { useQuizSession } from '@/hooks/useQuizSession';
import { QuizCard } from '@/components/quiz/QuizCard';
import { QuizResults } from '@/components/quiz/QuizResults';
import { Button } from '@/components/ui/Button';
import { useProgress } from '@/hooks/useProgress';
import Link from 'next/link';

export default function QuizPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = use(params);
  const topic = TOPIC_MAP[topicId];
  const questions = QUESTIONS_BY_TOPIC[topicId] ?? [];
  const { recordQuiz } = useProgress();

  if (!topic) notFound();

  const session = useQuizSession(questions);

  const handleSaveResults = () => {
    if (session.results) {
      recordQuiz(
        topicId,
        session.results.answersRecord,
        session.results.questionIds,
        session.results.percentage,
        session.results.durationSeconds
      );
    }
  };

  if (session.status === 'idle') {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 text-center">
        <span className="text-5xl mb-4 block">{topic.icon}</span>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{topic.titleJa}</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-2">クイズモード</p>
        <p className="text-gray-500 dark:text-gray-400 mb-8">{questions.length}問 · 即時フィードバック付き</p>
        <div className="flex gap-3 justify-center">
          <Link href="/quiz"><Button variant="secondary">戻る</Button></Link>
          <Button onClick={session.start} variant="primary" size="lg">スタート</Button>
        </div>
      </div>
    );
  }

  if (session.status === 'finished' && session.results) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <QuizResults
          score={session.results.score}
          total={session.results.total}
          percentage={session.results.percentage}
          byDifficulty={session.results.byDifficulty}
          onRetry={() => { handleSaveResults(); session.reset(); }}
          topicTitle={topic.titleJa}
        />
        <div className="mt-4 flex gap-3 justify-center">
          <Link href="/quiz"><Button variant="ghost">他のトピックへ</Button></Link>
          <Link href={`/flashcards/${topicId}`}><Button variant="secondary">暗記カードで復習</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-4">
        <Link href="/quiz" className="text-sm text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400">
          ← 戻る
        </Link>
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{topic.titleJa}</span>
      </div>
      {session.currentQuestion && (
        <QuizCard
          question={session.currentQuestion}
          questionNumber={session.currentIndex + 1}
          total={session.total}
          selectedChoiceId={session.selectedChoiceId}
          showExplanation={session.showExplanation}
          onAnswer={session.answer}
          onNext={session.next}
          isLast={session.currentIndex + 1 === session.total}
        />
      )}
    </div>
  );
}
