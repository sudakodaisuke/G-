import { Flashcard } from '@/types';
export const topic02Flashcards: Flashcard[] = [
  { id: 'fc-02-001', topicId: 'topic-02', tags: ['AIブーム'], front: '第1次AIブームの特徴と限界は？', back: '時期：1950-60年代。アプローチ：探索・推論。限界：トイ・プロブレム（現実の複雑な問題を解けない）。これが第1次AIウィンターを招いた。' },
  { id: 'fc-02-002', topicId: 'topic-02', tags: ['AIブーム'], front: '第2次AIブームの特徴と限界は？', back: '時期：1980-90年代。主役：エキスパートシステム。限界：知識獲得ボトルネック（専門家ルールの手動記述が膨大）。日本の第5世代コンピュータも失敗。' },
  { id: 'fc-02-003', topicId: 'topic-02', tags: ['AIブーム'], front: '第3次AIブームの引き金となった出来事は？', back: '2012年のILSVRCでAlexNet（Geoffrey Hinton率いるトロント大学）が圧倒的な精度で優勝。エラー率を26%→15.3%に削減。' },
  { id: 'fc-02-004', topicId: 'topic-02', tags: ['第3次ブーム'], front: '第3次AIブームを支えた3要素は？', back: '①ビッグデータ（インターネット普及）、②計算資源の進化（GPU活用）、③アルゴリズムの改善（ReLU・ドロップアウト・バッチ正規化等）。' },
  { id: 'fc-02-005', topicId: 'topic-02', tags: ['人物'], front: 'Geoffrey Hintonの主な業績は？', back: '誤差逆伝播法の普及（1986年）、ディープラーニングの発展。「AIのゴッドファーザー」。AlexNetチームの指導教員。2018年チューリング賞。' },
  { id: 'fc-02-006', topicId: 'topic-02', tags: ['人物'], front: 'ディープラーニングの「三銃士」は誰か？', back: 'Geoffrey Hinton（トロント大）、Yann LeCun（LeNet・CNN開発、Facebook AI）、Yoshua Bengio（モントリオール大）。2018年共同チューリング賞受賞。' },
  { id: 'fc-02-007', topicId: 'topic-02', tags: ['歴史'], front: 'AlphaGoが囲碁世界チャンピオンを破ったのはいつ？', back: '2016年3月。Google DeepMindが開発。イ・セドル棋士に4勝1敗。モンテカルロ木探索＋深層強化学習を組み合わせた。AlphaGoZeroは自己対戦のみで全棋士を超えた。' },
  { id: 'fc-02-008', topicId: 'topic-02', tags: ['歴史'], front: 'Transformerが提案されたのはいつ・誰が？', back: '2017年。Googleの研究者チームが「Attention Is All You Need」論文で発表。RNNを使わずSelf-Attentionのみで系列処理。現代LLMの基盤。' },
  { id: 'fc-02-009', topicId: 'topic-02', tags: ['歴史'], front: 'ChatGPTはいつ公開されたか？', back: '2022年11月。OpenAIがGPT-3.5にRLHF（人間フィードバック強化学習）を適用して公開。5日でユーザー100万人突破。生成AIの一般普及の転換点。' },
  { id: 'fc-02-010', topicId: 'topic-02', tags: ['歴史'], front: 'Word2Vecとは何か？いつ発表された？', back: '2013年にGoogleのチームが発表。単語を意味的な分散表現ベクトルで表現。「king - man + woman ≈ queen」のような意味的演算が可能。NLP革命の先駆け。' },
  { id: 'fc-02-011', topicId: 'topic-02', tags: ['歴史'], front: 'GANを提案したのは誰か？いつ？', back: '2014年にIan Goodfellowが提案。生成器（Generator）と識別器（Discriminator）を競わせる学習手法。高品質な画像生成等を実現。' },
  { id: 'fc-02-012', topicId: 'topic-02', tags: ['歴史'], front: 'BERTが発表されたのはいつ・どこで？', back: '2018年にGoogleが発表。双方向TransformerでNLPの多くのタスクで人間レベルを超えた。マスク言語モデル（穴埋め）と次文予測で事前学習。' },
  { id: 'fc-02-013', topicId: 'topic-02', tags: ['歴史'], front: 'ResNetが達成した革新は何か？', back: '2015年にMicrosoftの研究者が発表。残差接続（スキップ接続）により152層という超深層ネットワークを実現。ILSVRCで人間レベルの精度を超えた。' },
  { id: 'fc-02-014', topicId: 'topic-02', tags: ['概念'], front: 'AIウィンター（冬の時代）とは？', back: 'AIへの期待が高まった後、限界が明らかになって投資・関心が急速に冷める時期。第1次（1970年代）と第2次（1990年代）がある。第3次は現在継続中。' },
  { id: 'fc-02-015', topicId: 'topic-02', tags: ['歴史'], front: 'Deep Blueの業績は？', back: 'IBMが開発したチェス専用コンピュータ。1997年にチェス世界チャンピオンのカスパロフを破った（4.5-3.5）。AI分野の重要なマイルストーン。' },
];
