import { ProgressRing } from '@/components/ui/ProgressRing';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

interface StatsOverviewProps {
  studiedTopics: number;
  totalTopics: number;
  overallQuizScore: number;
  totalQuizAnswered: number;
  streak: number;
  examsTaken: number;
}

export function StatsOverview({ studiedTopics, totalTopics, overallQuizScore, totalQuizAnswered, streak, examsTaken }: StatsOverviewProps) {
  const studyPct = totalTopics > 0 ? Math.round((studiedTopics / totalTopics) * 100) : 0;

  return (
    <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white mb-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-xl font-bold mb-1">G検定 学習ダッシュボード</h2>
          <p className="text-indigo-200 text-sm">全範囲を網羅して合格を目指そう！</p>
        </div>
        <Link href="/mock-exam">
          <Button variant="secondary" size="md">
            模擬試験を受ける
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        <div className="bg-white/20 rounded-xl p-4 text-center">
          <div className="flex justify-center mb-2">
            <ProgressRing percentage={studyPct} size={64} strokeWidth={6} />
          </div>
          <p className="text-xs text-indigo-200">学習進捗</p>
          <p className="text-sm font-bold">{studiedTopics}/{totalTopics} トピック</p>
        </div>
        <div className="bg-white/20 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold">{totalQuizAnswered}</p>
          <p className="text-xs text-indigo-200 mt-1">クイズ回答数</p>
        </div>
        <div className="bg-white/20 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold">{streak}</p>
          <p className="text-xs text-indigo-200 mt-1">連続学習日数</p>
        </div>
        <div className="bg-white/20 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold">{examsTaken}</p>
          <p className="text-xs text-indigo-200 mt-1">模擬試験回数</p>
        </div>
      </div>
    </div>
  );
}
