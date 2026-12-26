import { useEffect, useRef } from 'react'
import { CREDIT_HANDLE, CREDIT_URL } from '../config/site'
import { templates } from '../templates'
import type { CardTemplate } from '../types'
import { prefersReducedMotion, tiltHandlers } from '../utils/motion'
import { CardStack } from './CardStack'

const SCISSORS_REST = 0.14

/** Eases the desk toward the pointer, then stops itself once everything has settled. */
function useDeskMotion() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const desk = ref.current
    if (!desk || prefersReducedMotion()) return

    const target = { x: 0, y: 0, cut: desk.clientWidth * SCISSORS_REST }
    const current = { x: 0, y: 0, cut: -90 }
    let frame = 0

    const step = () => {
      const dx = target.x - current.x
      const dy = target.y - current.y
      const cut = target.cut - current.cut
      current.x += dx * 0.09
      current.y += dy * 0.09
      current.cut += cut * 0.07
      desk.style.setProperty('--desk-x', current.x.toFixed(4))
      desk.style.setProperty('--desk-y', current.y.toFixed(4))
      desk.style.setProperty('--cut', `${current.cut.toFixed(1)}px`)
      // Blades open and close with distance travelled, so they only snip while moving.
      desk.style.setProperty('--snip', `${(Math.abs(Math.sin(current.cut / 22)) * 8).toFixed(1)}deg`)
      const settled = Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002 && Math.abs(cut) < 0.4
      frame = settled ? 0 : requestAnimationFrame(step)
    }
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(step)
    }
    const follow = (event: PointerEvent) => {
      const width = desk.clientWidth
      if (event.pointerType === 'mouse') {
        target.x = (event.clientX / width - 0.5) * 2
        target.y = (event.clientY / window.innerHeight - 0.5) * 2
      }
      target.cut = Math.min(Math.max(event.clientX, 24), width - 80)
      wake()
    }

    wake()
    window.addEventListener('pointermove', follow, { passive: true })
    window.addEventListener('pointerdown', follow, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', follow)
      window.removeEventListener('pointerdown', follow)
    }
  }, [])

  return ref
}

interface LandingProps {
  intro: boolean
  onBrowse: () => void
  onSelect: (template: CardTemplate) => void
  onRequest: () => void
}

export function Landing({ intro, onBrowse, onSelect, onRequest }: LandingProps) {
  const deskRef = useDeskMotion()

  return (
    <main ref={deskRef} className={`landing${intro ? ' landing--intro' : ''}`}>
      <div className="landing-content">
        <div className="landing-title">
          <h1>cool id <span>cards</span></h1>
          <svg className="landing-stamp" viewBox="0 0 128 56" aria-hidden="true">
            <g fill="none" stroke="currentColor" strokeWidth="4">
              <rect x="4" y="4" width="120" height="48" rx="4" />
              <rect x="10" y="10" width="108" height="36" strokeWidth="2.5" strokeDasharray="4 3" />
            </g>
            <text x="64" y="34" textAnchor="middle">APPROVED</text>
          </svg>
        </div>
        <p className="landing-tagline">make id cards for places that don’t exist</p>
        <div className="landing-actions">
          <button className="bevel-button primary-button landing-button" type="button" onClick={onBrowse}>
            <svg className="button-icon" viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
              <path fill="currentColor" d="M1 1h6v6H1zm8 0h6v6H9zM1 9h6v6H1zm8 0h6v6H9z" />
            </svg>
            browse templates
          </button>
          <button
            className="bevel-button landing-button landing-button--quiet"
            type="button"
            aria-haspopup="dialog"
            onClick={onRequest}
          >
            request a card
          </button>
        </div>
        <p className="creator-credit">
          come say hi, <a href={CREDIT_URL} target="_blank" rel="noopener noreferrer">{CREDIT_HANDLE}</a>
        </p>
      </div>

      <div className="desk" role="group" aria-label="templates">
        {templates.map((template) => (
          <button
            className={`desk-card desk-card--${template.id}`}
            key={template.id}
            type="button"
            aria-label={`open ${template.caption}`}
            onClick={() => onSelect(template)}
            {...tiltHandlers}
          >
            <span className="desk-card-float">
              <CardStack template={template} />
              {template.id === 'oscorp' && (
                <svg className="desk-paperclip" viewBox="0 0 28 64" aria-hidden="true">
                  <path d="M8 20v26a6 6 0 0 0 12 0V13a9 9 0 0 0-18 0v35a12 12 0 0 0 24 0V20" />
                </svg>
              )}
            </span>
          </button>
        ))}
      </div>

      <div className="cut-line" aria-hidden="true">
        <svg className="scissors" viewBox="0 0 76 58">
          <g className="scissors-arm scissors-arm--down">
            <path d="m24 19 48 20" />
            <circle cx="15" cy="15" r="9" />
          </g>
          <g className="scissors-arm scissors-arm--up">
            <path d="m24 39 48-20" />
            <circle cx="15" cy="43" r="9" />
          </g>
        </svg>
      </div>
    </main>
  )
}
