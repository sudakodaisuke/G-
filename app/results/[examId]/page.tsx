'use client';
import { use } from 'react';
import { useProgress } from '@/hooks/useProgress';
import { ALL_QUESTIONS } from '@/data/questions';
import { TOPIC_MAP } from '@/data/topics';
import { scoreExam } from '@/lib/exam-engine';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function ResultsPage({ params }: { params: Promise<{ examId: string }> }) {
  const { examId } = use(params);
  const { progress } = useProgress();

  const decodedId = decodeURIComponent(examId);
  const exam = progress.mockExams.find(e => e.examId === decodedId)
    ?? progress.mockExams[progress.mockExams.length - 1];

  if (!exam) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <p className="text-gray-500 dark:text-gray-400">試験結果が見つかりません。</p>
        <Link href="/mock-exam">
          <Button variant="primary" className="mt-4">模擬試験へ</Button>
        </Link>
      </div>
    );
  }

  const results = scoreExam(exam, ALL_QUESTIONS);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">試験結果</h1>

      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 text-center shadow-sm mb-6">
        <div className="flex justify-center mb-4">
          <ProgressRing percentage={results.percentage} size={140} strokeWidth={12} />
        </div>
        <p className="text-4xl font-bold text-gray-900 dark:text-white">
          {results.correct}{' '}
          <span className="text-gray-400 text-2xl font-normal">/ {results.total}</span>
        </p>
        <p className="text-gray-500 mt-1 mb-4">正解数</p>
        <div className={`inline-block px-6 py-2 rounded-full text-lg font-bold ${
          results.passed
            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
        }`}>
          {results.passed ? '合格ライン達成！' : 'もう少し頑張ろう'}
        </div>
      </div>

      <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-3">トピック別スコア</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {Object.entries(results.byTopic).map(([topicId, { correct, total }]) => {
          const topic = TOPIC_MAP[topicId];
          const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
          return (
            <div key={topicId} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 flex items-center gap-3">
              <span className="text-2xl">{topic?.icon ?? '📚'}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{topic?.titleJa ?? topicId}</p>
                <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full mt-1 overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </div>
              <span className="text-sm font-bold text-gray-700 dark:text-gray-300 flex-shrink-0">{correct}/{total}</span>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 justify-center">
        <Link href="/mock-exam"><Button variant="primary">もう一度受験する</Button></Link>
        <Link href="/"><Button variant="secondary">ダッシュボードへ</Button></Link>
      </div>
    </div>
  );
}
