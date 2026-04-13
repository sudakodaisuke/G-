'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ALL_QUESTIONS } from '@/data/questions';
import { useExamSession } from '@/hooks/useExamSession';
import { ExamTimer } from '@/components/mock-exam/ExamTimer';
import { ExamNavPanel } from '@/components/mock-exam/ExamNavPanel';
import { ChoiceButton } from '@/components/quiz/ChoiceButton';
import { Button } from '@/components/ui/Button';
import { useProgress } from '@/hooks/useProgress';

export default function ExamSessionPage() {
  const router = useRouter();
  const { saveExam } = useProgress();
  const session = useExamSession(ALL_QUESTIONS);

  useEffect(() => {
    session.startExam();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (session.status === 'submitted' && session.session) {
      saveExam(session.session);
      router.push(`/results/${encodeURIComponent(session.session.examId)}`);
    }
  }, [session.status]); // eslint-disable-line react-hooks/exhaustive-deps

  if (session.status === 'idle' || session.questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-gray-500 dark:text-gray-400">試験を準備中...</p>
      </div>
    );
  }

  const { currentQuestion, currentIndex, answers, flagged } = session;
  const answeredFlags = session.questions.map(q => answers[q.id] !== undefined);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
      {/* Header */}
      <div className="flex items-center justify-between bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 px-4 py-3 mb-4 shadow-sm">
        <div>
          <p className="text-xs text-gray-500">問題 {currentIndex + 1} / {session.questions.length}</p>
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
            回答済み: {session.answeredCount} / {session.questions.length}
          </p>
        </div>
        <ExamTimer seconds={session.timeRemaining} />
        <Button
          onClick={() => {
            if (confirm('試験を提出しますか？')) {
              session.submitExam();
            }
          }}
          variant="primary"
          size="sm"
        >
          提出する
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4">
        {/* Question */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-gray-500">問題 {currentIndex + 1}</span>
            <button
              onClick={session.toggleFlag}
              className={`text-sm px-3 py-1 rounded-lg border transition-colors ${
                flagged.has(currentIndex)
                  ? 'bg-yellow-100 border-yellow-400 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                  : 'border-gray-200 text-gray-500 hover:border-yellow-400 dark:border-gray-700'
              }`}
            >
              {flagged.has(currentIndex) ? '🚩 フラグ中' : '🏳 フラグ'}
            </button>
          </div>

          {currentQuestion && (
            <>
              <p className="text-base font-medium text-gray-900 dark:text-white mb-6 leading-relaxed">
                {currentQuestion.text}
              </p>
              <div className="space-y-3">
                {currentQuestion.choices.map(choice => (
                  <ChoiceButton
                    key={choice.id}
                    choiceId={choice.id}
                    text={choice.text}
                    selected={answers[currentQuestion.id] === choice.id}
                    correct={null}
                    disabled={false}
                    onClick={() => session.answer(choice.id)}
                  />
                ))}
              </div>
            </>
          )}

          <div className="flex justify-between mt-6">
            <Button
              onClick={() => session.goTo(Math.max(0, currentIndex - 1))}
              variant="secondary"
              size="sm"
              disabled={currentIndex === 0}
            >
              前へ
            </Button>
            <Button
              onClick={() => session.goTo(Math.min(session.questions.length - 1, currentIndex + 1))}
              variant="secondary"
              size="sm"
              disabled={currentIndex === session.questions.length - 1}
            >
              次へ
            </Button>
          </div>
        </div>

        {/* Nav panel */}
        <ExamNavPanel
          total={session.questions.length}
          currentIndex={currentIndex}
          answeredIds={answeredFlags}
          flaggedIndices={flagged}
          onGoTo={session.goTo}
        />
      </div>
    </div>
  );
}
