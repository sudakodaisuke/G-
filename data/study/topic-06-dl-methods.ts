import { StudyContent } from '@/types';

export const topic06Content: StudyContent = {
  topicId: 'topic-06',
  summary: [
    'CNN（畳み込みニューラルネット）：画像認識の標準手法。畳み込み層+プーリング層',
    'RNN/LSTM：時系列データや自然言語に対応するネットワーク',
    'Transformer：Self-Attentionで長距離依存を捉える。現在のNLPの主流',
    'GAN：生成器と識別器を競わせて高品質な生成を実現',
    '転移学習：大量データで事前学習したモデルを別タスクに応用',
  ],
  keyTerms: [
    {
      term: 'CNN',
      termJa: '畳み込みニューラルネットワーク',
      definition: '畳み込み演算で画像の局所的な特徴を抽出するNN。画像認識の標準的な手法。',
    },
    {
      term: '畳み込み層',
      definition: 'フィルタ（カーネル）を画像上でスライドさせて特徴マップを生成する層。エッジや模様を検出。',
    },
    {
      term: 'プーリング層',
      definition: '特徴マップのサイズを縮小する層。Max Poolingが最も一般的。位置の微小なずれに頑健にする。',
    },
    {
      term: 'RNN',
      termJa: 'リカレントニューラルネットワーク',
      definition: '前のステップの出力を次のステップの入力にする構造を持つNN。時系列データに対応。長距離依存の学習が苦手。',
    },
    {
      term: 'LSTM',
      definition: 'Long Short-Term Memory。RNNの勾配消失問題を解決するゲート機構を持つ構造。長期的な依存関係を学習できる。',
    },
    {
      term: 'Transformer',
      definition: 'Self-Attentionを用いてシーケンス全体の関係を一度に計算するアーキテクチャ。RNNを置き換えてNLPの主流に。',
    },
    {
      term: 'Attention機構',
      definition: '入力の各要素がどの要素に注目すべきかを学習するメカニズム。文脈に応じた重要度を計算する。',
    },
    {
      term: 'GAN',
      termJa: '生成的敵対ネットワーク',
      definition: '生成器（Generator）と識別器（Discriminator）を競わせる学習手法。高品質な画像生成などに使用。',
    },
    {
      term: '転移学習',
      definition: '大量データで事前学習したモデルの重みを別のタスクに流用する手法。少量データでも高性能を達成できる。',
    },
  ],
  sections: [
    {
      id: 'cnn',
      title: 'CNN（畳み込みニューラルネットワーク）',
      blocks: [
        {
          type: 'paragraph',
          text: 'CNNは画像認識に特化したアーキテクチャです。画像の空間的な局所性（隣接するピクセルが関連している）を利用した構造を持ちます。',
        },
        {
          type: 'diagram',
          caption: 'CNNの構造',
          lines: [
            '入力画像 → [畳み込み層+ReLU] → [プーリング層] → ... → [全結合層] → 出力',
          ],
        },
        {
          type: 'list',
          items: [
            '畳み込み層：小さなフィルタ（3×3など）をスライドさせて特徴マップを生成',
            'プーリング層：特徴マップをダウンサンプリング（Max Poolingが主流）',
            '全結合層：最終的な分類を行う層',
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          text: '主要なCNNアーキテクチャ：\n・LeNet（1998年、LeCun）：初期のCNN\n・AlexNet（2012年）：第3次AIブームの引き金\n・VGG（2014年）：シンプルな3×3畳み込みを深く積む\n・GoogLeNet/Inception：並列畳み込みを組み合わせる\n・ResNet（2015年）：残差接続で100層超を実現\n・MobileNet：軽量化CNN',
        },
      ],
    },
    {
      id: 'rnn-lstm',
      title: 'RNN・LSTM',
      blocks: [
        {
          type: 'paragraph',
          text: 'RNN（リカレントニューラルネットワーク）は、前のステップの出力を次のステップの入力として再帰的に処理します。時系列データや自然言語などの系列データに適しています。',
        },
        {
          type: 'callout',
          variant: 'important',
          text: 'RNNの問題点：長い系列では勾配消失が深刻になり、長距離の依存関係を学習できない。',
        },
        {
          type: 'paragraph',
          text: 'LSTM（Long Short-Term Memory）はRNNの勾配消失問題を解決するための構造を持ちます。「ゲート」機構で情報の記憶・忘却を制御します。',
        },
        {
          type: 'list',
          items: [
            '入力ゲート：新しい情報をどれだけ取り込むか制御',
            '忘却ゲート：過去の情報をどれだけ忘れるか制御',
            '出力ゲート：次のステップに何を出力するか制御',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          text: 'GRU（Gated Recurrent Unit）：LSTMを簡略化した構造。ゲートが2つで計算効率が高い。',
        },
      ],
    },
    {
      id: 'transformer',
      title: 'Transformer・Attention',
      blocks: [
        {
          type: 'paragraph',
          text: '2017年にGoogleが発表した「Attention Is All You Need」論文で提案されたアーキテクチャ。RNNを一切使わず、Self-Attentionのみで系列全体の関係を計算します。',
        },
        {
          type: 'callout',
          variant: 'important',
          text: 'Self-Attention（自己注意機構）：入力の各要素が他の全要素にどれだけ注目すべきかをスコアで表現。文「私はリンゴを食べた」で「食べた」が「リンゴ」と「私」に強く注目するなど、文脈に基づく表現が可能。',
        },
        {
          type: 'list',
          items: [
            'エンコーダ：入力系列を内部表現に変換',
            'デコーダ：内部表現から出力系列を生成',
            '位置エンコーディング：順番の情報をAttentionに追加',
            'Multi-Head Attention：複数のAttentionを並列で計算',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'TransformerはGPT・BERT・T5・ChatGPTなど現代の大規模言語モデル（LLM）の基盤アーキテクチャです。',
        },
      ],
    },
    {
      id: 'gan',
      title: 'GAN（生成的敵対ネットワーク）',
      blocks: [
        {
          type: 'paragraph',
          text: '2014年にIan Goodfellowが提案した生成モデルの手法です。生成器（Generator）と識別器（Discriminator）が競い合うことで、高品質なデータを生成できます。',
        },
        {
          type: 'diagram',
          caption: 'GANの仕組み',
          lines: [
            'ランダムノイズ → [生成器G] → 偽のデータ',
            '                                    ↓',
            '本物のデータ  ──────────────→ [識別器D] → 本物/偽物の判定',
            '',
            'G：Dを騙せるリアルなデータを生成する方向に学習',
            'D：本物と偽物を正しく区別できる方向に学習',
          ],
        },
        {
          type: 'list',
          items: [
            'DCGAN：深い畳み込み層を使ったGAN。顔画像生成に成功',
            'StyleGAN：高解像度でスタイル制御が可能なGAN',
            '条件付きGAN（cGAN）：条件を与えてクラス指定した生成',
            'CycleGAN：対応する訓練データなしの画像変換（馬↔シマウマ等）',
          ],
        },
      ],
    },
    {
      id: 'transfer-learning',
      title: '転移学習・ファインチューニング',
      blocks: [
        {
          type: 'paragraph',
          text: '大量のデータで事前学習（Pre-training）したモデルの重みを、別のタスクに流用する手法です。少量データでも高性能を達成できます。',
        },
        {
          type: 'table',
          rows: [
            ['手法', '説明'],
            ['転移学習', '事前学習モデルの一部を固定し、残りをファインチューニング'],
            ['ファインチューニング', '事前学習モデル全体を新タスクで再学習（少ない学習率で）'],
            ['特徴抽出', '事前学習モデルの中間層出力を特徴量として使う'],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'ImageNetで学習したCNNの重みは、医療画像など全く異なるドメインでも転移できることが知られています。これは初期層がエッジ・テクスチャなど汎用的な特徴を学習しているためです。',
        },
        {
          type: 'paragraph',
          text: '自己教師あり学習（Self-Supervised Learning）：ラベルなしデータから自動的に教師信号を作って事前学習する手法。BERTの masked language modeling がその例です。',
        },
      ],
    },
  ],
};
