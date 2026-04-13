import { Question } from '@/types';
import { ChoiceButton } from './ChoiceButton';
import { ExplanationPanel } from './ExplanationPanel';
import { Button } from '@/components/ui/Button';

interface QuizCardProps {
  question: Question;
  questionNumber: number;
  total: number;
  selectedChoiceId: string | null;
  showExplanation: boolean;
  onAnswer: (choiceId: string) => void;
  onNext: () => void;
  isLast: boolean;
}

export function QuizCard({
  question, questionNumber, total, selectedChoiceId,
  showExplanation, onAnswer, onNext, isLast
}: QuizCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
          問題 {questionNumber} / {total}
        </span>
        <div className="h-2 flex-1 mx-4 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-indigo-500 rounded-full transition-all duration-300"
            style={{ width: `${(questionNumber / total) * 100}%` }}
          />
        </div>
      </div>

      <p className="text-lg font-medium text-gray-900 dark:text-white mb-6 leading-relaxed">
        {question.text}
      </p>

      <div className="space-y-3">
        {question.choices.map(choice => {
          let correct: boolean | null = null;
          if (showExplanation) {
            if (choice.id === question.correctChoiceId) correct = true;
            else if (choice.id === selectedChoiceId) correct = false;
          }
          return (
            <ChoiceButton
              key={choice.id}
              choiceId={choice.id}
              text={choice.text}
              selected={choice.id === selectedChoiceId}
              correct={correct}
              disabled={showExplanation}
              onClick={() => onAnswer(choice.id)}
            />
          );
        })}
      </div>

      {showExplanation && selectedChoiceId && (
        <ExplanationPanel
          question={question}
          selectedChoiceId={selectedChoiceId}
          isCorrect={selectedChoiceId === question.correctChoiceId}
        />
      )}

      {showExplanation && (
        <div className="mt-4 flex justify-end">
          <Button onClick={onNext} size="md">
            {isLast ? '結果を見る' : '次の問題'}
          </Button>
        </div>
      )}
    </div>
  );
}
