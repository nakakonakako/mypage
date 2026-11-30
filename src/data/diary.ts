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

// 文の途中で行が分かれにくいよう、句点ごとに分ける
export function splitSentences(text: string) {
  return text.match(/[^。]+。?/g) ?? []
}

// リンクやコードを含まない段落だけ、文ごとにまとめる。PC では文の途中で改行しにくくする
export function keepSentences(html: string) {
  return html.replace(
    /<p>([^<]+)<\/p>/g,
    (_, text: string) =>
      `<p>${splitSentences(text)
        .map((sentence) => `<span class="sentence">${sentence}</span>`)
        .join('')}</p>`,
  )
}

export function formatDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  return `${year}年${month}月${day}日`
}

export function formatShortDate(date: string) {
  const [, month, day] = date.split('-').map(Number)
  return `${month}/${day}`
}
