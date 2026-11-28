export type NavKey = 'home' | 'about' | 'works' | 'diary'

export const navItems: { key: NavKey; href: string; label: string }[] = [
  { key: 'home', href: '/', label: 'ホーム' },
  { key: 'about', href: '/about', label: '自己紹介' },
  { key: 'works', href: '/works', label: '作品' },
  { key: 'diary', href: '/diary', label: '日記' },
]
