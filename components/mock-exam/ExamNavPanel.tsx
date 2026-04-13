'use client';
import { cn } from '@/lib/utils';

interface ExamNavPanelProps {
  total: number;
  currentIndex: number;
  answeredIds: boolean[];
  flaggedIndices: Set<number>;
  onGoTo: (index: number) => void;
}

export function ExamNavPanel({ total, currentIndex, answeredIds, flaggedIndices, onGoTo }: ExamNavPanelProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
      <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">問題一覧</p>
      <div className="grid grid-cols-9 gap-1.5">
        {Array.from({ length: total }, (_, i) => (
          <button
            key={i}
            onClick={() => onGoTo(i)}
            className={cn(
              'w-8 h-8 rounded text-xs font-medium transition-colors',
              {
                'ring-2 ring-indigo-500 ring-offset-1': i === currentIndex,
                'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300': answeredIds[i] && !flaggedIndices.has(i),
                'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300': flaggedIndices.has(i),
                'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400': !answeredIds[i] && !flaggedIndices.has(i),
              }
            )}
          >
            {i + 1}
          </button>
        ))}
      </div>
      <div className="mt-3 flex gap-3 text-xs text-gray-500 dark:text-gray-400 flex-wrap">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-200 inline-block" />回答済み</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-yellow-200 inline-block" />フラグ</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-gray-200 inline-block" />未回答</span>
      </div>
    </div>
  );
}
