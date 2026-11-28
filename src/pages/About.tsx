import SectionHeading from '../components/SectionHeading'
import Tag from '../components/Tag'
import { certificates, courses, education } from '../data/profile'
import type { TimelineItem } from '../data/profile'

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="mt-4 divide-y divide-stone-200 border-y border-stone-200">
      {items.map((item) => (
        <li
          key={`${item.period}-${item.title}`}
          className="flex flex-col gap-0.5 py-3 sm:flex-row sm:gap-6"
        >
          <span className="shrink-0 text-sm text-stone-500 tabular-nums sm:w-32">
            {item.period}
          </span>
          <span>
            <span className="font-medium">{item.title}</span>
            {item.detail && (
              <span className="mt-0.5 block text-sm text-stone-600">
                {item.detail}
              </span>
            )}
          </span>
        </li>
      ))}
    </ol>
  )
}

function About() {
  return (
    <div className="space-y-14">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">About</h1>
        <p className="mt-2 leading-relaxed text-stone-600">
          {
            '情報工学を専攻する学生です。機械学習（手話認識・画像認識）の研究と、個人での Web アプリ開発をしています。'
          }
        </p>
      </div>

      <section>
        <SectionHeading>Education</SectionHeading>
        <Timeline items={education} />
      </section>

      <section>
        <SectionHeading>Certificates</SectionHeading>
        <Timeline items={certificates} />
      </section>

      <section>
        <SectionHeading>Courses</SectionHeading>
        <p className="mt-3 text-sm text-stone-600">受講した主な講座</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {courses.map((course) => (
            <Tag key={course}>{course}</Tag>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
