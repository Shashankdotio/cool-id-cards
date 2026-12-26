import { useState } from 'react'
import type { CardTemplate } from '../types'

const thumbnails: Record<string, { front: string; back: string }> = {
  oscorp: {
    front: '/thumbnails/oscorp/oscorp_thumbnail_front.jpg',
    back: '/thumbnails/oscorp/oscorp_thumbnail_back.png',
  },
  'loki-tva': {
    front: '/templates/tva/loki_tva_id_front.webp',
    back: '/templates/tva/loki_tva_id_back.webp',
  },
  'tyler-call-me-if-you-get-lost': {
    front: '/thumbnails/tylerthecreator/tyler_thumbnail_front.jpg',
    back: '/thumbnails/tylerthecreator/tyler_thumbnail_back.png',
  },
  'dunder-mifflin': {
    front: '/thumbnails/dundermifflin/dundermifflin_thumbnail_front.jpg',
    back: '/thumbnails/dundermifflin/dundermifflin_thumbnail_back.png',
  },
}

/** The finished card, front over back. Shared by the homepage and gallery so it can move between them. */
export function CardStack({ template }: { template: CardTemplate }) {
  const [failed, setFailed] = useState(false)
  const art = thumbnails[template.id]
  const front = art && !failed ? art.front : template.front.backgroundImage
  const back = art && !failed ? art.back : template.back.backgroundImage

  return (
    <span className={`card-stack card-stack--${template.orientation} card-stack--${template.id}`}>
      <span
        className="card-stack-side card-stack-back"
        style={{ viewTransitionName: `${template.id}-back` }}
      >
        <img src={back} alt="" draggable={false} onError={() => setFailed(true)} />
      </span>
      <span
        className="card-stack-side card-stack-front"
        style={{ viewTransitionName: `${template.id}-front` }}
      >
        <img src={front} alt="" draggable={false} onError={() => setFailed(true)} />
      </span>
    </span>
  )
}
