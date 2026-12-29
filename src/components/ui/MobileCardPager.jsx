import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useAppSettings } from '../../i18n'

export default function MobileCardPager({ items = [], className = '', renderItem, getKey }) {
  const { lang, motionEnabled } = useAppSettings()
  const track = useRef(null)
  const [index, setIndex] = useState(0)
  const current = Math.min(index, items.length - 1)

  function updatePosition(event) {
    const rail = event.currentTarget
    if (rail.children.length < 2) return
    const stride = rail.children[1].offsetLeft - rail.children[0].offsetLeft
    if (stride > 0) setIndex(Math.round(rail.scrollLeft / stride))
  }

  function moveTo(next) {
    const rail = track.current
    rail.scrollTo({
      left: rail.children[next].offsetLeft - rail.children[0].offsetLeft,
      behavior: motionEnabled ? 'smooth' : 'instant',
    })
  }

  return (
    <>
      <div ref={track} onScroll={updatePosition} className={`card-collection ${className} ${items.length > 1 ? 'card-rail' : ''}`}>
        {items.map((item, position) => (
          <div className="h-full min-w-0" key={getKey ? getKey(item, position) : position}>
            {renderItem(item, position)}
          </div>
        ))}
      </div>
      {items.length > 1 && (
        <div className="rail-controls">
          <button type="button" disabled={current <= 0} onClick={() => moveTo(current - 1)} aria-label={lang === 'fr' ? 'Précédent' : 'Previous'}><ChevronLeft size={18} /></button>
          <span>{current + 1} / {items.length}</span>
          <button type="button" disabled={current >= items.length - 1} onClick={() => moveTo(current + 1)} aria-label={lang === 'fr' ? 'Suivant' : 'Next'}><ChevronRight size={18} /></button>
        </div>
      )}
    </>
  )
}
