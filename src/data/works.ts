// 詳しい内容は各リポジトリの README に任せ、ここには要点と成果の数字だけを書く
export type WorkLink = {
  kind: 'site' | 'github'
  url: string
  /** 省略すると kind ごとの名前を使う */
  label?: string
}

export type WorkResult = {
  label: string
  before: string
  after: string
  note: string
}

export type Work = {
  /** Works ページ内のリンク先に使う */
  id: string
  title: string
  period: string
  category:
    'Web アプリ' | '研究' | 'コンペ' | 'ハッカソン' | '講座' | '部活・サークル'
  summary: string
  highlights: string[]
  tech: string[]
  links: WorkLink[]
  /** 改善を示す数字。出典のあるものだけ */
  result?: WorkResult
}

// 新しいものを上に並べる
export const works: Work[] = [
  {
    // コンペは 2027年3月まで続く。手法・モデル名・スコアは終了まで書かない
    id: 'geniac-robot',
    title: 'ロボット操作エージェント',
    period: '2026',
    category: 'コンペ',
    summary:
      'GENIAC-PRIZE 2026 テーマ2 の必須課題。予選を通過し、決勝に進出。言葉の指示を受けて、シミュレータ上のロボットに作業をさせるエージェントをチームで開発。',
    highlights: [
      'つかむ・置く・しまうなどの動作の改善を担当',
      '失敗の原因を切り分ける評価ツールを作成',
    ],
    tech: ['Python', 'LLM', 'VLM'],
    links: [
      {
        kind: 'site',
        url: 'https://geniac-prize.nedo.go.jp/theme2/',
        label: 'GENIAC-PRIZE テーマ2',
      },
    ],
  },
  {
    id: 'lymph-node',
    title: 'CT・PET 画像からのリンパ節転移推定',
    period: '2026 –',
    category: '研究',
    summary:
      '大学の卒業研究。子宮頸がん患者の CT・PET 画像から、リンパ節ごとに転移の有無を推定するモデルの精度向上に取り組んでいる。',
    highlights: [
      'CT と PET の統合方法を 3 通り比較',
      '患者単位の Nested CV で過大評価をなくした',
      'リンパ節の大きさだけのモデルを基準に比較',
    ],
    tech: ['Python', 'PyTorch', 'MTANN', 'Transformer', '3D CNN', 'Radiomics'],
    links: [],
  },
  {
    id: 'receipt-manager',
    title: 'AI家計簿',
    period: '2025 –',
    category: 'Web アプリ',
    summary:
      'レシートを撮影すると AI が品目と金額を読み取り、支出を記録・集計する家計簿アプリ。',
    highlights: [
      'Gemini でレシートを解析し、カテゴリを学習',
      '共有 DB を migration で管理し、CI で事前検証',
      'GitHub Actions から VPS へ自動デプロイ',
    ],
    tech: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'Gemini', 'Docker'],
    links: [
      {
        kind: 'github',
        url: 'https://github.com/nakakonakako/receipt-manager',
      },
      { kind: 'site', url: 'https://receipt.avantgardechan.com' },
    ],
  },
  {
    id: 'price-memo',
    title: '単価メモ',
    period: '2025 –',
    category: 'Web アプリ',
    summary:
      '買い物の単価を記録して、店ごと・商品ごとに厳密に比較できるメモアプリ。',
    highlights: [
      'AI家計簿の単価比較機能を独立したアプリに',
      'AI家計簿と同じ DB とデプロイ基盤で運用',
    ],
    tech: ['React', 'TypeScript', 'FastAPI', 'Supabase', 'Docker'],
    links: [
      {
        kind: 'github',
        url: 'https://github.com/nakakonakako/price-memo',
      },
      { kind: 'site', url: 'https://memo.avantgardechan.com' },
    ],
  },
  {
    id: 'geniac-math',
    title: 'LLM の数学推論チューニング',
    period: '2026',
    category: 'コンペ',
    summary:
      'GENIAC-PRIZE 2026 テーマ2 のスクリーニング課題。Qwen3-4B-Base が数学の問題を解けるようにチューニングし、324 人中 11 位。',
    highlights: [
      'LoRA による 2 段階の SFT と学習データの選別',
      '自己生成の正解で再学習する STaR を導入',
      '評価用の問題を外した検証セットで比較',
    ],
    tech: ['Python', 'PyTorch', 'LoRA', 'vLLM'],
    links: [
      {
        kind: 'github',
        url: 'https://github.com/nakakonakako/geniac-math-tuning',
      },
    ],
    result: {
      label: '公式スコア',
      before: '0.221',
      after: '0.375',
      note: '初期の提出から最終提出まで',
    },
  },
  {
    id: 'pcon-detection',
    title: 'Pコン跡の認識',
    period: '2026',
    category: 'コンペ',
    summary:
      '富士フイルム AI FDE ハッカソンで、コンクリート壁面画像からPコン跡を検出するモデルを開発。',
    highlights: [
      'タイルから元写真を復元し、周辺も含めて判定',
      '間違えやすいタイルを重点的に学習',
      '合成データで暗い帯状の物体への誤検出を抑制',
    ],
    tech: ['Python', 'PyTorch', 'timm'],
    links: [
      {
        kind: 'github',
        url: 'https://github.com/nakakonakako/fujifilm_AIFDE',
      },
    ],
    result: {
      label: 'public スコア',
      before: '0.871',
      after: '0.921',
      note: '初回提出から最終提出まで',
    },
  },
  {
    id: 'vizwiz-vqa',
    title: 'VizWiz の画像質問応答',
    period: '2026',
    category: '講座',
    summary:
      '松尾研 DeepLearning 基礎講座の最終課題。視覚障害者が撮影した写真への質問に答える VQA モデルを改良し、リーダーボードで 174 人中 5 位。',
    highlights: [
      '画像エンコーダを ResNet から SigLIP2 に変更',
      'テキストエンコーダに ModernBERT を採用',
      'Cross-Attention で画像と質問の特徴を統合',
    ],
    tech: ['Python', 'PyTorch', 'SigLIP2', 'ModernBERT'],
    links: [
      {
        kind: 'github',
        url: 'https://github.com/nakakonakako/vizwiz-vqa',
      },
    ],
  },
  {
    id: 'rungame',
    title: 'RunGame',
    period: '2025',
    category: '部活・サークル',
    summary:
      'サークルのチーム開発で作っている、後ろから追ってくる敵から逃げる一人称視点の 3D ホラーランゲーム。',
    highlights: [
      'ステージごとに雰囲気とギミックを変えた構成',
      '設計書を書いてから実装するチーム開発',
    ],
    tech: ['Unity', 'C#'],
    links: [],
  },
  {
    id: 'portfolio-hackathon',
    title: 'ポートフォリオ共有アプリ',
    period: '2025',
    category: 'ハッカソン',
    summary:
      '株式会社マイナビの夏インターン「フルスタック開発プログラム」のハッカソンで、ポートフォリオを共有・閲覧できる Web アプリをチームで開発。',
    highlights: [
      'ポートフォリオの一覧・検索・並び替え',
      'いいね機能とページネーション',
    ],
    tech: ['Next.js', 'TypeScript', 'Express', 'Prisma', 'MySQL'],
    links: [],
  },
  {
    id: 'kaggle',
    title: 'Kaggle',
    period: '2025',
    category: 'コンペ',
    summary:
      'Playground Series などの過去コンペに取り組み、テーブルデータの予測モデルを作成。',
    highlights: ['降水量や保険料の予測など 8 コンペに提出'],
    tech: ['Python', 'pandas', 'scikit-learn', 'Jupyter'],
    links: [{ kind: 'github', url: 'https://github.com/nakakonakako/kaggle' }],
  },
  {
    id: 'sign-language',
    title: '自己教師あり学習による連続手話認識',
    period: '2024 – 2025',
    category: '研究',
    summary:
      '高専の卒業研究。アノテーション済みデータが少ない日本手話に対して、BERT による自己教師あり学習で手話認識モデルを改良。',
    highlights: [
      '動画のキーポイントで BERT を事前学習',
      'SignBERT+ を参考にモデルを改良',
      '海外の手話データを事前学習に追加',
    ],
    tech: ['Python', 'PyTorch', 'Transformer', 'MediaPipe'],
    links: [
      {
        kind: 'github',
        url: 'https://github.com/nakakonakako/JapaneseSignBERT',
      },
    ],
    result: {
      label: '連続手話の認識率',
      before: '1.2%',
      after: '4.5%',
      note: '先行研究のモデルから、データ拡張後まで',
    },
  },
  {
    id: 'vtol',
    title: 'VTOL フライトコントローラ',
    period: '2023',
    category: '部活・サークル',
    summary:
      '全日本学生室内飛行ロボットコンテストに向けた VTOL 機の飛行制御プログラム。',
    highlights: [
      'dRehmFlight をベースに Teensy で姿勢制御',
      '超音波センサを割り込みで読み、高度を計測',
    ],
    tech: ['C++', 'Arduino', 'Teensy'],
    links: [
      {
        kind: 'github',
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

export const linkLabels: Record<WorkLink['kind'], string> = {
  site: 'サイト',
  github: 'GitHub',
}
