import { StudyContent } from '@/types';

export const topic01Content: StudyContent = {
  topicId: 'topic-01',
  summary: [
    'AIは「人間の知的活動をコンピュータで模倣する技術」と広義に定義される',
    '現在のAIは全て特化型AI（弱いAI）であり、AGIは実現していない',
    'AIの定義は研究者によって異なり、G検定でも「定義が一意でない」ことが問われる',
    'AIはルールベースと機械学習ベースに大別できる',
    'チューリングテストはAIの知性を評価する古典的な方法論',
  ],
  keyTerms: [
    {
      term: 'AGI',
      termJa: '汎用人工知能',
      definition: '人間と同等以上の汎用的な知的能力を持つ仮想的なAI。現時点では未実現。',
      relatedTerms: ['特化型AI', 'チューリングテスト'],
    },
    {
      term: '特化型AI',
      termJa: '特化型人工知能（弱いAI）',
      definition: '特定タスクにのみ特化したAI。現在実用化されているほぼ全てのAI。',
    },
    {
      term: 'チューリングテスト',
      definition: 'Alan Turingが提案した、機械が人間と区別できない会話をできるかどうかで知性を評価する試験。',
    },
    {
      term: 'ダートマス会議',
      definition: '1956年、John McCarthyが「人工知能」という言葉を初めて使った会議。AI研究の出発点。',
    },
  ],
  sections: [
    {
      id: 'definition',
      title: '人工知能の定義',
      blocks: [
        {
          type: 'paragraph',
          text: '人工知能（AI: Artificial Intelligence）とは、人間が行う知的な作業や思考をコンピュータに模倣させる技術・研究分野です。1956年のダートマス会議でJohn McCarthyによって命名されました。',
        },
        {
          type: 'callout',
          variant: 'important',
          text: 'G検定ポイント：AIの定義は研究者によって異なります。「知能の定義が難しいため、AIの定義も難しい」という点が問われます。',
        },
        {
          type: 'paragraph',
          text: 'AIの定義は一意ではなく、研究者によってさまざまです。例えば：',
        },
        {
          type: 'list',
          items: [
            '「人間の知的活動を模倣するシステム」（広義）',
            '「学習・推論・問題解決ができるシステム」',
            '「合理的なエージェント」（Stuart Russell/Peter Norvig）',
          ],
        },
      ],
    },
    {
      id: 'agi-vs-narrow',
      title: 'AGIと特化型AI',
      blocks: [
        {
          type: 'paragraph',
          text: 'AIは大きく「汎用人工知能（AGI）」と「特化型AI（弱いAI）」に分けられます。',
        },
        {
          type: 'table',
          rows: [
            ['比較項目', 'AGI（汎用AI）', '特化型AI（弱いAI）'],
            ['実現状況', '未実現', '実用化済み'],
            ['適用範囲', '全知的タスク', '特定タスクのみ'],
            ['例', '—', 'ChatGPT、AlphaGo、画像認識'],
          ],
          caption: '表：AGIと特化型AIの比較',
        },
        {
          type: 'paragraph',
          text: '現在のAIは全て特化型AIです。囲碁でトップ棋士を超えるAlphaGoも、囲碁以外のことは全くできません。',
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'G検定でよく問われる：「現在実用化されているAIは全て特化型AI（弱いAI）である」→ 正しい',
        },
      ],
    },
    {
      id: 'ai-classification',
      title: 'AIの分類',
      blocks: [
        {
          type: 'diagram',
          caption: 'AIの包含関係',
          lines: [
            '┌─────────────────────────────────────┐',
            '│  人工知能（AI）                        │',
            '│  ┌───────────────────────────────┐  │',
            '│  │  機械学習（Machine Learning）    │  │',
            '│  │  ┌─────────────────────────┐  │  │',
            '│  │  │  深層学習（Deep Learning） │  │  │',
            '│  │  └─────────────────────────┘  │  │',
            '│  └───────────────────────────────┘  │',
            '└─────────────────────────────────────┘',
          ],
        },
        {
          type: 'paragraph',
          text: 'AI > 機械学習 > 深層学習（ディープラーニング）という包含関係になっています。全ての機械学習はAIですが、全てのAIが機械学習ではありません。',
        },
        {
          type: 'list',
          items: [
            'ルールベースAI：専門家が作ったルールに従って動作（第1次・第2次ブーム時代の主流）',
            '機械学習：データからパターンを学習する',
            '深層学習：ニューラルネットワークを多層化した機械学習手法',
          ],
        },
      ],
    },
    {
      id: 'turing-test',
      title: 'チューリングテスト',
      blocks: [
        {
          type: 'paragraph',
          text: 'チューリングテストは1950年にAlan Turingが提案した、機械の知性を評価する方法です。人間の審査員が、画面越しに人間とコンピュータの両方と会話し、どちらがコンピュータかを判別できなければ、そのコンピュータは「知性がある」と判断されます。',
        },
        {
          type: 'callout',
          variant: 'note',
          text: '2014年、"Eugene Goostman"というプログラムが初めてチューリングテストを「通過した」と報告されました（ただし批判も多い）。',
        },
        {
          type: 'paragraph',
          text: 'チューリングテストへの批判として「中国語の部屋」（John Searle提案）があります。これはトピック03で詳しく学びます。',
        },
      ],
    },
    {
      id: 'ai-history-brief',
      title: 'AIの誕生と背景',
      blocks: [
        {
          type: 'paragraph',
          text: 'AIの概念は1950年代に登場しました。主要な出来事：',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '1950年：Alan Turingが「Computing Machinery and Intelligence」論文でチューリングテストを提案',
            '1956年：ダートマス会議。John McCarthyが「Artificial Intelligence」という言葉を初めて使用',
            '1960年代：第1次AIブーム（探索・推論）',
            '1980年代：第2次AIブーム（エキスパートシステム・知識表現）',
            '2012年〜：第3次AIブーム（ディープラーニング）',
          ],
        },
      ],
    },
  ],
};
