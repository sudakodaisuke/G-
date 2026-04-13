import Link from 'next/link';
import { Topic, TopicProgress } from '@/types';
import { ProgressRing } from '@/components/ui/ProgressRing';

interface TopicCardProps {
  topic: Topic;
  progress?: TopicProgress;
}

export function TopicCard({ topic, progress }: TopicCardProps) {
  const lastAttempt = progress?.quizAttempts?.[progress.quizAttempts.length - 1];
  const quizPct = lastAttempt ? lastAttempt.score : 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-0.5">
            Topic {String(topic.order).padStart(2, '0')}
          </p>
          <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight truncate">
            {topic.titleJa}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{topic.description}</p>
        </div>
        <div className="text-2xl flex-shrink-0">{topic.icon}</div>
      </div>

      <div className="flex items-center justify-between mb-4">
        {progress?.studyCompleted && (
          <span className="inline-flex items-center gap-1 text-xs text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full font-medium">
            学習済み
          </span>
        )}
        {quizPct > 0 && (
          <span className="ml-auto flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            クイズ {quizPct}%
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <Link href={`/study/${topic.id}`} className="bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/40 rounded-lg py-2 px-1 transition-colors">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-300">学習</p>
        </Link>
        <Link href={`/quiz/${topic.id}`} className="bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/40 rounded-lg py-2 px-1 transition-colors">
          <p className="text-xs font-medium text-purple-700 dark:text-purple-300">クイズ</p>
        </Link>
        <Link href={`/flashcards/${topic.id}`} className="bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/40 rounded-lg py-2 px-1 transition-colors">
          <p className="text-xs font-medium text-orange-700 dark:text-orange-300">暗記</p>
        </Link>
      </div>
    </div>
  );
}
