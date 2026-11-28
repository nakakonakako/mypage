import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { apps, profileLinks } from '../data/links'
import { diaryEntries, formatDate } from '../data/diary'
import { works } from '../data/works'

function Home() {
  const latestDiary = diaryEntries.slice(0, 3)

  return (
    <div className="space-y-16">
      <section>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          nakakonakako
        </h1>
        <p className="mt-3 leading-relaxed text-stone-600">
          情報工学を学びながら、Web アプリや機械学習まわりのものを作っています。
          <br className="hidden sm:inline" />
          作ったものと、日々やったことをここにまとめています。
        </p>
        <nav className="mt-4 flex gap-4 text-sm">
          {profileLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-500 underline-offset-4 hover:text-stone-900 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </section>

      <section>
        <div className="flex items-baseline justify-between">
          <SectionHeading>Works</SectionHeading>
          <Link
            to="/works"
            className="text-sm text-stone-500 hover:text-stone-900"
          >
            すべて見る →
          </Link>
        </div>
        <ul className="mt-4 divide-y divide-stone-200 border-y border-stone-200">
          {works.slice(0, 3).map((work) => (
            <li key={work.title}>
              <Link
                to={`/works#${encodeURIComponent(work.title)}`}
                className="flex flex-col gap-0.5 py-3 hover:bg-stone-100/60 sm:flex-row sm:items-baseline sm:gap-4"
              >
                <span className="shrink-0 font-medium">{work.title}</span>
                <span className="text-sm text-stone-500 sm:truncate">
                  {work.summary}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="flex items-baseline justify-between">
          <SectionHeading>Diary</SectionHeading>
          <Link
            to="/diary"
            className="text-sm text-stone-500 hover:text-stone-900"
          >
            すべて見る →
          </Link>
        </div>
        {latestDiary.length === 0 ? (
          <p className="mt-4 text-sm text-stone-500">まだ記事がありません。</p>
        ) : (
          <ul className="mt-4 divide-y divide-stone-200 border-y border-stone-200">
            {latestDiary.map((entry) => (
              <li key={entry.date}>
                <Link
                  to={`/diary/${entry.date}`}
                  className="flex flex-col gap-0.5 py-3 hover:bg-stone-100/60 sm:flex-row sm:items-baseline sm:gap-4"
                >
                  <time
                    dateTime={entry.date}
                    className="shrink-0 text-sm text-stone-500 tabular-nums"
                  >
                    {formatDate(entry.date)}
                  </time>
                  <span className="font-medium">{entry.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <SectionHeading>Apps</SectionHeading>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {apps.map((app) => (
            <li key={app.url}>
              <a
                href={app.url}
                className="group flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span className="flex items-center gap-2">
                  <span
                    className="size-2.5 rounded-full"
                    style={{ backgroundColor: app.accent }}
                    aria-hidden="true"
                  />
                  <span className="font-semibold">{app.name}</span>
                  <span
                    className="ml-auto text-stone-400 transition group-hover:translate-x-0.5 group-hover:text-stone-700"
                    aria-hidden="true"
                  >
                    →
                  </span>
                </span>
                <span className="mt-2 text-sm leading-relaxed text-stone-600">
                  {app.description}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Home
