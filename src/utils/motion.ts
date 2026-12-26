import type { PointerEvent } from 'react'
import { flushSync } from 'react-dom'

export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Swap screens, morphing the shared card artwork where the browser supports it. */
export function changeScreen(update: () => void, scrollTop = 0) {
  const apply = () => {
    flushSync(update)
    window.scrollTo({ top: scrollTop, behavior: 'instant' })
    const heading = document.querySelector<HTMLElement>('main h1')
    heading?.setAttribute('tabindex', '-1')
    heading?.focus({ preventScroll: true })
  }

  if (!('startViewTransition' in document) || prefersReducedMotion()) {
    apply()
    return
  }

  const transition = document.startViewTransition(apply)
  // Both reject when a newer transition interrupts this one, which is fine.
  transition.ready.catch(() => {})
  transition.finished.catch(() => {})
}

const TILT_DEGREES = 9

/** Tilt a card toward the cursor. The listener sits on the still parent, so the hit area never moves. */
export const tiltHandlers = {
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || prefersReducedMotion()) return
    const element = event.currentTarget
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    element.style.setProperty('--tilt-x', `${(-y * TILT_DEGREES).toFixed(2)}deg`)
    element.style.setProperty('--tilt-y', `${(x * TILT_DEGREES).toFixed(2)}deg`)
    element.style.setProperty('--sheen-x', `${((x + 0.5) * 100).toFixed(1)}%`)
    element.style.setProperty('--sheen-y', `${((y + 0.5) * 100).toFixed(1)}%`)
  },
  onPointerLeave(event: PointerEvent<HTMLElement>) {
    event.currentTarget.style.removeProperty('--tilt-x')
    event.currentTarget.style.removeProperty('--tilt-y')
  },
}
