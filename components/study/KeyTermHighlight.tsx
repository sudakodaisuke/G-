import { Tooltip } from '@/components/ui/Tooltip';

interface KeyTermHighlightProps {
  term: string;
  definition: string;
}

export function KeyTermHighlight({ term, definition }: KeyTermHighlightProps) {
  return (
    <Tooltip content={definition}>
      <span className="border-b-2 border-indigo-400 text-indigo-700 dark:text-indigo-300 cursor-help font-medium">
        {term}
      </span>
    </Tooltip>
  );
}
