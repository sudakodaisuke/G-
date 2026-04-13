import { StudyContent } from '@/types';

export const topic10Content: StudyContent = {
  topicId: 'topic-10',
  summary: [
    'MLOps：機械学習モデルの開発〜本番運用を効率化する実践・文化・ツール',
    'データ前処理：欠損値処理・外れ値処理・特徴量エンジニアリングが精度に直結',
    'モデルデプロイ：REST API化・コンテナ化（Docker）・クラウドサービスの活用',
    'AI導入の進め方：POC→パイロット→本番という段階的なアプローチ',
    '社会実装の課題：データ品質・組織変革・ROI・セキュリティ・規制対応',
  ],
  keyTerms: [
    {
      term: 'MLOps',
      definition: 'Machine Learning Operations。機械学習モデルの開発・デプロイ・監視を効率化するための実践・ツール・文化。DevOpsのML版。',
    },
    {
      term: 'フィーチャーエンジニアリング',
      termJa: '特徴量エンジニアリング',
      definition: '生データから機械学習モデルの入力として有効な特徴量を設計・生成する作業。モデル精度に大きく影響する。',
    },
    {
      term: 'データドリフト',
      definition: '本番環境でのデータの統計的性質が時間とともに変化し、モデルの精度が低下する現象。継続的な監視が必要。',
    },
    {
      term: 'REST API',
      definition: 'Representational State Transfer API。機械学習モデルをHTTPで呼び出せるWebサービスとして公開する仕組み。',
    },
    {
      term: 'POC',
      termJa: '概念実証',
      definition: 'Proof of Concept。本格導入前に技術的・ビジネス的な実現可能性を小規模に検証するフェーズ。',
    },
    {
      term: 'A/Bテスト',
      definition: '異なるモデル・機能を一部のユーザーに試験的に適用し、効果を比較評価する手法。',
    },
  ],
  sections: [
    {
      id: 'data-preprocessing',
      title: 'データ収集・前処理',
      blocks: [
        {
          type: 'paragraph',
          text: '「ゴミを入れれば、ゴミが出る（Garbage In, Garbage Out）」とも言われるように、データの品質がモデルの性能を大きく左右します。',
        },
        {
          type: 'heading',
          level: 3,
          text: 'データ前処理の主なステップ',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'データ収集：Webスクレイピング・センサー・APIなどから収集',
            '欠損値処理：削除・平均値代入・補完（KNN・回帰による補完）',
            '外れ値処理：削除・変換（対数変換）・ウィンザライジング',
            '正規化・標準化：スケーリングでアルゴリズムの収束を改善',
            '特徴量エンジニアリング：カテゴリ変数のエンコード・多項式特徴量',
            'データ分割：訓練/検証/テストデータに分割（典型的には7:1:2など）',
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          text: '正規化 vs 標準化：\n・正規化（Min-Max Scaling）：0〜1の範囲にスケーリング。外れ値の影響大。\n・標準化（Z-score Standardization）：平均0・分散1にスケーリング。外れ値に頑健。\n多くの場合、標準化の方が機械学習に適している。',
        },
        {
          type: 'heading',
          level: 3,
          text: 'カテゴリ変数のエンコード',
        },
        {
          type: 'table',
          rows: [
            ['手法', '内容', '適用場面'],
            ['Label Encoding', '各カテゴリに整数を割り当て', '順序関係のあるカテゴリ'],
            ['One-Hot Encoding', '各カテゴリをバイナリベクトルに', '順序関係のないカテゴリ'],
            ['Target Encoding', 'カテゴリごとの目的変数平均値で置換', '高カーディナリティ'],
          ],
        },
      ],
    },
    {
      id: 'mlops',
      title: 'MLOps',
      blocks: [
        {
          type: 'paragraph',
          text: 'MLOpsは機械学習プロジェクトを本番環境で継続的に動作させるための実践・ツール・文化です。',
        },
        {
          type: 'diagram',
          caption: 'MLのライフサイクル',
          lines: [
            '  データ収集 → データ前処理 → 特徴量設計',
            '       ↑                              ↓',
            '  モニタリング ←── デプロイ ←── モデル学習・評価',
          ],
        },
        {
          type: 'list',
          items: [
            '実験管理：MLflow・Weights&Biasesで実験パラメータ・結果を追跡',
            'パイプライン管理：Kubeflow・Airflowで学習パイプラインを自動化',
            'モデルレジストリ：バージョン管理されたモデルの保存・管理',
            'CI/CD：コード変更時に自動でテスト・デプロイ',
            'モニタリング：データドリフト・モデル精度の継続的監視',
          ],
        },
        {
          type: 'callout',
          variant: 'note',
          text: 'データドリフト（Data Drift）：本番データの統計的性質が訓練データから乖離する現象。ECサイトのトレンド変化、COVID-19のような社会変化などが原因。定期的な再学習やモニタリングが必要。',
        },
      ],
    },
    {
      id: 'model-deployment',
      title: 'モデルのデプロイ',
      blocks: [
        {
          type: 'table',
          rows: [
            ['形式', '特徴', '適用場面'],
            ['REST API', 'HTTPリクエストで推論。Flask/FastAPI', 'Webサービス・バックエンド'],
            ['バッチ処理', '一括してデータを処理', '大量データの定期処理'],
            ['エッジデプロイ', 'デバイス上で推論（TFLite等）', 'IoT・スマートフォン'],
            ['クラウドサービス', 'AWS SageMaker・Azure ML等', 'スケーラブルな推論'],
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          text: 'Docker + Kubernetes：モデルをコンテナ化して環境依存を排除し、Kubernetesでスケーリング・管理する構成がMLOpsの標準的アプローチ。',
        },
      ],
    },
    {
      id: 'ai-business',
      title: 'AIのビジネス活用',
      blocks: [
        {
          type: 'paragraph',
          text: 'AI導入は「技術があれば何でも解決できる」ではなく、ビジネス課題の定義から始まります。',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'ビジネス課題の明確化：解くべき問題とKPIを定義',
            'データ可用性の確認：必要なデータが取得・利用可能か',
            'POC（概念実証）：小規模に技術的実現可能性を確認',
            'パイロット導入：限定環境での効果測定',
            '本番展開：スケールアップ・組織変革',
            '継続的改善：モニタリング・モデル更新',
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          text: 'AI導入失敗の主な原因：\n① データ不足・品質不良\n② ビジネス課題とAIの適合不一致\n③ 組織の変革管理（Change Management）不足\n④ スケールアップ時の技術的問題\n⑤ ROI（費用対効果）の見誤り',
        },
        {
          type: 'table',
          rows: [
            ['業種', 'AI活用例'],
            ['製造業', '品質検査（画像認識）・予知保全・需要予測'],
            ['金融', '不正検知・与信審査・アルゴリズム取引'],
            ['医療', '画像診断支援・創薬・患者リスク予測'],
            ['小売', 'レコメンデーション・在庫最適化・需要予測'],
            ['物流', '配送ルート最適化・需要予測・倉庫自動化'],
          ],
          caption: '表：業種別AI活用例',
        },
      ],
    },
    {
      id: 'ai-governance',
      title: 'AIガバナンス・セキュリティ',
      blocks: [
        {
          type: 'paragraph',
          text: 'AI の企業内ガバナンスと、AIシステムへのセキュリティリスクへの対応が重要です。',
        },
        {
          type: 'list',
          items: [
            '敵対的攻撃（Adversarial Attack）：人間に見えない微小な変化を入力に加えてAIを誤分類させる攻撃',
            'モデル逆転攻撃：モデルへの大量クエリからトレーニングデータを復元しようとする攻撃',
            'データポイズニング：学習データに悪意ある変更を加えてモデルを汚染する攻撃',
            'プロンプトインジェクション：LLMに悪意ある指示を注入してシステムを誤動作させる',
          ],
        },
        {
          type: 'callout',
          variant: 'important',
          text: 'AI Risk Management Framework（NIST）：米国NISTが策定したAIリスク管理の枠組み。GOVERN・MAP・MEASURE・MANAGEの4機能で構成。',
        },
      ],
    },
  ],
};
