import { useEffect } from 'react'

function setMeta(attribute, key, content) {
  if (!content) return
  let node = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!node) {
    node = document.createElement('meta')
    node.setAttribute(attribute, key)
    document.head.appendChild(node)
  }
  node.setAttribute('content', content)
}

// Applique le titre et les métadonnées de la page courante.
export default function usePageMeta({ title, description, siteName }) {
  useEffect(() => {
    const fullTitle = title && siteName && title !== siteName ? `${title} · ${siteName}` : title || siteName
    if (fullTitle) document.title = fullTitle

    setMeta('name', 'description', description)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:type', 'website')
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
  }, [title, description, siteName])
}
