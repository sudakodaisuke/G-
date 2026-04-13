import { StudyContent } from '@/types';

export const topic02Content: StudyContent = {
  topicId: 'topic-02',
  summary: [
    'AIには3つのブームがあり、それぞれ異なるアプローチで発展した',
    '第1次ブーム（1950〜60年代）：探索・推論。トイ・プロブレムの壁に直面',
    '第2次ブーム（1980〜90年代）：エキスパートシステム。知識獲得ボトルネック問題',
    '第3次ブーム（2012年〜）：ディープラーニング。ImageNetコンテストが転換点',
    'AlexNet（2012年）が画像認識精度を大幅に向上させ、現在のAIブームが始まった',
  ],
  keyTerms: [
    {
      term: 'エキスパートシステム',
      definition: '専門家の知識をルールとして記述し、推論エンジンで問題を解くAIシステム。第2次ブームの主役。',
      relatedTerms: ['知識ベース', '推論エンジン'],
    },
    {
      term: 'AlexNet',
      definition: '2012年のILSVRCでGeoffrey Hintonらが開発したCNN。エラー率を大幅改善し第3次ブームの引き金となった。',
    },
    {
      term: 'ImageNet',
      definition: '100万枚以上の画像を含む大規模データセット。ILSVRC（画像認識コンテスト）に使用された。',
    },
    {
      term: 'ILSVRC',
      definition: 'ImageNet Large Scale Visual Recognition Challenge。画像分類の国際コンテスト。2012年にAlexNetが圧勝。',
    },
    {
      term: 'ニューラル機械翻訳',
      definition: 'ディープラーニングを用いた機械翻訳。従来の統計的手法を大幅に超える精度を実現。',
    },
  ],
  sections: [
    {
      id: 'three-booms',
      title: 'AIの3つのブーム',
      blocks: [
        {
          type: 'paragraph',
          text: 'AIの歴史は大きく3つのブームに分けられます。それぞれ異なる技術的アプローチで発展し、限界に直面して「冬の時代（AIウィンター）」を迎えています。',
        },
        {
          type: 'table',
          rows: [
            ['ブーム', '時期', 'キーワード', '限界'],
            ['第1次', '1950〜60年代', '探索・推論', 'トイ・プロブレム'],
            ['第2次', '1980〜90年代', 'エキスパートシステム', '知識獲得ボトルネック'],
            ['第3次', '2012年〜', 'ディープラーニング', '（継続中）'],
          ],
          caption: '表：AIの3つのブーム',
        },
      ],
    },
    {
      id: 'first-boom',
      title: '第1次AIブーム（1950〜60年代）：探索・推論',
      blocks: [
        {
          type: 'paragraph',
          text: '第1次ブームでは、コンピュータによる「探索」と「推論」が研究されました。迷路の解き方や定理証明など、明確なルールがある問題を解くことができました。',
        },
        {
          type: 'list',
          items: [
            'A*アルゴリズムなどの探索アルゴリズムが開発された',
            'LISP言語がAI研究のために開発された',
            'パーセプトロン（単純なニューラルネットワーク）が提案された',
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          text: 'トイ・プロブレム（おもちゃの問題）：当時のAIは限定的な問題は解けても、現実世界の複雑な問題には対応できなかった。この限界が第1次冬の時代を招いた。',
        },
      ],
    },
    {
      id: 'second-boom',
      title: '第2次AIブーム（1980〜90年代）：エキスパートシステム',
      blocks: [
        {
          type: 'paragraph',
          text: '第2次ブームでは、専門家の知識をルールとして記述した「エキスパートシステム」が商業的に普及しました。医療診断や化学分析などに応用されました。',
        },
        {
          type: 'list',
          items: [
            'MYCIN：医療診断エキスパートシステム',
            'DENDRAL：化学分析システム',
            'XCON：DEC社のコンピュータ構成設定システム',
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          text: '知識獲得ボトルネック：ルールを専門家が手動で記述する必要があり、膨大なコストと時間がかかった。また、ルール外の問題に対応できなかった。',
        },
        {
          type: 'paragraph',
          text: '第2次ブームでは日本も「第5世代コンピュータプロジェクト」を推進しましたが、期待した成果を上げられず、第2次冬の時代を迎えました。',
        },
      ],
    },
    {
      id: 'third-boom',
      title: '第3次AIブーム（2012年〜）：ディープラーニング',
      blocks: [
        {
          type: 'paragraph',
          text: '2012年、画像認識コンテストILSVRCにてAlexNetが圧倒的な精度でトップを獲得したことが、現在のAIブームの始まりです。',
        },
        {
          type: 'callout',
          variant: 'important',
          text: 'AlexNet（2012年）：Geoffrey Hinton率いるチームが開発したCNN。エラー率を従来の約26%から15.3%に削減。2位との差が圧倒的だった。',
        },
        {
          type: 'list',
          items: [
            '2012年：AlexNetがILSVRCで優勝 → ディープラーニング時代の幕開け',
            '2014年：GAN（生成的敵対ネットワーク）が提案された',
            '2016年：AlphaGoが囲碁世界チャンピオンを破る',
            '2017年：Transformerアーキテクチャが提案される',
            '2022年：ChatGPT公開、生成AIが一般普及',
          ],
        },
        {
          type: 'paragraph',
          text: '第3次ブームを支えた3つの要素：',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'ビッグデータ：インターネットの普及によりデータが爆発的に増加',
            '計算資源の進化：GPU（グラフィックスカード）が深層学習の計算に活用できるようになった',
            'アルゴリズムの改善：ドロップアウト、ReLU、バッチ正規化などの手法が開発された',
          ],
        },
      ],
    },
    {
      id: 'key-people',
      title: 'AI史の重要人物',
      blocks: [
        {
          type: 'table',
          rows: [
            ['人物', '貢献'],
            ['Alan Turing', 'チューリングテスト提案（1950年）'],
            ['John McCarthy', 'AI命名・ダートマス会議（1956年）、LISP開発'],
            ['Marvin Minsky', 'MITのAI研究室創設'],
            ['Frank Rosenblatt', 'パーセプトロン（1958年）'],
            ['Geoffrey Hinton', '誤差逆伝播法、深層学習の発展（AI界のゴッドファーザー）'],
            ['Yann LeCun', 'CNNの開発、LeNet（1998年）'],
            ['Yoshua Bengio', '系列データに対するRNN・LSTM研究'],
          ],
          caption: '表：AI史の主要人物（Hinton・LeCun・Bengioは2018年チューリング賞受賞）',
        },
      ],
    },
  ],
};
