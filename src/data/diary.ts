import { getCollection } from 'astro:content'

export type DiaryEntry = {
  id: string
  date: string
  title: string
  summary: string
}

function firstParagraph(body: string) {
  const paragraph = body
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .find((block) => block && !block.startsWith('#'))
  if (!paragraph) return ''
  const text = paragraph.replace(/^[-*]\s+/gm, '').replace(/\s+/g, ' ')
  return text.length > 90 ? `${text.slice(0, 90)}…` : text
}

export async function getDiaryEntries(): Promise<DiaryEntry[]> {
  const entries = await getCollection('diary')
  return entries
    .map((entry) => ({
      id: entry.id,
      date: entry.id,
      title: entry.data.title,
      summary: entry.data.summary ?? firstParagraph(entry.body ?? ''),
    }))
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function formatDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  const weekday = ['日', '月', '火', '水', '木', '金', '土'][
    new Date(Date.UTC(year, month - 1, day)).getUTCDay()
  ]
  return `${year}年${month}月${day}日（${weekday}）`
}

export function formatShortDate(date: string) {
  const [, month, day] = date.split('-').map(Number)
  return `${month}/${day}`
}
