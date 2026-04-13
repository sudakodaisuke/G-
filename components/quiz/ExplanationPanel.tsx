import { Question } from '@/types';
import { Badge } from '@/components/ui/Badge';

interface ExplanationPanelProps {
  question: Question;
  selectedChoiceId: string;
  isCorrect: boolean;
}

export function ExplanationPanel({ question, selectedChoiceId, isCorrect }: ExplanationPanelProps) {
  const correctChoice = question.choices.find(c => c.id === question.correctChoiceId);
  const selectedChoice = question.choices.find(c => c.id === selectedChoiceId);

  return (
    <div className={`mt-4 p-4 rounded-xl border-2 ${isCorrect ? 'border-green-300 bg-green-50 dark:bg-green-900/20' : 'border-red-300 bg-red-50 dark:bg-red-900/20'}`}>
      <div className="flex items-center gap-2 mb-3">
        <span className={`text-xl ${isCorrect ? '' : ''}`}>{isCorrect ? '✓' : '✗'}</span>
        <span className={`font-bold text-lg ${isCorrect ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
          {isCorrect ? '正解！' : '不正解'}
        </span>
        {!isCorrect && (
          <span className="text-sm text-gray-600 dark:text-gray-400">
            正解：{correctChoice?.text}
          </span>
        )}
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">解説</p>
        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{question.explanation}</p>
      </div>
      <div className="mt-2 flex gap-2 flex-wrap">
        {question.tags.map(tag => (
          <Badge key={tag} variant="info">{tag}</Badge>
        ))}
        <Badge variant={question.difficulty === 'basic' ? 'success' : question.difficulty === 'standard' ? 'warning' : 'danger'}>
          {question.difficulty === 'basic' ? '基礎' : question.difficulty === 'standard' ? '標準' : '応用'}
        </Badge>
      </div>
    </div>
  );
}
