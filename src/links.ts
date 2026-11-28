export type AppLink = {
  name: string
  description: string
  url: string
  accent: string
}

export const apps: AppLink[] = [
  {
    name: 'AI家計簿',
    description: 'レシートを撮影して AI で読み取り、支出を記録・集計',
    url: 'https://receipt.avantgardechan.com',
    accent: '#2563eb',
  },
  {
    name: '単価メモ',
    description: '買い物の単価を記録して、店ごと・商品ごとに比較',
    url: 'https://memo.avantgardechan.com',
    accent: '#059669',
  },
]

export const profileLinks = [
  { label: 'GitHub', url: 'https://github.com/nakakonakako' },
]
