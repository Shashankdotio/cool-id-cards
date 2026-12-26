import { templates } from '../templates'
import type { CardTemplate } from '../types'
import { tiltHandlers } from '../utils/motion'
import { CardStack } from './CardStack'

interface GalleryProps {
  onBack: () => void
  onSelect: (template: CardTemplate) => void
  onRequest: () => void
}

export function Gallery({ onBack, onSelect, onRequest }: GalleryProps) {
  return (
    <main className="screen gallery-screen">
      <button className="text-link" type="button" onClick={onBack}>← back</button>
      <h1 className="screen-title">templates</h1>
      <div className="template-grid">
        {templates.map((template) => {
          const [source, name] = template.caption.split(': ')
          return (
            <button
              className={`template-tile template-tile--${template.orientation}`}
              key={template.id}
              type="button"
              onClick={() => onSelect(template)}
              aria-label={`open ${template.caption}`}
              {...tiltHandlers}
            >
              <span className="template-stage">
                <CardStack template={template} />
              </span>
              <span className="template-label">
                <span className="template-name">{name ?? source}</span>
                <span className="template-meta">
                  {name && <span className="template-source">{source}</span>}
                  <span className="template-action">
                    customize
                    <svg viewBox="0 0 16 10" aria-hidden="true">
                      <path d="M1 5h13M10 1l4 4-4 4" />
                    </svg>
                  </span>
                </span>
              </span>
            </button>
          )
        })}
      </div>
      <p className="gallery-coming-soon">
        more id-cards coming soon!{' '}
        <button className="inline-link" type="button" aria-haspopup="dialog" onClick={onRequest}>
          request a card
        </button>
      </p>
    </main>
  )
}
