'use client';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { useProgress } from '@/hooks/useProgress';

export default function MockExamStartPage() {
  const router = useRouter();
  const { progress } = useProgress();
  const examsTaken = progress.mockExams.length;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
      <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-8 text-center shadow-sm">
        <div className="text-6xl mb-4">📝</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">G検定 模擬試験</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          本番と同じ形式でチャレンジしよう
        </p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">90問</p>
            <p className="text-xs text-gray-500 mt-1">問題数</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">3時間</p>
            <p className="text-xs text-gray-500 mt-1">制限時間</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">70%</p>
            <p className="text-xs text-gray-500 mt-1">合格ライン目安</p>
          </div>
        </div>

        {examsTaken > 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            これまでの受験回数: {examsTaken}回
          </p>
        )}

        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-xl p-4 mb-6 text-left">
          <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-200 mb-1">注意事項</p>
          <ul className="text-sm text-yellow-700 dark:text-yellow-300 space-y-1 list-disc list-inside">
            <li>各トピックから9問ずつ、計90問がランダムに出題されます</li>
            <li>問題番号のジャンプ・フラグ機能があります</li>
            <li>時間切れになると自動提出されます</li>
            <li>試験中はページを離れないでください</li>
          </ul>
        </div>

        <Button onClick={() => router.push('/mock-exam/session')} variant="primary" size="lg" className="w-full">
          試験を開始する
        </Button>
      </div>
    </div>
  );
}
