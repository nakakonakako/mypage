// PC 版でページを切り替えるとき、本文をグリッドのパネルに分けて
// 1 枚ずつひっくり返し、裏面に次のページを出す。
// Astro の ClientRouter が本文を差し替える前後のイベントで動く。
import type { TransitionBeforeSwapEvent } from 'astro:transitions/client'
import { anchorScrollTop } from './anchor-scroll'

const COLS = 6
const ROWS = 4
const FLIP_MS = 380
const STAGGER_MS = 28

const canAnimate = () =>
  matchMedia('(min-width: 1024px)').matches &&
  !matchMedia('(prefers-reduced-motion: reduce)').matches

// id の重複と、裏で読まれる文字を避けるための複製
function cloneContent(main: Element) {
  const copy = main.cloneNode(true) as HTMLElement
  copy.removeAttribute('id')
  for (const el of copy.querySelectorAll('[id]')) el.removeAttribute('id')
  return copy
}

// 画面より下にある要素を複製から外す。パネルの枚数分複製するので、量を減らして軽くする。
// 横並び（flex や grid）の中や、その子孫で外すと、残った要素の幅や位置が変わる。
// 本文から上下に積み重なるだけの所（block）が続く範囲でだけ外す
function prune(
  original: Element,
  copy: Element,
  bottom: number,
  inFlow = true,
) {
  const display = getComputedStyle(original).display
  const stacked =
    inFlow && ['block', 'flow-root', 'list-item'].includes(display)
  const originals = [...original.children]
  const copies = [...copy.children]
  originals.forEach((child, i) => {
    const rect = child.getBoundingClientRect()
    if (stacked && rect.top > bottom) copies[i]?.remove()
    else if (rect.bottom > bottom) prune(child, copies[i], bottom, stacked)
  })
}

function targetScroll(
  measure: HTMLElement,
  mainDocTop: number,
  to: URL,
  navigationType: string,
) {
  const maxScroll = Math.max(0, mainDocTop + measure.offsetHeight - innerHeight)
  const clamp = (value: number) => Math.min(Math.max(value, 0), maxScroll)
  if (navigationType === 'traverse') {
    return clamp(Number(history.state?.scrollY) || 0)
  }
  const id = decodeURIComponent(to.hash.slice(1))
  const target = id
    ? measure.querySelector<HTMLElement>(`#${CSS.escape(id)}`)
    : null
  if (!target) return 0
  const offset =
    target.getBoundingClientRect().top - measure.getBoundingClientRect().top
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  // 移動後の本物のページと同じく、リンク先を真ん中に置く
  return anchorScrollTop(
    mainDocTop + offset,
    target.offsetHeight,
    margin,
    maxScroll,
  )
}

function face(
  content: HTMLElement,
  width: number,
  offsetX: number,
  offsetY: number,
  back: boolean,
) {
  const el = document.createElement('div')
  el.className = back ? 'flip-face flip-back' : 'flip-face'
  const inner = content.cloneNode(true) as HTMLElement
  inner.style.width = `${width}px`
  inner.style.transform = `translate(${-offsetX}px, ${-offsetY}px)`
  el.append(inner)
  return el
}

let overlay: HTMLElement | null = null
let markerTop: number | null = null

const marker = () =>
  [...document.querySelectorAll<HTMLElement>('[data-nav-marker]')].find(
    (el) => el.offsetParent,
  )
let swapped: () => void = () => {}

function cleanup() {
  overlay?.remove()
  overlay = null
}

function flip(layer: HTMLElement, swapDone: Promise<void>) {
  const cards = [...layer.querySelectorAll<HTMLElement>('.flip-card')]
  return cards.map((card) => {
    const animation = card.animate(
      [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-180deg)' }],
      {
        duration: FLIP_MS,
        delay: Number(card.dataset.order) * STAGGER_MS,
        easing: 'cubic-bezier(0.45, 0, 0.2, 1)',
        fill: 'forwards',
      },
    )
    // 複製は 3D で描かれるぶん文字の見え方が本物と少し違う。
    // 裏返り終えたパネルから外して、下にある本物のページを見せる
    animation.addEventListener('finish', () => {
      swapDone.then(() => card.parentElement?.remove())
    })
    return animation
  })
}
document.addEventListener('astro:before-swap', (event) => {
  cleanup()
  const { newDocument, viewTransition, to, navigationType } =
    event as TransitionBeforeSwapEvent
  // ブラウザの View Transition は新しい画面を撮る間に描画が止まり、パネルの動き出しが遅れる。
  // 使わずに、パネルとメニューの印は自前で動かす
  viewTransition.ready.catch(() => {})
  viewTransition.skipTransition()
  markerTop = marker()?.getBoundingClientRect().top ?? null
  const oldMain = document.querySelector<HTMLElement>('[data-pc-main]')
  const newMain = newDocument.querySelector<HTMLElement>('[data-pc-main]')
  if (!canAnimate() || !oldMain || !newMain) return

  const rect = oldMain.getBoundingClientRect()
  const left = rect.left
  const width = rect.width
  const height = innerHeight
  // 本文の上端が画面外に出ているときは、その分だけずらして今の見た目に合わせる
  const oldTop = rect.top
  const mainDocTop = rect.top + scrollY
  const oldContent = cloneContent(oldMain)
  prune(oldMain, oldContent, height)

  const layer = document.createElement('div')
  layer.className = 'flip-layer'
  layer.setAttribute('aria-hidden', 'true')
  layer.inert = true
  Object.assign(layer.style, {
    left: `${left}px`,
    width: `${width}px`,
    height: `${height}px`,
  })

  // 次のページは一度だけ見えない状態で並べて、画面に入る分を測ってから複製する
  const measure = newMain.cloneNode(true) as HTMLElement
  Object.assign(measure.style, {
    position: 'absolute',
    top: '0',
    width: `${width}px`,
    visibility: 'hidden',
  })
  // body は差し替わるので、html 直下に置く
  document.documentElement.append(layer)
  layer.append(measure)
  // 移動後のスクロール位置。#付きのリンクはその要素の位置、戻る・進むは前に見ていた位置になる
  const newScroll = targetScroll(measure, mainDocTop, to, navigationType)
  const newTop = mainDocTop - newScroll
  const newContent = cloneContent(measure)
  newContent.removeAttribute('style')
  prune(
    measure,
    newContent,
    measure.getBoundingClientRect().top - newTop + height,
  )
  measure.remove()

  // パネルの位置と大きさは整数にして、文字が半端な位置に描かれないようにする
  const edgeX = (col: number) => Math.round((width * col) / COLS)
  const edgeY = (row: number) => Math.round((height * row) / ROWS)
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const x = edgeX(col)
      const y = edgeY(row)
      const tile = document.createElement('div')
      tile.className = 'flip-tile'
      Object.assign(tile.style, {
        left: `${x}px`,
        top: `${y}px`,
        width: `${edgeX(col + 1) - x}px`,
        height: `${edgeY(row + 1) - y}px`,
      })
      const card = document.createElement('div')
      card.className = 'flip-card'
      card.dataset.order = String(row + col)
      card.append(
        face(oldContent, width, x, y - oldTop, false),
        face(newContent, width, x, y - newTop, true),
      )
      tile.append(card)
      layer.append(tile)
    }
  }
  overlay = layer

  // 本文の差し替えを待たずに裏返し始める。片付けは、裏返しと差し替えの両方が済んでから
  const swapDone = new Promise<void>((resolve) => (swapped = resolve))
  const animations = flip(layer, swapDone)
  Promise.all([swapDone, ...animations.map((a) => a.finished)])
    .catch(() => {})
    .finally(() => {
      if (overlay === layer) cleanup()
    })
})

document.addEventListener('astro:after-swap', () => {
  // メニューの現在地の印を、前のページの位置から滑らかに動かす
  const current = marker()
  if (current && markerTop !== null && canAnimate()) {
    const delta = markerTop - current.getBoundingClientRect().top
    if (delta) {
      current.animate(
        [{ transform: `translateY(${delta}px)` }, { transform: 'none' }],
        { duration: 350, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
      )
    }
  }
  markerTop = null

  // 新しい本文はパネルの下に置いたまま見せ、裏返り終えたパネルから順に外す
  if (overlay) swapped()
})
