export const owner = {
  name: '中西滉太',
  handle: 'nakakonakako',
}

export type AppLink = {
  name: string
  description: string
  url: string
}

// About の自己紹介。PC とスマホで同じ文を使う
export const intro =
  '情報工学を専攻しています。今は医用画像からのリンパ節転移推定を研究しています。高専では手話認識を研究しました。個人開発では Web アプリの設計からデプロイまでを取り組んでいます。'

// スマホの幅でも、ここは途中で改行しない
export const introKeep = '設計からデプロイまでを取り組んでいます。'

export const apps: AppLink[] = [
  {
    name: 'AI家計簿',
    description: 'レシートを撮影して AI で読み取り、支出を記録・集計',
    url: 'https://receipt.avantgardechan.com',
  },
  {
    name: '単価メモ',
    description: '買い物の単価を記録して、店ごと・商品ごとに比較',
    url: 'https://memo.avantgardechan.com',
  },
]

export type SocialKind = 'github' | 'x'

export const socials: { kind: SocialKind; label: string; url: string }[] = [
  { kind: 'github', label: 'GitHub', url: 'https://github.com/nakakonakako' },
  { kind: 'x', label: 'X', url: 'https://x.com/Nakako_Ava' },
]
