export type DiaryEntry = {
  date: string
  title: string
  summary: string
  body: string
}

const files = import.meta.glob('../../content/diary/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

function parseFrontmatter(raw: string) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { meta: {} as Record<string, string>, body: raw }

  const meta: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const index = line.indexOf(':')
    if (index === -1) continue
    meta[line.slice(0, index).trim()] = line.slice(index + 1).trim()
  }
  return { meta, body: match[2] }
}

function firstParagraph(body: string) {
  const paragraph = body
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .find((block) => block && !block.startsWith('#'))
  if (!paragraph) return ''
  const text = paragraph.replace(/^[-*]\s+/gm, '').replace(/\s+/g, ' ')
  return text.length > 80 ? `${text.slice(0, 80)}…` : text
}

export const diaryEntries: DiaryEntry[] = Object.entries(files)
  .map(([path, raw]) => {
    const date = path.split('/').pop()!.replace(/\.md$/, '')
    const { meta, body } = parseFrontmatter(raw)
    return {
      date,
      title: meta.title || date,
      summary: meta.summary || firstParagraph(body),
      body,
    }
  })
  .sort((a, b) => b.date.localeCompare(a.date))

export function formatDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  const weekday = ['日', '月', '火', '水', '木', '金', '土'][
    new Date(year, month - 1, day).getDay()
  ]
  return `${year}年${month}月${day}日（${weekday}）`
}
