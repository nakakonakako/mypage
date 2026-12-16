export type NavKey = 'about' | 'works'

export const navItems: { key: NavKey; href: string; label: string }[] = [
  { key: 'about', href: '/', label: 'About' },
  { key: 'works', href: '/works', label: 'Works' },
]
