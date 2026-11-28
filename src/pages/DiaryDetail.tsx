import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Link, useParams } from 'react-router-dom'
import { diaryEntries, formatDate } from '../data/diary'
import NotFound from './NotFound'

function DiaryDetail() {
  const { date } = useParams()
  const index = diaryEntries.findIndex((entry) => entry.date === date)
  if (index === -1) return <NotFound />

  const entry = diaryEntries[index]
  const newer = diaryEntries[index - 1]
  const older = diaryEntries[index + 1]

  return (
    <article>
      <Link to="/diary" className="text-sm text-stone-500 hover:text-stone-900">
        ← Diary
      </Link>
      <header className="mt-6">
        <time
          dateTime={entry.date}
          className="text-sm text-stone-500 tabular-nums"
        >
          {formatDate(entry.date)}
        </time>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">
          {entry.title}
        </h1>
      </header>

      <div className="prose prose-stone mt-8 max-w-none prose-headings:tracking-tight prose-a:underline-offset-4 prose-code:before:content-none prose-code:after:content-none">
        <Markdown remarkPlugins={[remarkGfm]}>{entry.body}</Markdown>
      </div>

      <nav className="mt-16 grid grid-cols-2 gap-4 border-t border-stone-200 pt-6 text-sm">
        <div>
          {older && (
            <Link
              to={`/diary/${older.date}`}
              className="text-stone-500 hover:text-stone-900"
            >
              ← {older.title}
            </Link>
          )}
        </div>
        <div className="text-right">
          {newer && (
            <Link
              to={`/diary/${newer.date}`}
              className="text-stone-500 hover:text-stone-900"
            >
              {newer.title} →
            </Link>
          )}
        </div>
      </nav>
    </article>
  )
}

export default DiaryDetail
