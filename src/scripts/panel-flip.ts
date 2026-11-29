// PC 版でページを切り替えるとき、本文をグリッドのパネルに分けて
// 1 枚ずつひっくり返し、裏面に次のページを出す。
// Astro の ClientRouter が本文を差し替える前後のイベントで動く。
import type { TransitionBeforeSwapEvent } from 'astro:transitions/client'

const COLS = 4
const ROWS = 3
const FLIP_MS = 520
const STAGGER_MS = 55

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

function cleanup() {
  overlay?.remove()
  overlay = null
  document
    .querySelector<HTMLElement>('[data-pc-main]')
    ?.style.removeProperty('visibility')
}

document.addEventListener('astro:before-swap', (event) => {
  cleanup()
  const { newDocument } = event as TransitionBeforeSwapEvent
  const oldMain = document.querySelector<HTMLElement>('[data-pc-main]')
  const newMain = newDocument.querySelector<HTMLElement>('[data-pc-main]')
  if (!canAnimate() || !oldMain || !newMain) return

  const rect = oldMain.getBoundingClientRect()
  const left = rect.left
  const width = rect.width
  const height = innerHeight
  const oldContent = cloneContent(oldMain)
  const newContent = cloneContent(newMain)
  // 本文の上端が画面外に出ているときは、その分だけずらして今の見た目に合わせる
  const oldTop = rect.top

  const layer = document.createElement('div')
  layer.className = 'flip-layer'
  layer.setAttribute('aria-hidden', 'true')
  layer.inert = true
  Object.assign(layer.style, {
    left: `${left}px`,
    width: `${width}px`,
    height: `${height}px`,
  })

  const tileW = width / COLS
  const tileH = height / ROWS
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const x = col * tileW
      const y = row * tileH
      const tile = document.createElement('div')
      tile.className = 'flip-tile'
      Object.assign(tile.style, {
        left: `${x}px`,
        top: `${y}px`,
        width: `${Math.ceil(tileW)}px`,
        height: `${Math.ceil(tileH)}px`,
      })
      const card = document.createElement('div')
      card.className = 'flip-card'
      card.dataset.order = String(row + col)
      card.append(
        face(oldContent, width, x, y - oldTop, false),
        face(newContent, width, x, y, true),
      )
      tile.append(card)
      layer.append(tile)
    }
  }
  // body は差し替わるので、html 直下に置く
  document.documentElement.append(layer)
  overlay = layer
})

document.addEventListener('astro:after-swap', () => {
  const layer = overlay
  const main = document.querySelector<HTMLElement>('[data-pc-main]')
  if (!layer || !main) return
  main.style.visibility = 'hidden'

  const cards = [...layer.querySelectorAll<HTMLElement>('.flip-card')]
  const animations = cards.map((card) =>
    card.animate(
      [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-180deg)' }],
      {
        duration: FLIP_MS,
        delay: Number(card.dataset.order) * STAGGER_MS,
        easing: 'cubic-bezier(0.45, 0, 0.2, 1)',
        fill: 'forwards',
      },
    ),
  )
  Promise.all(animations.map((a) => a.finished))
    .catch(() => {})
    .finally(() => {
      if (overlay === layer) cleanup()
    })
})
