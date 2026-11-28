export type TimelineItem = {
  period: string
  title: string
  detail?: string
}

export const education: TimelineItem[] = [
  {
    period: '2025年4月 –',
    title: '三重大学 工学部 総合工学科 情報工学コース',
    detail:
      '3年次編入。ヒューマンコンピュータインタラクション研究室で医用画像の研究',
  },
  {
    period: '– 2025年3月',
    title: '豊田工業高等専門学校 情報工学科',
    detail: '木村研究室で手話認識の研究',
  },
]

export const certificates: TimelineItem[] = [
  {
    period: '2025年11月',
    title: '富士フイルム AI アカデミー 自然言語アカデミー',
    detail: 'チャレンジコース修了',
  },
  {
    period: '2025年10月',
    title: '東京大学 松尾・岩澤研究室 DeepLearning 応用講座「深層強化学習」',
    detail: '修了',
  },
  {
    period: '2025年10月',
    title: '東京大学 松尾・岩澤研究室 DeepLearning 応用講座「深層生成モデル」',
    detail: '修了',
  },
]

export const courses: string[] = [
  'DeepLearning 基礎講座',
  'GCI データサイエンス講座',
  'Physical AI 講座',
  'AI エンジニアリング実践講座',
]
