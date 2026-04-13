'use client';
import { use, useEffect } from 'react';
import { notFound } from 'next/navigation';
import { TOPIC_MAP } from '@/data/topics';
import { FLASHCARDS_BY_TOPIC } from '@/data/flashcards';
import { useFlashcardSession } from '@/hooks/useFlashcardSession';
import { FlashCardDeck } from '@/components/flashcard/FlashCardDeck';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function FlashcardsPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = use(params);
  const topic = TOPIC_MAP[topicId];
  const cards = FLASHCARDS_BY_TOPIC[topicId] ?? [];

  if (!topic) notFound();

  const session = useFlashcardSession(cards);

  if (session.deck.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 text-center">
        <span className="text-5xl mb-4 block">{topic.icon}</span>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{topic.titleJa}</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-2">暗記カードモード</p>
        <p className="text-gray-500 dark:text-gray-400 mb-8">{cards.length}枚 · フリップカード</p>
        <div className="flex gap-3 justify-center">
          <Link href="/flashcards"><Button variant="secondary">戻る</Button></Link>
          <Button onClick={session.start} variant="primary" size="lg">スタート</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <Link href="/flashcards" className="text-sm text-gray-500 hover:text-indigo-600 dark:hover:text-indigo-400">
          ← 戻る
        </Link>
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{topic.titleJa}</span>
      </div>
      <FlashCardDeck
        currentCard={session.currentCard}
        currentIndex={session.currentIndex}
        total={session.total}
        flipped={session.flipped}
        known={session.known}
        unknown={session.unknown}
        finished={session.finished}
        onFlip={session.flip}
        onKnown={session.markKnown}
        onUnknown={session.markUnknown}
        onRestart={session.restart}
      />
    </div>
  );
}
