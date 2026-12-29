import PhotoHero from '../components/ui/PhotoHero'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, MessageCircle, Phone, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import BreathingWidget from '../components/ui/BreathingWidget'
import CoverArt from '../components/art/CoverArt'
import { contactDetails, facts, formatFcfa, newsArticles, organization, programs, resources, shopProducts, thematicAxes, thematicCategories } from '../data/siteContent'
import '../styles/editorial.css'

const chapterImages = ['/images/accueil.webp', '/images/programmes.webp', '/images/notre-histoire.webp']

function TextLink({ to, children, className = '' }) {
  return <Link to={to} className={'story-link ' + className}>{children}<ArrowUpRight size={18} aria-hidden="true" /></Link>
}

function Photo({ src, alt = '', className = '', priority = false }) {
  return <figure className={'story-photo ' + className}><img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" /></figure>
}

function Chapter({ label, title, lead, children, className = '', id }) {
  return <section className={'story-chapter ' + className} id={id}><div className="story-wrap">
    {label && <p className="story-kicker"><span aria-hidden="true" />{label}</p>}
    {title && <h2 className="story-heading">{title}</h2>}
    {lead && <p className="story-lead">{lead}</p>}
    {children}
  </div></section>
}

// Natural scrolling; the visual follows the visible chapter rather than intercepting scroll.
function MissionStory({ words, steps, label, lead, motionEnabled }) {
  const refs = useRef([])
  const [active, setActive] = useState(0)
  useEffect(() => {
    if (!motionEnabled || !window.matchMedia('(min-width: 900px)').matches) return
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const middle = window.innerHeight * .54
        const positions = refs.current.map(el => el ? Math.abs(el.getBoundingClientRect().top + el.offsetHeight / 2 - middle) : Infinity)
        const nearest = positions.indexOf(Math.min(...positions))
        if (nearest >= 0) setActive(nearest)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [motionEnabled])

  return <section id="mission" className="story-mission">
    <div className="story-wrap">
      <p className="story-kicker"><span aria-hidden="true" />{label}</p>
      <div className="story-mission-title"><h2 className="story-heading">{lead}</h2></div>
      <div className="story-mission-grid">
        <div className="story-mission-visual" aria-hidden="true">
          {chapterImages.map((src, i) => <img key={src} src={src} alt="" loading="lazy" className={active === i ? 'is-visible' : ''}/>)}
          <div className="story-mission-index"><span>0{active + 1}</span><span> / 03</span></div>
          <div className="story-progress">{words.map((word, i) => <span key={word} className={active === i ? 'is-active' : ''}/>)}</div>
        </div>
        <div className="story-steps">
          {words.map((word, i) => <article className={'story-step ' + (active === i ? 'is-active' : '')} key={word} ref={el => { refs.current[i] = el }}>
            <Photo src={chapterImages[i]} className="story-step-mobile"/>
            <span className="story-step-number">0{i + 1} / 03</span>
            <h3>{word}<i>.</i></h3>
            <p>{steps[i].text}</p>
          </article>)}
        </div>
      </div>
    </div>
  </section>
}

function OpeningScene({ enabled, children }) {
  const trackRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    const track = trackRef.current
    const cover = track.firstElementChild
    let frame = 0
    function paint() {
      frame = 0
      const bounds = track.getBoundingClientRect()
      if (bounds.bottom <= 0 || bounds.top > window.innerHeight) return
      const image = cover.getBoundingClientRect()
      const travel = bounds.height - image.height
      const progress = travel > 0 ? Math.min(1, Math.max(0, (image.top - bounds.top) / travel)) : 0
      track.style.setProperty('--scene-progress', progress.toFixed(4))
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(track)
    observer.observe(cover)
    window.addEventListener('scroll', schedule, { passive: true })
    paint()
    return () => {
      window.removeEventListener('scroll', schedule)
      observer.disconnect()
      cancelAnimationFrame(frame)
      track.style.removeProperty('--scene-progress')
    }
  }, [enabled])

  return <div ref={trackRef} className={enabled ? 'opening-scene is-animated' : 'opening-scene'}>{children}</div>
}

export default function HomePage() {
  const { t, copy, localized, formatDate, motionEnabled, lang } = useAppSettings()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')
  const [expanded, setExpanded] = useState(false)
  const home = copy.home
  const fr = lang === 'fr'
  const text = (frText, enText) => fr ? frText : enText
  usePageMeta({title: t.meta.siteName, description: home.meta.description, siteName: t.meta.siteName})
  const axes = useMemo(() => thematicAxes.filter(axis => (category === 'all' || axis.category === category) && (!query.trim() || (localized(axis.title) + ' ' + localized(axis.desc)).toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))), [category, query, localized])
  const displayedAxes = expanded || query.trim() || category !== 'all' ? axes : axes.slice(0, 6)
  const [featured, ...articles] = newsArticles
  const words = localized(organization.motto).split(' — ')

  return <div className="story-home">
    <OpeningScene enabled={motionEnabled}>
    <PhotoHero transitionSrc={motionEnabled ? "/images/sinformer.webp" : undefined} className="story-cover" src="/images/accueil.webp" focus="68%" alt={text('Deux personnes échangent dans un jardin lumineux.', 'Two people talking in a sunlit garden.')}>
          <p className="story-kicker"><span aria-hidden="true"/>{home.hero.eyebrow}</p>
          <h1>{text('Vous n’avez pas à tout porter', 'You don’t have to carry it all')} <em>{text('seul·e.', 'alone.')}</em></h1>
          <p className="story-lead">{home.hero.lead}</p>
          <div className="story-hero-actions">
            <Link className="story-button" to="/contact">{text('Parler à quelqu’un', 'Talk to someone')}<ArrowRight size={20} aria-hidden="true"/></Link>
            <TextLink to="/qui-sommes-nous">{home.hero.secondary}</TextLink>
          </div>
          <a className="story-call" href={contactDetails.lines[0].href}><Phone size={15} aria-hidden="true"/>{contactDetails.lines[0].number}</a>
          <a href="#rencontre" className="cover-scroll" aria-label={home.hero.scroll}><ArrowDown size={21}/></a>
    </PhotoHero>
    </OpeningScene>

    <section id="rencontre" className="story-intro">
      <div className="story-wrap story-intro-grid">
        <div className="story-intro-photo"><Photo src="/images/sinformer.webp" alt={text('Deux personnes prennent un moment pour lire et échanger.', 'Two people reading and talking together.')}/><span className="story-photo-caption">{localized(contactDetails.location)}</span></div>
        <div className="story-intro-copy">
          <p className="story-kicker"><span aria-hidden="true"/>{home.intro.eyebrow}</p>
          <h2 className="story-heading">{text('Une présence qui accompagne.', 'A presence that cares.')}</h2>
          <p className="story-lead">{home.intro.p1}</p>
          <p>{home.intro.lead}</p>
          <TextLink to="/qui-sommes-nous">{home.intro.cta}</TextLink>
        </div>
      </div>
      <div className="story-wrap story-paths">
        {home.paths.items.map(item => <Link to={item.to} className="story-path" key={item.to}><div><h3>{item.title}</h3><p>{item.text}</p></div><ArrowUpRight size={22} aria-hidden="true"/></Link>)}
      </div>
    </section>

    <MissionStory words={words} steps={home.listening.steps} label={home.listening.eyebrow} lead={text('Trois mots. Une même conviction.', 'Three words. One shared conviction.')} motionEnabled={motionEnabled}/>

    <Chapter id="actions" label={home.programs.eyebrow} title={text('Des actions qui changent le quotidien.', 'Actions that make a difference.')} lead={home.programs.lead} className="story-programs">
      <div className="story-feature">
        <Photo src="/images/programmes.webp" alt={text('Un groupe échange en plein air.', 'A group talking outdoors.')}/>
        <div><h3>{localized(programs[0].title)}</h3><p>{localized(programs[0].text)}</p><TextLink to="/programmes">{home.programs.cta}</TextLink></div>
      </div>
      <div className="story-program-list">{programs.slice(1,4).map(p => <Link to="/programmes" className="story-path" key={p.id}><div><h3>{localized(p.title)}</h3><p>{localized(p.text)}</p></div><ArrowUpRight size={21} aria-hidden="true"/></Link>)}</div>
      <div className="story-axis" id="axes">
        <div className="story-axis-head"><h3>{home.domains.title}</h3><TextLink to="/programmes#axes">{home.domains.cta}</TextLink></div>
        <p>{home.domains.lead}</p>
        <div className="story-controls">
          <div className="story-tabs" role="group" aria-label={t.common.filters}>{thematicCategories.map(item => <button key={item.id} aria-pressed={category === item.id} onClick={() => {setCategory(item.id);setExpanded(false)}}>{localized(item.label)}</button>)}</div>
          <label className="story-search"><Search size={17} aria-hidden="true"/><span className="sr-only">{home.domains.searchPlaceholder}</span><input value={query} onChange={e => setQuery(e.target.value)} type="search" placeholder={home.domains.searchPlaceholder}/></label>
        </div>
        <div className="story-axis-grid">{displayedAxes.map(axis => <article key={axis.id}><span>{String(axis.id).padStart(2,'0')}</span><h4>{localized(axis.title)}</h4><p>{localized(axis.desc)}</p></article>)}</div>
        <p className="story-count" role="status">{axes.length ? displayedAxes.length+' / '+axes.length+' '+home.domains.count : home.domains.empty}</p>
        {!query.trim() && category === 'all' && axes.length>6 && <button className="story-outline" onClick={() => setExpanded(v=>!v)}>{expanded ? text('Afficher moins', 'Show less') : text('Afficher les 22 axes', 'Show all 22 areas')}</button>}
      </div>
    </Chapter>

    <section className="story-breath">
      <div className="story-wrap story-breath-grid">
        <div><p className="story-kicker"><span aria-hidden="true"/>{home.listening.breathingTitle}</p><h2 className="story-heading">{text('Prenons un instant.', 'Let’s take a moment.')}</h2><p className="story-lead">{home.listening.breathingText}</p><TextLink to="/contact">{home.hero.primary}</TextLink></div>
        <BreathingWidget/>
      </div>
    </section>

    <Chapter label={text('La confiance se construit', 'Trust is built')} title={text('Parce que la santé est d’abord mentale.', 'Because health begins with the mind.')} className="story-trust">
      <div className="story-facts">{facts.map(fact => <div key={fact.value}><strong>{fact.value}</strong><span>{localized(fact.label)}</span></div>)}</div>
      <div className="story-resource-grid">
        <div><p className="story-kicker"><span aria-hidden="true"/>{home.news.eyebrow}</p>
          {featured && <Link className="story-featured-news" to={'/article/'+featured.slug}><Photo src="/images/actualites.webp" alt=""/><span className="story-note">{localized(featured.category)} · {formatDate(featured.date)}</span><h3>{localized(featured.title)} <ArrowUpRight size={22}/></h3></Link>}
          {articles.filter(article => article.slug !== featured?.slug).slice(0,2).map(a => <Link className="story-small-link" key={a.slug} to={'/article/'+a.slug}>{localized(a.title)}<ArrowUpRight size={17}/></Link>)}
          <TextLink to="/actualites">{home.news.cta}</TextLink>
        </div>
        <div><p className="story-kicker"><span aria-hidden="true"/>{home.resources.eyebrow}</p><h3 className="story-side-title">{home.resources.title}</h3>
          <div>{resources.slice(0,3).map(r => <Link className="story-resource" to={'/s-informer/'+r.slug} key={r.slug}><div className="story-resource-art"><CoverArt variant={r.art} alt="" className="h-full w-full"/></div><div><span className="story-note">{localized(r.type)} · {r.readTime} {t.common.minRead}</span><h4>{localized(r.title)}</h4></div><ArrowUpRight size={18}/></Link>)}</div>
          <TextLink to="/s-informer">{home.resources.cta}</TextLink>
        </div>
      </div>
    </Chapter>

    <Chapter id="soutenir" label={t.shop.title} title={text('Des gestes qui ont du sens.', 'Small gestures, meaningful impact.')} className="story-shop">
      <div className="story-shop-grid">{shopProducts.slice(0,4).map(p => <Link to="/boutique" key={p.id} className="story-product"><Photo src={p.images[0].src} alt={localized(p.title)}/><span>{localized(p.title)}</span><strong>{formatFcfa(p.price)} <ArrowUpRight size={16}/></strong></Link>)}</div>
      <TextLink to="/boutique">{text('Découvrir la boutique solidaire', 'Explore the solidarity shop')}</TextLink>
    </Chapter>

    <section className="story-finale">
      <div className="story-wrap story-finale-grid">
        <div><p className="story-kicker"><span aria-hidden="true"/>{home.engage.eyebrow}</p><h2>{text('Ensemble, faisons place à l’espoir.', 'Together, let’s make room for hope.')}</h2><p>{home.engage.lead}</p><Link className="story-button story-button-light" to="/contact">{text('Trouver de l’aide', 'Find support')}<ArrowRight size={19}/></Link></div>
        <div className="story-finale-links">
          {[['/contact',home.donate.secondary],['/benevolat',home.engage.volunteerTitle],['/faire-un-don',home.donate.primary],['/contact',home.engage.partnerTitle]].map(([to,label])=><Link to={to} key={label}>{label}<ArrowUpRight size={24}/></Link>)}
          <p>{home.helpBand.note}</p>
          <div className="story-finale-contact"><a href={contactDetails.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/>{home.helpBand.whatsapp}</a><a href={contactDetails.emailHref}><Mail size={18}/>{home.helpBand.email}</a></div>
        </div>
      </div>
    </section>
  </div>
}
