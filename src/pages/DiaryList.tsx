import { Link } from 'react-router-dom'
import { diaryEntries, formatDate } from '../data/diary'

function DiaryList() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Diary</h1>
      <p className="mt-2 text-stone-600">今日やったことの記録</p>

      {diaryEntries.length === 0 ? (
        <p className="mt-10 text-sm text-stone-500">まだ記事がありません。</p>
      ) : (
        <ul className="mt-10 space-y-3">
          {diaryEntries.map((entry) => (
            <li key={entry.date}>
              <Link
                to={`/diary/${entry.date}`}
                className="block rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-stone-300 hover:shadow-md"
              >
                <time
                  dateTime={entry.date}
                  className="text-xs text-stone-500 tabular-nums"
                >
                  {formatDate(entry.date)}
                </time>
                <h2 className="mt-1 font-semibold">{entry.title}</h2>
                {entry.summary && (
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                    {entry.summary}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default DiaryList
