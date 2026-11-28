export type NavKey = 'home' | 'about' | 'works' | 'diary'

export const navItems: { key: NavKey; href: string; label: string }[] = [
  { key: 'home', href: '/', label: 'Home' },
  { key: 'about', href: '/about', label: 'About' },
  { key: 'works', href: '/works', label: 'Works' },
  { key: 'diary', href: '/diary', label: 'Diary' },
]
