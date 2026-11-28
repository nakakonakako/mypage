import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Tag from '../components/Tag'
import { works } from '../data/works'

function Works() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [hash])

  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight">Works</h1>
      <p className="mt-2 text-stone-600">作ったもの・取り組んだもの</p>

      <div className="mt-10 space-y-6">
        {works.map((work) => (
          <article
            key={work.title}
            id={work.title}
            className="scroll-mt-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-500">
              <span className="font-medium text-stone-700">
                {work.category}
              </span>
              <span>{work.period}</span>
            </div>
            <h2 className="mt-1 text-lg font-semibold">{work.title}</h2>
            <p className="mt-2 leading-relaxed text-stone-700">
              {work.summary}
            </p>

            <ul className="mt-4 list-disc space-y-1 pl-5 text-sm leading-relaxed text-stone-600 marker:text-stone-300">
              {work.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {work.tech.map((tech) => (
                <Tag key={tech}>{tech}</Tag>
              ))}
            </div>

            {work.links.length > 0 && (
              <div className="mt-5 flex gap-4 border-t border-stone-100 pt-4 text-sm">
                {work.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-stone-700 underline-offset-4 hover:text-stone-950 hover:underline"
                  >
                    {link.label} ↗
                  </a>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

export default Works
