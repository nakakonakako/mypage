// 日記だけを main に直接コミットして push する。
// main への push で GitHub Actions がビルドとデプロイを行う。
// 日記以外の変更が混ざっているときは何もしない。
// 使い方: npm run diary:publish [-- --date 2026-11-28]
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'

const root = resolve(import.meta.dirname, '..')
const { values } = parseArgs({ options: { date: { type: 'string' } } })

const git = (...args) =>
  execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()
const fail = (message) => {
  console.error(message)
  process.exit(1)
}

const today = new Date()
const pad = (n) => String(n).padStart(2, '0')
const date =
  values.date ??
  `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`
const file = `content/diary/${date}.md`

if (!existsSync(resolve(root, file))) fail(`日記がありません: ${file}`)
if (git('branch', '--show-current') !== 'main') {
  fail('main ブランチで実行してください')
}

// 日記以外の変更があれば止める（他の変更を巻き込まないため）
// 行頭の状態記号の空白を消さないよう、ここだけ trim しない
const changed = execFileSync(
  'git',
  ['status', '--porcelain', '-z', '--untracked-files=all'],
  { cwd: root, encoding: 'utf8' },
)
  .split('\0')
  .filter(Boolean)
  .map((entry) => entry.slice(3))
const others = changed.filter((path) => !path.startsWith('content/diary/'))
if (others.length > 0) {
  fail(`日記以外の変更があるので中止しました:\n${others.join('\n')}`)
}
if (!changed.includes(file)) fail(`${file} に変更がありません`)

git('fetch', 'origin', 'main')
const behind = git('rev-list', '--count', 'HEAD..origin/main')
if (behind !== '0') {
  fail(
    'origin/main が先に進んでいます。git pull --ff-only してから再実行してください',
  )
}

const isNew = git('ls-files', '--', file) === ''
git('add', '--', file)
git('commit', '-m', `docs: ${date} の日記を${isNew ? '追加' : '更新'}`)
git('push', 'origin', 'main')
console.log(`公開しました: ${file}。GitHub Actions がデプロイします`)
