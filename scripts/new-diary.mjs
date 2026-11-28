// 今日の日記の下書きを content/diary/YYYY-MM-DD.md に作る。
// ~/web 配下など、指定したディレクトリ直下の各 Git リポジトリから今日の自分のコミットを集めて「やったこと」に並べる。
// 使い方: npm run diary:new [-- --dir ../ --date 2026-11-28]
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

const root = resolve(import.meta.dirname, '..')
const { values } = parseArgs({
  options: {
    dir: { type: 'string', default: resolve(root, '..') },
    date: { type: 'string' },
  },
})

const today = new Date()
const pad = (n) => String(n).padStart(2, '0')
const date =
  values.date ??
  `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  console.error(`日付は YYYY-MM-DD で指定してください: ${date}`)
  process.exit(1)
}

const file = join(root, 'content', 'diary', `${date}.md`)
if (existsSync(file)) {
  console.error(`すでにあります: ${file}`)
  process.exit(1)
}

const git = (cwd, args) =>
  execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()

const author = git(root, ['config', 'user.name'])
const sections = []
for (const name of readdirSync(values.dir).sort()) {
  const repo = join(values.dir, name)
  if (!existsSync(join(repo, '.git'))) continue
  let log
  try {
    log = git(repo, [
      'log',
      '--all',
      '--no-merges',
      `--author=${author}`,
      `--since=${date} 00:00`,
      `--until=${date} 23:59:59`,
      '--format=%s',
    ])
  } catch {
    continue
  }
  // squash merge の「(#84)」付きと元のコミットを 1 つにまとめる
  const subjects = [
    ...new Set(
      log
        .split('\n')
        .filter(Boolean)
        .map((s) => s.replace(/ \(#\d+\)$/, '')),
    ),
  ]
  if (subjects.length > 0) {
    sections.push(`### ${name}\n\n${subjects.map((s) => `- ${s}`).join('\n')}`)
  }
}

const body = [
  '---',
  'title: タイトル',
  '---',
  '',
  'ひとことで、今日なにをしたか。',
  '',
  '## やったこと',
  '',
  sections.length > 0 ? sections.join('\n\n') : '- ',
  '',
  '## メモ',
  '',
  '- ',
  '',
].join('\n')

writeFileSync(file, body)
console.log(`作成しました: ${file}`)
console.log(`コミットを拾ったリポジトリ: ${sections.length} 件`)
