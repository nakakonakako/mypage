// #付きのリンクで移動したとき、リンク先を画面の上端ではなく真ん中に置く。
// ページの一番上に近い要素は、真ん中まで下げられないのでページの先頭になる。
import type { TransitionBeforeSwapEvent } from 'astro:transitions/client'

/** リンク先を真ん中に置くときのスクロール位置。0 から maxScroll の範囲に収める */
export function anchorScrollTop(
  targetTop: number,
  targetHeight: number,
  margin: number,
  maxScroll: number,
) {
  const space = innerHeight - targetHeight
  // 画面より背の高い要素は、真ん中に置くと上が切れるので上端に合わせる
  const offset = space > margin * 2 ? space / 2 : margin
  return Math.min(Math.max(targetTop - offset, 0), maxScroll)
}

function scrollToAnchor(hash: string) {
  const target = document.getElementById(decodeURIComponent(hash.slice(1)))
  if (!target?.offsetParent) return
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  const top = anchorScrollTop(
    target.getBoundingClientRect().top + scrollY,
    target.offsetHeight,
    margin,
    document.documentElement.scrollHeight - innerHeight,
  )
  scrollTo({ top, behavior: 'instant' })
}

let pendingHash = ''
document.addEventListener('astro:before-swap', (event) => {
  const { to, navigationType } = event as TransitionBeforeSwapEvent
  // 戻る・進むは前に見ていた位置に戻すので触らない
  pendingHash = navigationType === 'traverse' ? '' : to.hash
})
// ClientRouter がリンク先へスクロールした直後、描画される前に置き直す
document.addEventListener('astro:after-swap', () => {
  if (pendingHash) scrollToAnchor(pendingHash)
  pendingHash = ''
})
// URL を直接開いたときも同じ位置にする
if (location.hash) scrollToAnchor(location.hash)
