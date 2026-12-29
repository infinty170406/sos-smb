import { useId, useMemo, useRef, useState } from 'react'
import { AlertCircle, ArrowUpRight, Check, Copy, Mail, MessageCircle, PencilLine } from 'lucide-react'
import { useAppSettings } from '../../i18n'
import { contactDetails } from '../../data/siteContent'

const EMPTY = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  motivation: '',
  availability: '',
  experience: '',
  consent: false,
}

function buildBody(values, labels, variant) {
  const lines = []
  lines.push(`${labels.name}: ${values.name}`)
  if (values.email) lines.push(`${labels.email}: ${values.email}`)
  if (values.phone) lines.push(`${labels.phone}: ${values.phone}`)
  if (variant === 'contact' && values.subject) lines.push(`${labels.subject}: ${values.subject}`)
  if (variant === 'volunteer') {
    if (values.availability) lines.push(`${labels.availability}: ${values.availability}`)
    if (values.experience) lines.push(`${labels.experience}: ${values.experience}`)
    lines.push('')
    lines.push(`${labels.motivation}:`)
    lines.push(values.message)
  } else {
    lines.push('')
    lines.push(values.message)
  }
  return lines.join('\n')
}

export default function ContactForm({
  variant = 'contact',
  className = '',
  title,
  text,
  submitWhatsapp,
  submitEmail,
  subjectOptions,
  formCopy,
}) {
  const { t, copy } = useAppSettings()
  const uid = useId().replace(/:/g, '')
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [prepared, setPrepared] = useState(null)
  const [copied, setCopied] = useState(false)
  const formRef = useRef(null)

  const labels = useMemo(
    () => ({
      name: formCopy?.name || (variant === 'volunteer' ? t.forms.name : t.forms.name),
      email: t.forms.email,
      phone: t.forms.phone,
      subject: t.forms.subject,
      motivation: formCopy?.motivation || t.forms.message,
      availability: formCopy?.availability || t.forms.message,
      experience: formCopy?.experience || t.forms.message,
    }),
    [t.forms, formCopy, variant],
  )

  const update = (key) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const validate = (channel) => {
    const next = {}
    if (!values.name.trim()) next.name = t.forms.errorName
    if (channel === 'email') {
      if (!values.email.trim()) next.email = t.forms.errorEmail
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = t.forms.errorEmail
    } else if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = t.forms.errorEmail
    }
    if (variant === 'contact' && !values.subject) next.subject = t.forms.errorSubject
    if (!values.message.trim() || values.message.trim().length < 4) next.message = t.forms.errorMessage
    if (variant === 'volunteer' && !values.availability.trim()) next.availability = t.forms.errorAvailability
    if (!values.consent) next.consent = t.forms.errorConsent
    setErrors(next)
    return next
  }

  const prepare = (channel) => {
    const nextErrors = validate(channel)
    const firstInvalid = ['name', 'email', 'subject', 'availability', 'message', 'consent'].find(
      (key) => nextErrors[key],
    )
    if (firstInvalid) {
      // Le rendu des erreurs est asynchrone : on attend le prochain frame
      // pour placer le focus sur le premier champ invalide.
      window.requestAnimationFrame(() => {
        window.document.getElementById(`${uid}-${firstInvalid}`)?.focus()
      })
      return
    }

    const subject =
      variant === 'volunteer'
        ? t.forms.volunteerSubject
        : `${t.forms.subjectPrefix}${values.subject ? ` — ${values.subject}` : ''}`
    const body = buildBody(values, labels, variant)

    const href =
      channel === 'whatsapp'
        ? `${contactDetails.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`
        : `${contactDetails.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    setPrepared({ href, channel, subject })
    if (typeof window !== 'undefined') {
      window.open(href, channel === 'whatsapp' ? '_blank' : '_self', 'noopener,noreferrer')
    }
  }

  const copyPreparedMessage = async () => {
    const text = `${prepared.subject}\n\n${buildBody(values, labels, variant)}`
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const field = document.createElement('textarea')
        field.value = text
        field.setAttribute('readonly', '')
        field.style.position = 'absolute'
        field.style.left = '-9999px'
        document.body.appendChild(field)
        field.select()
        const successful = document.execCommand('copy')
        field.remove()
        if (!successful) throw new Error('Copy unavailable')
      }
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const reset = () => {
    // Conserve la saisie : « Modifier mon message » ramène au formulaire
    // prérempli, sans effacer ce que la personne a déjà écrit.
    setPrepared(null)
    setCopied(false)
    setErrors({})
  }

  const fieldError = (key) =>
    errors[key] ? (
      <p id={`${uid}-${key}-error`} className="field-error-text" role="alert">
        {errors[key]}
      </p>
    ) : null

  const aria = (key) => ({
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `${uid}-${key}-error` : undefined,
  })

  if (prepared) {
    return (
      <div className={`card p-6 sm:p-8 ${className}`}>
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint text-forest-deep">
          <Check size={20} aria-hidden="true" />
        </span>
        <h3 className="display-3 mt-4 text-ink">{t.forms.readyTitle}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{t.forms.readyText}</p>
        <div className="mt-5 rounded-xl border border-ink/10 bg-cream/60 p-4 text-[0.8rem] leading-relaxed text-muted">
          <p className="font-bold text-ink">{prepared.subject}</p>
          <p className="mt-1 whitespace-pre-line">{buildBody(values, labels, variant)}</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={prepared.href}
            target={prepared.channel === 'whatsapp' ? '_blank' : undefined}
            rel={prepared.channel === 'whatsapp' ? 'noreferrer noopener' : undefined}
            className="btn btn-primary"
          >
            {prepared.channel === 'whatsapp' ? (
              <MessageCircle size={16} aria-hidden="true" />
            ) : (
              <Mail size={16} aria-hidden="true" />
            )}
            {prepared.channel === 'whatsapp' ? t.forms.openWhatsapp : t.forms.openEmail}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button type="button" className="btn btn-secondary" onClick={copyPreparedMessage}>
            <Copy size={15} aria-hidden="true" />
            {copied ? t.forms.copiedMessage : t.forms.copyMessage}
          </button>
          <button type="button" className="btn btn-ghost" onClick={reset}>
            <PencilLine size={15} aria-hidden="true" />
            {t.forms.composeAgain}
          </button>
        </div>
        <p className="mt-4 text-[0.7rem] leading-relaxed text-muted">{t.forms.notEmergency}</p>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      className={`card p-6 sm:p-8 ${className}`}
      onSubmit={(event) => event.preventDefault()}
      noValidate
    >
      {title ? <h2 className="display-3 text-ink">{title}</h2> : null}
      {text ? <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p> : null}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="field-label" htmlFor={`${uid}-name`}>
            <span>{labels.name} *</span>
          </label>
          <input
            id={`${uid}-name`}
            className={`field ${errors.name ? 'field-error' : ''}`}
            value={values.name}
            onChange={update('name')}
            autoComplete="name"
            placeholder={copy.contact.form.namePlaceholder}
            {...aria('name')}
          />
          {fieldError('name')}
        </div>

        <div>
          <label className="field-label" htmlFor={`${uid}-email`}>
            <span>{t.forms.email}</span>
            <span className="normal-case tracking-normal text-muted">{t.common.optional}</span>
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            inputMode="email"
            className={`field ${errors.email ? 'field-error' : ''}`}
            value={values.email}
            onChange={update('email')}
            autoComplete="email"
            placeholder={copy.contact.form.emailPlaceholder}
            {...aria('email')}
          />
          {fieldError('email')}
        </div>

        <div>
          <label className="field-label" htmlFor={`${uid}-phone`}>
            <span>{t.forms.phone}</span>
            <span className="normal-case tracking-normal text-muted">{t.common.optional}</span>
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            inputMode="tel"
            className="field"
            value={values.phone}
            onChange={update('phone')}
            autoComplete="tel"
            placeholder={copy.contact.form.phonePlaceholder}
          />
        </div>

        {variant === 'contact' ? (
          <div>
            <label className="field-label" htmlFor={`${uid}-subject`}>
              <span>{t.forms.subject} *</span>
            </label>
            <select
              id={`${uid}-subject`}
              className={`field ${errors.subject ? 'field-error' : ''}`}
              value={values.subject}
              onChange={update('subject')}
              {...aria('subject')}
            >
              <option value="">{t.forms.chooseSubject}</option>
              {subjectOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {fieldError('subject')}
          </div>
        ) : (
          <div>
            <label className="field-label" htmlFor={`${uid}-availability`}>
              <span>{labels.availability} *</span>
            </label>
            <input
              id={`${uid}-availability`}
              className={`field ${errors.availability ? 'field-error' : ''}`}
              value={values.availability}
              onChange={update('availability')}
              placeholder={copy.volunteer.form.availabilityPlaceholder}
              {...aria('availability')}
            />
            {fieldError('availability')}
          </div>
        )}
      </div>

      {variant === 'volunteer' ? (
        <div className="mt-4">
          <label className="field-label" htmlFor={`${uid}-experience`}>
            <span>{labels.experience}</span>
            <span className="normal-case tracking-normal text-muted">{t.common.optional}</span>
          </label>
          <input
            id={`${uid}-experience`}
            className="field"
            value={values.experience}
            onChange={update('experience')}
            placeholder={copy.volunteer.form.experiencePlaceholder}
          />
        </div>
      ) : null}

      <div className="mt-4">
        <label className="field-label" htmlFor={`${uid}-message`}>
          <span>{variant === 'volunteer' ? labels.motivation : t.forms.message} *</span>
        </label>
        <textarea
          id={`${uid}-message`}
          rows={4}
          className={`field min-h-[6.5rem] resize-y ${errors.message ? 'field-error' : ''}`}
          value={values.message}
          onChange={update('message')}
          placeholder={
            variant === 'volunteer'
              ? copy.volunteer.form.motivationPlaceholder
              : copy.contact.form.messagePlaceholder
          }
          {...aria('message')}
        />
        {fieldError('message')}
      </div>

      <div className="mt-4">
        <label className="checkbox-row" htmlFor={`${uid}-consent`}>
          <input
            id={`${uid}-consent`}
            type="checkbox"
            checked={values.consent}
            onChange={update('consent')}
            aria-invalid={errors.consent ? 'true' : undefined}
            aria-describedby={errors.consent ? `${uid}-consent-error` : undefined}
          />
          <span>{t.forms.consent}</span>
        </label>
        {fieldError('consent')}
      </div>

      {Object.keys(errors).length > 0 ? (
        <p className="mt-3 flex items-center gap-2 text-[0.75rem] font-bold text-dignity" role="alert">
          <AlertCircle size={14} aria-hidden="true" />
          {t.a11y.formError}
        </p>
      ) : null}

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <button type="button" onClick={() => prepare('whatsapp')} className="btn btn-primary flex-1">
          <MessageCircle size={16} aria-hidden="true" />
          {submitWhatsapp || t.forms.prepareWhatsapp}
        </button>
        <button type="button" onClick={() => prepare('email')} className="btn btn-secondary flex-1">
          <Mail size={16} aria-hidden="true" />
          {submitEmail || t.forms.prepareEmail}
        </button>
      </div>
    </form>
  )
}
