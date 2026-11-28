export type WorkLink = {
  label: string
  url: string
}

export type Work = {
  title: string
  period: string
  category:
    'Web アプリ' | '研究' | 'コンペ' | 'ハッカソン' | '講座' | '部活・サークル'
  summary: string
  highlights: string[]
  tech: string[]
  links: WorkLink[]
  /** 作品ページの PC 版で、年と分類の下に出す模式図 */
  figure?: 'mtann' | 'hand'
}

// 新しいものを上に並べる
export const works: Work[] = [
  {
    title: 'CT・PET 画像からのリンパ節転移推定',
    period: '2026 –',
    category: '研究',
    summary:
      '大学の卒業研究。子宮頸がん患者の CT・PET 画像から、リンパ節ごとに転移の有無を推定するモデルの精度向上に取り組んでいる。',
    highlights: [
      'MTANN・MT-Transformer で、重み分布とパッチサイズの組み合わせを比較',
      'CT と PET の統合方法として Late Fusion・特徴量レベルの統合・Cross-Attention を比較',
      '評価を患者単位の Repeated Nested Cross-Validation に作り直し、検証データの使い回しによる過大評価をなくした',
      'リンパ節の大きさだけを使うモデルを比較の基準に置き、画像モデルが大きさ以上の情報を捉えているかを検証',
    ],
    tech: ['Python', 'PyTorch', 'MTANN', 'Transformer', '3D CNN', 'Radiomics'],
    links: [],
    figure: 'mtann',
  },
  {
    title: 'AI家計簿',
    period: '2025 –',
    category: 'Web アプリ',
    summary:
      'レシートを撮影すると AI が品目と金額を読み取り、支出を記録・集計する家計簿アプリ。',
    highlights: [
      'Gemini によるレシート解析と、ユーザーごとのカテゴリ学習',
      'Supabase の共有 DB を migration で管理し、本番 DB の事前検証を CI に組み込み',
      'GitHub Actions → GHCR → VPS の自動デプロイ',
    ],
    tech: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'Gemini', 'Docker'],
    links: [
      { label: 'サイト', url: 'https://receipt.avantgardechan.com' },
      {
        label: 'GitHub',
        url: 'https://github.com/nakakonakako/receipt-manager',
      },
    ],
  },
  {
    title: '単価メモ',
    period: '2025 –',
    category: 'Web アプリ',
    summary:
      '買い物の単価を記録して、店ごと・商品ごとに厳密に比較できるメモアプリ。',
    highlights: [
      'AI家計簿から単価比較機能を分離して独立したアプリに',
      'AI家計簿と同じ共有 DB・デプロイ基盤の上で運用',
    ],
    tech: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'Docker'],
    links: [
      { label: 'サイト', url: 'https://memo.avantgardechan.com' },
      { label: 'GitHub', url: 'https://github.com/nakakonakako/price-memo' },
    ],
  },
  {
    title: 'Pコン跡の認識',
    period: '2026',
    category: 'コンペ',
    summary:
      '富士フイルム AI FDE ハッカソンで、コンクリート壁面画像からPコン跡を検出するモデルを開発。',
    highlights: [
      'タイル画像から元写真を復元し、周辺領域を含めて学習',
      '事前学習済みモデルを使わず、複数モデルのアンサンブルで最終提出',
    ],
    tech: ['Python', 'PyTorch', 'timm'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/nakakonakako/fujifilm_AIFDE',
      },
    ],
  },
  {
    title: '画像質問応答（VQA）',
    period: '2026',
    category: '講座',
    summary:
      'DeepLearning 基礎講座の最終課題。視覚障害者が撮影した写真への質問に答える VizWiz データセットで VQA モデルを改良。',
    highlights: [
      '画像エンコーダを ResNet から SigLIP2 に変更し、アスペクト比を保ったまま文字情報を入力',
      'テキストエンコーダに ModernBERT を採用',
      'Cross-Attention で画像とテキストの特徴を統合',
    ],
    tech: ['Python', 'PyTorch', 'SigLIP2', 'ModernBERT'],
    links: [],
  },
  {
    title: 'RunGame',
    period: '2025',
    category: '部活・サークル',
    summary:
      'サークルのチーム開発で作っている、後ろから追ってくる敵から逃げる一人称視点の 3D ホラーランゲーム。',
    highlights: [
      '和風ホラー・病院などステージごとに雰囲気とギミックを変えた構成',
      'オブジェクト・スクリプトごとの設計書を書いてから実装するチーム開発',
    ],
    tech: ['Unity', 'C#'],
    links: [],
  },
  {
    title: 'ポートフォリオ共有アプリ',
    period: '2025',
    category: 'ハッカソン',
    summary:
      'フルスタック開発プログラムのハッカソンで、チームでポートフォリオを共有・閲覧できる Web アプリを開発。',
    highlights: [
      'プロフィールとポートフォリオの一覧・検索・並び替え',
      'いいね機能とページネーション',
    ],
    tech: ['Next.js', 'TypeScript', 'Express', 'Prisma', 'MySQL'],
    links: [],
  },
  {
    title: 'Kaggle',
    period: '2025',
    category: 'コンペ',
    summary:
      'Playground Series などの過去コンペに取り組み、テーブルデータの予測モデルを作成。',
    highlights: ['降水・保険料・カロリー消費・肥料推薦など 8 コンペに提出'],
    tech: ['Python', 'pandas', 'scikit-learn', 'Jupyter'],
    links: [{ label: 'GitHub', url: 'https://github.com/nakakonakako/kaggle' }],
  },
  {
    title: '自己教師あり学習による連続手話認識',
    period: '2024 – 2025',
    category: '研究',
    summary:
      '高専の卒業研究。アノテーション済みデータが少ない日本手話に対して、BERT による自己教師あり学習で手話認識モデルを改良。',
    highlights: [
      'OpenPose / MediaPipe で抽出したキーポイントを時系列データとして学習',
      'SignBERT+ を参考に、Gesture Embedding・Positional Encoding・MANO を使った Hand-Aware Decoder を導入',
      '約 27,000 サンプルの日本手話データで Fine-tuning し、220 種類の孤立手話分類で検証',
    ],
    tech: ['Python', 'PyTorch', 'Transformer', 'MediaPipe'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/nakakonakako/JapaneseSignBERT',
      },
    ],
    figure: 'hand',
  },
  {
    title: 'VTOL フライトコントローラ',
    period: '2023',
    category: '部活・サークル',
    summary:
      '全日本学生室内飛行ロボットコンテストに向けた VTOL 機の飛行制御プログラム。',
    highlights: [
      'オープンソースの dRehmFlight をベースに Teensy で姿勢制御',
      '超音波センサを割り込みで読み取り、高度計測を追加',
    ],
    tech: ['C++', 'Arduino', 'Teensy'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/nakakonakako/VTOL-Teensy-FlightController',
      },
    ],
  },
]

export const workCategories = [...new Set(works.map((work) => work.category))]

export const techSummary = Object.entries(
  works
    .flatMap((work) => work.tech)
    .reduce<Record<string, number>>((counts, tech) => {
      counts[tech] = (counts[tech] ?? 0) + 1
      return counts
    }, {}),
)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([tech]) => tech)
