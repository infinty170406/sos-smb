import { ChevronRight, Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppSettings } from '../../i18n'
import PhotoHero from './PhotoHero'

export default function PageHero({ title, lead, note, breadcrumb, eyebrow, artAlt, imageSrc, children }) {
  const { t } = useAppSettings()
  return (
    <PhotoHero src={imageSrc} alt={artAlt}>
      <nav aria-label={t.a11y.breadcrumb} className="photo-hero__crumb">
        <Link to="/">{t.common.home}</Link><ChevronRight size={14} aria-hidden="true" />
        <span aria-current="page">{breadcrumb || eyebrow}</span>
      </nav>
      <h1>{title}</h1>
      {lead && <p className="photo-hero__lead">{lead}</p>}
      {note && <p className="photo-hero__note"><Info size={16} aria-hidden="true" />{note}</p>}
      {children && <div className="photo-hero__actions">{children}</div>}
    </PhotoHero>
  )
}
