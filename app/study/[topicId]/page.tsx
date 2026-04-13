'use client';
import { use } from 'react';
import { notFound } from 'next/navigation';
import { TOPIC_MAP } from '@/data/topics';
import { STUDY_CONTENT_MAP } from '@/data/study';
import { StudyContent } from '@/components/study/StudyContent';
import { Button } from '@/components/ui/Button';
import { useProgress } from '@/hooks/useProgress';
import Link from 'next/link';

export default function StudyPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = use(params);
  const topic = TOPIC_MAP[topicId];
  const content = STUDY_CONTENT_MAP[topicId];
  const { markStudy, progress } = useProgress();

  if (!topic || !content) notFound();

  const isCompleted = progress.topics[topicId]?.studyCompleted;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
        <Link href="/study" className="hover:text-indigo-600">学習</Link>
        <span>/</span>
        <span>{topic.titleJa}</span>
      </div>

      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-3xl">{topic.icon}</span>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{topic.titleJa}</h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{topic.description}</p>
        </div>
        <div className="flex flex-col gap-2 items-end flex-shrink-0">
          {!isCompleted && (
            <Button onClick={() => markStudy(topicId)} variant="primary" size="sm">
              学習完了にする
            </Button>
          )}
          {isCompleted && (
            <span className="text-xs text-green-600 dark:text-green-400 font-medium bg-green-100 dark:bg-green-900/30 px-3 py-1 rounded-full">学習済み</span>
          )}
          <Link href={`/quiz/${topicId}`}>
            <Button variant="secondary" size="sm">クイズに挑戦</Button>
          </Link>
        </div>
      </div>

      {content.summary && content.summary.length > 0 && (
        <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-700 rounded-xl p-4 mb-6">
          <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 mb-2">このトピックで学ぶこと</p>
          <ul className="list-disc list-inside space-y-1">
            {content.summary.map((s, i) => (
              <li key={i} className="text-sm text-indigo-600 dark:text-indigo-400">{s}</li>
            ))}
          </ul>
        </div>
      )}

      <StudyContent sections={content.sections} keyTerms={content.keyTerms} />

      <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 flex gap-3">
        <Button onClick={() => markStudy(topicId)} variant={isCompleted ? 'secondary' : 'primary'}>
          {isCompleted ? '学習済み' : '学習完了にする'}
        </Button>
        <Link href={`/quiz/${topicId}`}>
          <Button variant="secondary">クイズに挑戦する</Button>
        </Link>
        <Link href={`/flashcards/${topicId}`}>
          <Button variant="ghost">暗記カード</Button>
        </Link>
      </div>
    </div>
  );
}
