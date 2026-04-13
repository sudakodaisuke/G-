'use client';
import { Flashcard } from '@/types';
import { FlashCard } from './FlashCard';
import { Button } from '@/components/ui/Button';

interface FlashCardDeckProps {
  currentCard: Flashcard | null;
  currentIndex: number;
  total: number;
  flipped: boolean;
  known: string[];
  unknown: string[];
  finished: boolean;
  onFlip: () => void;
  onKnown: () => void;
  onUnknown: () => void;
  onRestart: () => void;
}

export function FlashCardDeck({
  currentCard, currentIndex, total, flipped, known, unknown, finished,
  onFlip, onKnown, onUnknown, onRestart
}: FlashCardDeckProps) {
  if (finished) {
    const masteryPct = total > 0 ? Math.round((known.length / total) * 100) : 0;
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">{masteryPct >= 80 ? '🎉' : masteryPct >= 50 ? '📚' : '💪'}</div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">セッション完了！</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6">
          {known.length}/{total} 枚を「わかった」
        </p>
        <div className="flex gap-3 justify-center">
          <Button onClick={onRestart} variant="primary">
            もう一度
          </Button>
        </div>
      </div>
    );
  }

  if (!currentCard) return null;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4 text-sm text-gray-500 dark:text-gray-400">
        <span>{currentIndex + 1} / {total}</span>
        <span className="text-green-600 dark:text-green-400">✓ {known.length}</span>
      </div>
      <div className="mb-4 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div className="h-full bg-indigo-500 rounded-full transition-all duration-300" style={{ width: `${((currentIndex) / total) * 100}%` }} />
      </div>

      <FlashCard card={currentCard} flipped={flipped} onClick={onFlip} />

      {flipped && (
        <div className="flex gap-4 mt-6 justify-center">
          <Button onClick={onUnknown} variant="secondary" size="lg" className="flex-1 max-w-[200px]">
            もう一度
          </Button>
          <Button onClick={onKnown} variant="success" size="lg" className="flex-1 max-w-[200px]">
            わかった
          </Button>
        </div>
      )}
      {!flipped && (
        <div className="flex justify-center mt-6">
          <Button onClick={onFlip} variant="primary" size="lg">
            答えを見る
          </Button>
        </div>
      )}
    </div>
  );
}
