const focusByPhoto = {
  '/images/accueil.webp': '68%',
  '/images/notre-histoire.webp': '47%',
  '/images/programmes.webp': '66%',
  '/images/sinformer.webp': '23%',
  '/images/actualites.webp': '80%',
}

export default function PhotoHero({ src, transitionSrc, alt = '', focus = focusByPhoto[src] || '50%', children, className = '' }) {
  return (
    <section className={`photo-hero ${className}`} style={{ '--photo-focus': focus }}>
      <img className="photo-hero__image" src={src} alt={alt} loading="eager" fetchPriority="high" />
      {transitionSrc && <img className="opening-scene__next" src={transitionSrc} alt="" decoding="async" />}
      <div className="photo-hero__shade">
        <div className="photo-hero__content">{children}</div>
      </div>
    </section>
  )
}
