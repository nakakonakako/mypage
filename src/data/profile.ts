export type TimelineItem = {
  period: string
  title: string
  detail?: string
  /** 卒業研究にあたる作品の id。Works の該当箇所へリンクする */
  research?: string
}

export const education: TimelineItem[] = [
  {
    period: '2027年4月 –',
    title: '奈良先端科学技術大学院大学',
    detail: '生体画像知能研究室に進学予定',
  },
  {
    period: '2025年4月 –',
    title: '三重大学 工学部 総合工学科 情報工学コース',
    detail:
      '3年次編入、2027年3月卒業予定。ヒューマンコンピュータインタラクション研究室',
    research: 'lymph-node',
  },
  {
    period: '– 2025年3月',
    title: '豊田工業高等専門学校 情報工学科',
    detail: '木村研究室',
    research: 'sign-language',
  },
]

// 受験番号や証書番号、証明書の PDF は載せない
export const qualifications: TimelineItem[] = [
  {
    period: '2026年1月',
    title: 'TOEIC Listening & Reading',
    detail: '820点',
  },
  {
    period: '2025年4月',
    title: '応用情報技術者試験',
    detail: '合格',
  },
]

export const certificates: TimelineItem[] = [
  {
    period: '2026年1月',
    title: '東京大学 松尾・岩澤研究室 DeepLearning 基礎講座',
    detail: '修了',
  },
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
  'GCI データサイエンス講座',
  'Physical AI 講座',
  'AI エンジニアリング実践講座',
]
