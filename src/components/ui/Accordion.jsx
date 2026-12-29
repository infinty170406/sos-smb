import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'

// Accordéon accessible, sans dépendance externe.
export default function Accordion({ items, className = '', defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={`divide-y divide-ink/10 border-y border-ink/10 ${className}`}>
      {items.map((item, index) => {
        const isOpen = open === index
        const panelId = `accordion-panel-${index}`
        const buttonId = `accordion-button-${index}`
        return (
          <div key={item.q || index}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : index)}
                className="flex w-full items-start justify-between gap-4 py-5 text-left transition-colors hover:text-forest"
              >
                <span className="text-[0.98rem] font-bold leading-snug text-ink">{item.q}</span>
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/15 text-forest">
                  {isOpen ? <Minus size={13} aria-hidden="true" /> : <Plus size={13} aria-hidden="true" />}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-8 text-sm leading-relaxed text-muted"
            >
              {item.a}
            </div>
          </div>
        )
      })}
    </div>
  )
}
