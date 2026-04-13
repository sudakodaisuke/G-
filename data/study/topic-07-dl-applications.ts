import { StudyContent } from '@/types';

export const topic07Content: StudyContent = {
  topicId: 'topic-07',
  summary: [
    '画像認識：CNNが物体検出（YOLO・SSD）・セグメンテーションに活用',
    'NLP：BERT・GPT・ChatGPTなどLLMが自然言語処理を革新',
    '音声認識：CTC損失・エンドツーエンドモデルでWhisperが高精度を実現',
    '強化学習応用：AlphaGo/AlphaZero、DQN、自動運転への応用',
    '生成AI：Stable Diffusion、ChatGPT、マルチモーダルAI',
  ],
  keyTerms: [
    {
      term: '物体検出',
      definition: '画像内の物体の位置（バウンディングボックス）とクラスを同時に予測するタスク。',
    },
    {
      term: 'BERT',
      definition: 'Bidirectional Encoder Representations from Transformers。Googleが2018年に発表。双方向のTransformerエンコーダで事前学習。',
    },
    {
      term: 'GPT',
      definition: 'Generative Pre-trained Transformer。OpenAIが開発。自己回帰的なテキスト生成に特化。ChatGPTの基盤。',
    },
    {
      term: 'LLM',
      termJa: '大規模言語モデル',
      definition: '大量のテキストデータで学習した大規模なTransformerモデル。GPT、BERT、LLaMA等。',
    },
    {
      term: 'Stable Diffusion',
      definition: '拡散モデルを使った画像生成AI。テキストから画像を生成できる。オープンソースで広く普及。',
    },
    {
      term: '拡散モデル',
      definition: 'データにノイズを段階的に加え（拡散過程）、その逆過程（ノイズ除去）を学習して生成を行うモデル。',
    },
  ],
  sections: [
    {
      id: 'image-recognition',
      title: '画像認識・物体検出',
      blocks: [
        {
          type: 'paragraph',
          text: '画像認識はディープラーニングが最初に大きな成果を上げた分野です。現在は人間の精度を超えています。',
        },
        {
          type: 'table',
          rows: [
            ['タスク', '内容', '主な手法'],
            ['画像分類', '画像全体のクラスを予測', 'ResNet, VGG, EfficientNet'],
            ['物体検出', '物体の位置+クラスを予測', 'YOLO, SSD, Faster R-CNN'],
            ['セマンティックセグメンテーション', 'ピクセル単位でクラス分類', 'U-Net, DeepLab'],
            ['インスタンスセグメンテーション', '物体ごとのピクセル領域を検出', 'Mask R-CNN'],
          ],
          caption: '表：画像認識の主なタスク',
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'YOLO（You Only Look Once）：画像全体を一度の順伝播で物体検出を行う高速手法。リアルタイム検出に適している。',
        },
      ],
    },
    {
      id: 'nlp',
      title: '自然言語処理（NLP）',
      blocks: [
        {
          type: 'paragraph',
          text: '自然言語処理はTransformerの登場で革命的な変化を遂げました。',
        },
        {
          type: 'table',
          rows: [
            ['モデル', '発表', '特徴'],
            ['Word2Vec', '2013年', '単語の分散表現。意味的な類似性を学習'],
            ['BERT', '2018年', '双方向Transformer。穴埋めタスクで事前学習'],
            ['GPT-2', '2019年', '次の単語予測で事前学習。高品質なテキスト生成'],
            ['GPT-3', '2020年', '1750億パラメータ。few-shotで様々なタスクを解く'],
            ['ChatGPT', '2022年', 'GPT-3.5にRLHF（人間フィードバック）で会話調整'],
            ['GPT-4', '2023年', 'マルチモーダル対応。高度な推論能力'],
          ],
          caption: '表：NLPモデルの発展',
        },
        {
          type: 'callout',
          variant: 'important',
          text: 'RLHF（Reinforcement Learning from Human Feedback）：人間のフィードバックを報酬として強化学習でLLMを調整する手法。ChatGPTの開発で用いられ、有害な出力を減らして有用な応答を引き出す。',
        },
        {
          type: 'paragraph',
          text: 'RAG（Retrieval-Augmented Generation）：LLMの回答生成を外部データベースの検索と組み合わせる手法。最新情報や専門的な知識を含む回答が可能になる。',
        },
      ],
    },
    {
      id: 'speech-recognition',
      title: '音声認識',
      blocks: [
        {
          type: 'paragraph',
          text: '音声認識はCTCやAttention機構を使ったエンドツーエンドモデルが主流になっています。',
        },
        {
          type: 'list',
          items: [
            'CTC（Connectionist Temporal Classification）：音声フレームと文字の対応を動的計画法で学習',
            'DeepSpeech（Baidu）：CTC＋RNNの音声認識モデル',
            'Whisper（OpenAI）：Transformerベースで多言語・多タスク対応の高精度音声認識',
          ],
        },
        {
          type: 'paragraph',
          text: '音声合成（TTS: Text-to-Speech）では、WaveNet・Tacotron・VALL-Eなどが自然な音声を生成します。',
        },
      ],
    },
    {
      id: 'rl-applications',
      title: '強化学習の応用',
      blocks: [
        {
          type: 'table',
          rows: [
            ['応用', '内容', '手法'],
            ['AlphaGo', '囲碁でプロ棋士を超えた（2016年）', 'モンテカルロ木探索+深層強化学習'],
            ['AlphaZero', '自己対戦のみでチェス・将棋・囲碁を制覇', '人間の知識不要の強化学習'],
            ['DQN', 'Atariゲームを人間以上にプレイ', 'Q学習+CNN'],
            ['自動運転', '走行環境での意思決定', '模倣学習+強化学習'],
          ],
          caption: '表：強化学習の主な応用',
        },
      ],
    },
    {
      id: 'generative-ai',
      title: '生成AI',
      blocks: [
        {
          type: 'paragraph',
          text: '2022年以降、生成AIが急速に普及しました。',
        },
        {
          type: 'table',
          rows: [
            ['モダリティ', '代表的なモデル', '生成手法'],
            ['テキスト', 'ChatGPT, Claude, Gemini', 'Transformer自己回帰'],
            ['画像', 'Stable Diffusion, DALL-E, Midjourney', '拡散モデル'],
            ['音声', 'Whisper, VALL-E', '自己回帰/拡散'],
            ['動画', 'Sora（OpenAI）', '拡散モデル+Transformer'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          text: '拡散モデル（Diffusion Model）：データに段階的にノイズを加える「拡散過程」と、ノイズから元のデータを復元する「逆拡散過程」を学習。現在の画像生成AIの主流手法。',
        },
        {
          type: 'paragraph',
          text: 'マルチモーダルAI：テキスト・画像・音声など複数のモダリティを統合して処理できるAI。GPT-4V（テキスト+画像）、Geminiなどが代表例。',
        },
      ],
    },
  ],
};
