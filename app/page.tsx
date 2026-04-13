'use client';
import { TOPICS } from '@/data/topics';
import { TopicCard } from '@/components/dashboard/TopicCard';
import { StatsOverview } from '@/components/dashboard/StatsOverview';
import { useProgress } from '@/hooks/useProgress';

export default function Dashboard() {
  const { progress, overallStats } = useProgress();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <StatsOverview
        studiedTopics={overallStats.studiedTopics}
        totalTopics={TOPICS.length}
        overallQuizScore={overallStats.overallQuizScore}
        totalQuizAnswered={overallStats.totalQuizAnswered}
        streak={progress.streak}
        examsTaken={progress.mockExams.length}
      />
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">トピック一覧</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {TOPICS.map(topic => (
          <TopicCard
            key={topic.id}
            topic={topic}
            progress={progress.topics[topic.id]}
          />
        ))}
      </div>
    </div>
  );
}
