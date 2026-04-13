import { Flashcard } from '@/types';
export const topic01Flashcards: Flashcard[] = [
  { id: 'fc-01-001', topicId: 'topic-01', tags: ['基本用語'], front: 'AGI（汎用人工知能）とは？', back: '人間と同等以上の汎用的な知的能力を持つAI。あらゆる知的タスクをこなせる。現時点では未実現。SF・研究目標の域を出ない。', frontHint: 'Artificial General Intelligence' },
  { id: 'fc-01-002', topicId: 'topic-01', tags: ['基本用語'], front: '特化型AI（弱いAI）とは？', back: '特定のタスクにのみ対応したAI。現在実用化されている全てのAIがこれ。AlphaGo・ChatGPT・画像認識AIも全て弱いAI。' },
  { id: 'fc-01-003', topicId: 'topic-01', tags: ['歴史'], front: 'ダートマス会議（1956年）の意義は？', back: 'John McCarthyが「Artificial Intelligence（人工知能）」という言葉を初めて使った会議。AI研究の出発点。参加者：Shannon・Minsky等。' },
  { id: 'fc-01-004', topicId: 'topic-01', tags: ['基本用語'], front: 'チューリングテストとは？', back: '人間の審査員がAIと人間を会話から区別できない場合、AIに知性があると判断する評価方法。1950年にAlan Turingが提案。' },
  { id: 'fc-01-005', topicId: 'topic-01', tags: ['AI分類'], front: 'AIと機械学習とディープラーニングの包含関係は？', back: 'AI ⊃ 機械学習 ⊃ ディープラーニング（深層学習）。ディープラーニングは機械学習の一手法、機械学習はAIの一分野。' },
  { id: 'fc-01-006', topicId: 'topic-01', tags: ['基本用語'], front: 'AIの定義は一意に定まっているか？', back: '定まっていない。「知能」の定義自体が哲学的に難しいため、AIの定義も研究者によって異なる。G検定頻出ポイント。' },
  { id: 'fc-01-007', topicId: 'topic-01', tags: ['AI分類'], front: 'ルールベースAIと機械学習の違いは？', back: 'ルールベースAI：専門家が手動でIF-THENルールを記述して動作。機械学習：データからコンピュータが自動的にパターン（ルール）を学習。' },
  { id: 'fc-01-008', topicId: 'topic-01', tags: ['人物'], front: 'John McCarthyの主な業績は？', back: '1956年ダートマス会議の主催者で「AI」という言葉の命名者。LISP言語の開発者。チューリング賞（1971年）受賞。' },
  { id: 'fc-01-009', topicId: 'topic-01', tags: ['哲学'], front: '強いAI vs 弱いAI（Searleの分類）は？', back: '強いAI：本当に意識・理解・感情を持つAI（未実現）。弱いAI：知的行動をシミュレートするが意識はないAI（現在の全AI）。' },
  { id: 'fc-01-010', topicId: 'topic-01', tags: ['概念'], front: '技術的特異点（シンギュラリティ）とは？', back: 'AIが人間の知性を超えて自律的に自己改善を繰り返すことで技術発展が加速度的になる仮説上の時点。Ray Kurzweilが主張。' },
  { id: 'fc-01-011', topicId: 'topic-01', tags: ['人物'], front: 'Alan Turingの主な業績は？', back: '1950年「計算機械と知性」論文でチューリングテストを提案。コンピュータ科学の父。チューリング賞はコンピュータ科学のノーベル賞。' },
  { id: 'fc-01-012', topicId: 'topic-01', tags: ['基本用語'], front: 'エキスパートシステムとは？', back: '専門家の知識をIF-THENルールで記述し、推論エンジンで問題を解くルールベースAI。第2次ブームの主役。知識獲得ボトルネックが課題。' },
  { id: 'fc-01-013', topicId: 'topic-01', tags: ['AI分類'], front: 'AGIと特化型AIどちらが現在実用化されているか？', back: '特化型AI（弱いAI）のみ。AGIは実現していない。ChatGPT・画像認識・自動運転など、現在の全AIは特定タスク専用。' },
  { id: 'fc-01-014', topicId: 'topic-01', tags: ['基本用語'], front: 'AIが分類・回帰以外に行う主要タスクは？', back: '生成（テキスト・画像・音声）、クラスタリング、強化学習（ゲーム・ロボット）、異常検知、推薦、翻訳、要約など多岐にわたる。' },
  { id: 'fc-01-015', topicId: 'topic-01', tags: ['歴史'], front: 'AIに3つのブームがある。それぞれの時期とキーワードは？', back: '第1次（1950-60年代）：探索・推論。第2次（1980-90年代）：エキスパートシステム。第3次（2012年〜）：ディープラーニング。' },
];
