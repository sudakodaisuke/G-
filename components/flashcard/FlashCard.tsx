'use client';
import { Flashcard } from '@/types';
import { Badge } from '@/components/ui/Badge';

interface FlashCardProps {
  card: Flashcard;
  flipped: boolean;
  onClick: () => void;
}

export function FlashCard({ card, flipped, onClick }: FlashCardProps) {
  return (
    <div
      className="w-full cursor-pointer"
      style={{ perspective: '1000px', height: '300px' }}
      onClick={onClick}
    >
      <div
        className="relative w-full h-full transition-transform duration-500"
        style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0)' }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 bg-white dark:bg-gray-800 rounded-2xl shadow-md border-2 border-indigo-200 dark:border-indigo-700 flex flex-col items-center justify-center p-8"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <p className="text-xs font-medium text-indigo-400 uppercase tracking-wider mb-4">問い</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white text-center leading-relaxed">
            {card.front}
          </p>
          {card.frontHint && (
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 italic">{card.frontHint}</p>
          )}
          <p className="mt-6 text-sm text-gray-400">タップして答えを見る</p>
          <div className="absolute bottom-4 left-4 flex gap-1 flex-wrap">
            {card.tags?.map(tag => <Badge key={tag} variant="info">{tag}</Badge>)}
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 bg-indigo-600 dark:bg-indigo-700 rounded-2xl shadow-md flex flex-col items-center justify-center p-8"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <p className="text-xs font-medium text-indigo-200 uppercase tracking-wider mb-4">答え</p>
          <p className="text-lg text-white text-center leading-relaxed">
            {card.back}
          </p>
        </div>
      </div>
    </div>
  );
}
