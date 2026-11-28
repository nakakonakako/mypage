export type WorkLink = {
  label: string
  url: string
}

export type Work = {
  title: string
  period: string
  category: 'Web アプリ' | '研究' | 'コンペ' | 'ツール'
  summary: string
  highlights: string[]
  tech: string[]
  links: WorkLink[]
}

// 新しいものを上に並べる
export const works: Work[] = [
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
    title: 'JapaneseSignBERT',
    period: '2025',
    category: '研究',
    summary:
      'SignBERT+ を参考にした、自己教師あり学習による日本手話の認識モデル。',
    highlights: [
      'OpenPose / MediaPipe で抽出したキーポイントを時系列データとして学習',
      'Frame-MLM・Point-MLM による事前学習と、日本手話データでの Fine-tuning',
      'Graph Convolution や Hand-Aware Decoder によるモデル改良',
    ],
    tech: ['Python', 'PyTorch', 'Transformer', 'MediaPipe'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/nakakonakako/JapaneseSignBERT',
      },
    ],
  },
]
