import Link from 'next/link';
import { TOPICS } from '@/data/topics';

export default function StudyIndex() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">学習モード</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6">トピックを選んで学習を開始しましょう。</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {TOPICS.map(topic => (
          <Link
            key={topic.id}
            href={`/study/${topic.id}`}
            className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow group"
          >
            <span className="text-3xl flex-shrink-0">{topic.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 font-medium mb-0.5">Topic {String(topic.order).padStart(2, '0')}</p>
              <p className="font-bold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{topic.titleJa}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{topic.description}</p>
              <p className="text-xs text-gray-400 mt-2">約{topic.estimatedReadMinutes}分</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
