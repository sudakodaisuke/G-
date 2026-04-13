import { Button } from '@/components/ui/Button';
import { ProgressRing } from '@/components/ui/ProgressRing';

interface QuizResultsProps {
  score: number;
  total: number;
  percentage: number;
  byDifficulty: Record<string, { correct: number; total: number }>;
  onRetry: () => void;
  topicTitle: string;
}

export function QuizResults({ score, total, percentage, byDifficulty, onRetry, topicTitle }: QuizResultsProps) {
  const difficultyLabels: Record<string, string> = {
    basic: '基礎', standard: '標準', advanced: '応用'
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">クイズ完了！</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-6">{topicTitle}</p>

      <div className="flex justify-center mb-6">
        <ProgressRing percentage={percentage} size={120} strokeWidth={10} />
      </div>

      <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
        {score} <span className="text-gray-400 text-xl font-normal">/ {total}</span>
      </p>
      <p className="text-gray-500 dark:text-gray-400 mb-8">正解数</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {Object.entries(byDifficulty).map(([diff, { correct, total: t }]) => (
          t > 0 && (
            <div key={diff} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-3">
              <p className="text-sm text-gray-500 dark:text-gray-400">{difficultyLabels[diff]}</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{correct}/{t}</p>
            </div>
          )
        ))}
      </div>

      <div className="flex gap-3 justify-center">
        <Button onClick={onRetry} variant="primary" size="lg">
          もう一度
        </Button>
      </div>
    </div>
  );
}
