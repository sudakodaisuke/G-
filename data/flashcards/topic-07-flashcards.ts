import { Flashcard } from '@/types';
export const topic07Flashcards: Flashcard[] = [
  { id: 'fc-07-001', topicId: 'topic-07', tags: ['NLP'], front: 'ChatGPTはどうやって人間らしい会話ができるようになったか？', back: 'GPT-3.5にRLHF（人間フィードバックからの強化学習）を適用。人間評価者が回答をランク付け→報酬モデル学習→PPOで強化学習。有害回答を減らし有用回答を引き出す。' },
  { id: 'fc-07-002', topicId: 'topic-07', tags: ['NLP'], front: 'LLM（大規模言語モデル）のハルシネーションとは？', back: '事実ではない情報を自信を持って生成する現象。LLMは確率的に次トークンを予測するため「もっともらしいが誤った」情報を生成しやすい。RAGや事実確認で対策。' },
  { id: 'fc-07-003', topicId: 'topic-07', tags: ['画像'], front: 'YOLO・SSD・Faster R-CNNの特徴比較は？', back: 'YOLO：1段階・最高速・リアルタイム向け。SSD：1段階・高速・高精度バランス。Faster R-CNN：2段階・最高精度・低速。用途に応じて使い分ける。' },
  { id: 'fc-07-004', topicId: 'topic-07', tags: ['生成AI'], front: 'Stable Diffusionが使う潜在拡散モデルとは？', back: '拡散モデルをピクセル空間ではなく潜在空間（VAEのエンコーダで圧縮）で行う手法。計算効率が高い。テキストからの制御にはCLIPのテキストエンコーダを使用。' },
  { id: 'fc-07-005', topicId: 'topic-07', tags: ['強化学習'], front: 'AlphaGoZeroとAlphaGoの違いは？', back: 'AlphaGo：人間の棋譜から学習。AlphaGoZero：棋譜なし・完全自己対戦のみ。AlphaGoZeroはAlphaGoを100対0で圧倒。人間知識不要の強化学習の威力を示した。' },
  { id: 'fc-07-006', topicId: 'topic-07', tags: ['NLP'], front: 'RAG（検索拡張生成）とは？利点は？', back: 'LLMの回答生成に外部データベースの検索を組み合わせる手法。利点：最新情報の反映・専門知識の活用・ハルシネーション削減・知識の根拠を示せる。' },
  { id: 'fc-07-007', topicId: 'topic-07', tags: ['音声'], front: 'Whisperの特徴は？', back: 'OpenAIが2022年公開。Transformerベース。68万時間の多言語音声で学習。多言語・多タスク（認識・翻訳・言語識別）対応。オープンソース。高精度。' },
  { id: 'fc-07-008', topicId: 'topic-07', tags: ['科学'], front: 'AlphaFoldが解決した問題は？', back: 'タンパク質フォールディング問題（アミノ酸配列→3D構造の予測）。50年来の難問。2020年CASP14で圧倒的精度。DeepMindが開発。創薬・医療研究に革命。' },
  { id: 'fc-07-009', topicId: 'topic-07', tags: ['NLP'], front: 'Word2Vecで実現できることは？', back: '単語を意味的なベクトルで表現。king-man+woman≈queen のような意味的演算が可能。コサイン類似度で単語の類似性を測定。2013年Googleが発表。' },
  { id: 'fc-07-010', topicId: 'topic-07', tags: ['推薦'], front: '協調フィルタリングとコンテンツベースフィルタリングの違いは？', back: '協調フィルタリング：似たユーザーの行動に基づいて推薦（Amazonの「この商品を買った人は...」）。コンテンツベース：アイテムの属性の類似性に基づいて推薦。' },
  { id: 'fc-07-011', topicId: 'topic-07', tags: ['画像'], front: 'セマンティックセグメンテーションとは？', back: '画像の各ピクセルにクラスラベルを付与するタスク。「道路・歩道・建物・人・車」等をピクセル単位で分類。自動運転に重要。U-Net・DeepLabが代表的手法。' },
  { id: 'fc-07-012', topicId: 'topic-07', tags: ['生成AI'], front: '生成AIの主なモダリティと代表モデルは？', back: 'テキスト：ChatGPT・Claude・Gemini。画像：Stable Diffusion・DALL-E・Midjourney。音声：Whisper・VALL-E。動画：Sora（OpenAI、2024年）。' },
  { id: 'fc-07-013', topicId: 'topic-07', tags: ['NLP'], front: 'GPT-3のfew-shot learningとは？', back: 'プロンプトに数例の例示を含めるだけで（重み更新なしに）新しいタスクを解く能力。GPT-3で初めて大規模に実証。ファインチューニング不要のin-context learning。' },
  { id: 'fc-07-014', topicId: 'topic-07', tags: ['強化学習'], front: 'DQNとは？', back: 'Deep Q-Network。CNNでゲーム画面からQ値を学習する深層強化学習。エクスペリエンスリプレイ＋ターゲットネットワークで安定化。多くのAtariゲームで人間超え。' },
  { id: 'fc-07-015', topicId: 'topic-07', tags: ['軽量化'], front: 'モデル圧縮の3つの主な手法は？', back: '①知識蒸留（大モデルの知識を小モデルに転移）②量子化（32bit→8bit等に精度を落とす）③プルーニング（重要度の低い重みを削除）。エッジデプロイに重要。' },
];
