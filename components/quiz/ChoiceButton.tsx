import { cn } from '@/lib/utils';

interface ChoiceButtonProps {
  choiceId: string;
  text: string;
  selected: boolean;
  correct: boolean | null; // null = not yet answered
  disabled: boolean;
  onClick: () => void;
}

export function ChoiceButton({ choiceId, text, selected, correct, disabled, onClick }: ChoiceButtonProps) {
  const label = choiceId.replace('choice-', '').toUpperCase();

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'w-full text-left px-4 py-3 rounded-lg border-2 transition-all flex items-start gap-3 text-sm font-medium',
        {
          // Not yet answered
          'border-gray-200 dark:border-gray-700 hover:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-gray-800 dark:text-gray-200': correct === null && !selected,
          'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200': correct === null && selected,
          // After answering
          'border-green-500 bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-200': correct === true,
          'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-200': correct === false && selected,
          'border-gray-200 dark:border-gray-700 opacity-50 text-gray-500 dark:text-gray-400': correct !== null && !selected && correct !== true,
        }
      )}
    >
      <span className={cn(
        'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold',
        {
          'border-gray-400 text-gray-600 dark:border-gray-500 dark:text-gray-400': correct === null && !selected,
          'border-indigo-500 bg-indigo-500 text-white': correct === null && selected,
          'border-green-500 bg-green-500 text-white': correct === true,
          'border-red-500 bg-red-500 text-white': correct === false && selected,
          'border-gray-300 text-gray-400': correct !== null && !selected && correct !== true,
        }
      )}>
        {label}
      </span>
      <span className="flex-1">{text}</span>
    </button>
  );
}
