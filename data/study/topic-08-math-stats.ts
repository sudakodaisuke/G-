import { StudyContent } from '@/types';

export const topic08Content: StudyContent = {
  topicId: 'topic-08',
  summary: [
    '確率・統計：期待値・分散・正規分布・ベイズ定理はAIの基礎',
    '線形代数：ベクトル・行列演算がニューラルネットワークの計算基盤',
    '微積分：勾配・偏微分が誤差逆伝播の数学的基礎',
    '情報理論：エントロピー・交差エントロピー損失関数に使われる',
    'MLE・MAP推定：機械学習の目的関数の数学的根拠',
  ],
  keyTerms: [
    {
      term: '期待値',
      definition: '確率変数が平均的にとる値。E[X] = Σ x·P(X=x)',
    },
    {
      term: '分散',
      definition: '確率変数の広がり（ばらつき）。Var[X] = E[(X-μ)²]',
    },
    {
      term: 'ベイズの定理',
      definition: 'P(A|B) = P(B|A)·P(A)/P(B)。事前確率と尤度から事後確率を求める。機械学習の理論的基盤。',
    },
    {
      term: 'エントロピー',
      definition: '情報の不確実性の量。H(X) = -Σ P(x)·log P(x)。確率が均等なほどエントロピーが高い。',
    },
    {
      term: '交差エントロピー',
      definition: '2つの確率分布のずれを測る指標。分類問題の損失関数として広く使用。',
    },
    {
      term: '勾配',
      definition: '多変数関数の各変数に対する偏微分のベクトル。関数が最も急に増加する方向を示す。',
    },
    {
      term: '正規分布',
      definition: 'ガウス分布とも。平均μと分散σ²で特徴づけられる釣り鐘型の確率分布。多くの自然現象に適合。',
    },
  ],
  sections: [
    {
      id: 'probability',
      title: '確率の基礎',
      blocks: [
        {
          type: 'paragraph',
          text: '機械学習はデータから確率的なパターンを学習します。確率の基本概念を理解することが重要です。',
        },
        {
          type: 'list',
          items: [
            '確率P(A)：事象Aが起きる可能性 (0≤P(A)≤1)',
            '条件付き確率P(A|B)：BのもとでAが起きる確率',
            '独立：P(A∩B) = P(A)·P(B)',
            '乗法定理：P(A∩B) = P(A|B)·P(B)',
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          text: 'ベイズの定理：P(A|B) = P(B|A)×P(A) / P(B)\n・P(A)：事前確率（Prior）\n・P(B|A)：尤度（Likelihood）\n・P(A|B)：事後確率（Posterior）\n\n例：スパムフィルター、医療診断など機械学習の多くの問題に応用。',
        },
      ],
    },
    {
      id: 'statistics',
      title: '統計の基礎',
      blocks: [
        {
          type: 'table',
          rows: [
            ['指標', '定義', '意味'],
            ['平均（期待値）', 'Σxi/n', 'データの中心'],
            ['分散', 'Σ(xi-μ)²/n', 'データのばらつき'],
            ['標準偏差', '√分散', '元の単位でのばらつき'],
            ['共分散', 'E[(X-μX)(Y-μY)]', '2変数の連動度'],
            ['相関係数', '共分散/(σX×σY)', '-1〜1に正規化した連動度'],
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          text: '正規分布（ガウス分布）：μ±1σの範囲に約68%、μ±2σで約95%、μ±3σで約99.7%のデータが含まれる（68-95-99.7ルール）。',
        },
        {
          type: 'paragraph',
          text: '最尤推定（MLE: Maximum Likelihood Estimation）：観測データの尤度を最大化するパラメータを推定する手法。機械学習の多くのモデルはMLEで学習します。',
        },
      ],
    },
    {
      id: 'linear-algebra',
      title: '線形代数',
      blocks: [
        {
          type: 'paragraph',
          text: 'ニューラルネットワークの計算は本質的に行列演算です。線形代数の基本を理解することが重要です。',
        },
        {
          type: 'list',
          items: [
            'ベクトル：方向と大きさを持つ量。特徴量の表現に使用。',
            '行列：2次元のベクトルの配列。重みの表現・バッチ処理に使用。',
            '行列積：異なるサイズの行列を結合する演算。ニューラルネットワークの順伝播の基本。',
            '転置行列：行と列を入れ替えた行列。',
            '固有値・固有ベクトル：PCA（主成分分析）の数学的基礎。',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'ニューラルネットワークの順伝播：h = f(Wx + b)\n・W：重み行列\n・x：入力ベクトル\n・b：バイアスベクトル\n・f：活性化関数',
        },
      ],
    },
    {
      id: 'calculus',
      title: '微積分（勾配）',
      blocks: [
        {
          type: 'paragraph',
          text: '誤差逆伝播法は微積分の連鎖律（チェーンルール）に基づいています。',
        },
        {
          type: 'list',
          items: [
            '微分：関数の変化率。df/dx',
            '偏微分：多変数関数の1変数に関する微分。∂f/∂x',
            '勾配：全変数の偏微分のベクトル。∇f = (∂f/∂x1, ∂f/∂x2, ...)',
            '連鎖律：合成関数の微分。df/dx = df/dg × dg/dx',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          text: '勾配降下法：loss(w)を最小化するため、勾配の逆方向に重みを更新する。\nw ← w - η × ∇L(w)\n（η：学習率、∇L(w)：損失の勾配）',
        },
      ],
    },
    {
      id: 'information-theory',
      title: '情報理論',
      blocks: [
        {
          type: 'paragraph',
          text: '情報理論の概念は機械学習の損失関数や評価指標に直接使われます。',
        },
        {
          type: 'table',
          rows: [
            ['概念', '式', '意味'],
            ['情報量', '-log P(x)', '稀な事象ほど情報量が多い'],
            ['エントロピー', 'H = -ΣP(x)log P(x)', '確率分布の不確実性'],
            ['交差エントロピー', '-Σp(x)log q(x)', '2分布間のずれ。分類の損失関数'],
            ['KLダイバージェンス', 'ΣP(x)log(P(x)/Q(x))', '2分布の非対称な距離'],
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          text: 'G検定ポイント：交差エントロピー損失（Cross-Entropy Loss）が分類問題の標準的な損失関数として使われる理由は、最尤推定（MLE）と等価だからです。',
        },
      ],
    },
  ],
};
