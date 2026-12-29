import { useEffect, useMemo, useState } from 'react'
import {
  Check,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react'
import PageHero from '../components/ui/PageHero'
import CTASection from '../components/ui/CTASection'
import MobileCardPager from '../components/ui/MobileCardPager'
import { Reveal } from '../components/motion'
import { useAppSettings } from '../i18n'
import usePageMeta from '../hooks/usePageMeta'
import {
  contactDetails,
  formatFcfa,
  shopCategories,
  shopProducts,
} from '../data/siteContent'

const CART_STORAGE_KEY = 'sos-smb-cart'

const toneChip = {
  green: 'chip-forest',
  blue: 'chip-serenity',
  purple: 'chip-lilac',
}

function loadCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function ProductCard({ product, onAdd, t, localized }) {
  const [imageIndex, setImageIndex] = useState(0)
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[1] || product.sizes?.[0] || '')
  const [justAdded, setJustAdded] = useState(false)

  const activeImage = product.images[imageIndex] || product.images[0]

  const handleAdd = () => {
    onAdd(product, selectedSize)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 1400)
  }

  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="relative flex h-72 items-center justify-center overflow-hidden bg-cream p-4 sm:h-80">
        <img
          src={activeImage.src}
          alt={localized(product.title)}
          loading="lazy"
          decoding="async"
          className="h-full w-full rounded-xl object-contain transition-transform duration-300"
        />
        <span className={`absolute left-4 top-4 chip ${toneChip[product.tone] || 'chip-forest'}`}>
          {localized(product.badge)}
        </span>
        {product.images.length > 1 ? (
          <div
            className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full border border-ink/10 bg-white/92 p-1 shadow-sm backdrop-blur-sm"
            role="group"
            aria-label={localized(product.title)}
          >
            {product.images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setImageIndex(idx)}
                aria-pressed={imageIndex === idx}
                className={`shop-pill rounded-full px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.08em] transition-colors ${
                  imageIndex === idx ? 'is-active' : 'text-muted hover:text-ink'
                }`}
              >
                {localized(img.label)}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="display-4 text-ink">{localized(product.title)}</h3>
          <div className="shrink-0 text-right">
            <span className="block font-display text-lg font-bold text-forest-deep">
              {formatFcfa(product.price)}
            </span>
            {product.compareAtPrice ? (
              <span className="block text-[0.72rem] font-semibold text-muted line-through">
                {formatFcfa(product.compareAtPrice)}
              </span>
            ) : null}
          </div>
        </div>

        <p className="mt-1.5 text-[0.78rem] font-semibold text-forest-deep/85">
          {localized(product.subtitle)}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          {localized(product.description)}
        </p>

        <div className="mt-auto pt-5">
          {product.sizes && product.sizes.length > 0 ? (
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-muted">
                {t.shop.sizeLabel} :
              </span>
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={selectedSize === size}
                  className={`shop-pill min-w-9 rounded-lg border px-2.5 py-1 text-[0.72rem] font-extrabold transition-colors ${
                    selectedSize === size
                      ? 'is-active'
                      : 'border-ink/15 bg-white text-ink hover:border-forest/50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleAdd}
            className={`btn w-full ${justAdded ? 'btn-secondary' : 'btn-primary'}`}
          >
            {justAdded ? (
              <>
                <Check size={16} aria-hidden="true" />
                {t.shop.added}
              </>
            ) : (
              <>
                <ShoppingBag size={16} aria-hidden="true" />
                {t.shop.addToCart}
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}

export default function ShopPage() {
  const { t, localized } = useAppSettings()
  const [activeCategory, setActiveCategory] = useState('all')
  const [cart, setCart] = useState(loadCart)
  const [cartOpen, setCartOpen] = useState(false)

  usePageMeta({
    title: t.shop.metaTitle,
    description: t.shop.metaDescription,
    siteName: t.meta.siteName,
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // Stockage local indisponible : le panier reste fonctionnel en mémoire.
    }
  }, [cart])

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return shopProducts
    return shopProducts.filter((product) => product.category === activeCategory)
  }, [activeCategory])

  const addToCart = (product, size) => {
    const key = `${product.id}::${size || 'default'}`
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key)
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          size: size || '',
          qty: 1,
        },
      ]
    })
  }

  const updateQty = (key, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    )
  }

  const removeItem = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key))
  }

  const clearCart = () => setCart([])

  const detailedCart = useMemo(() => {
    return cart
      .map((entry) => {
        const product = shopProducts.find((item) => item.id === entry.productId)
        if (!product) return null
        return {
          ...entry,
          product,
          subtotal: product.price * entry.qty,
        }
      })
      .filter(Boolean)
  }, [cart])

  const totalItems = detailedCart.reduce((sum, item) => sum + item.qty, 0)
  const totalAmount = detailedCart.reduce((sum, item) => sum + item.subtotal, 0)

  const orderSummaryText = useMemo(() => {
    if (detailedCart.length === 0) return ''
    const lines = detailedCart.map((item) => {
      const sizePart = item.size ? ` (${t.shop.sizeLabel} ${item.size})` : ''
      return `- ${item.qty} × ${localized(item.product.title)}${sizePart} : ${formatFcfa(item.subtotal)}`
    })
    return `${t.shop.whatsappGreeting}\n\n${lines.join('\n')}\n\n${t.shop.total} : ${formatFcfa(totalAmount)}`
  }, [detailedCart, totalAmount, t, localized])

  const whatsappHref = `${contactDetails.whatsapp}?text=${encodeURIComponent(orderSummaryText)}`
  const mailtoHref = `mailto:${contactDetails.email}?subject=${encodeURIComponent(
    t.shop.emailSubject,
  )}&body=${encodeURIComponent(orderSummaryText)}`

  return (
    <>
      <PageHero
        eyebrow={t.shop.eyebrow}
        title={t.shop.title}
        lead={t.shop.lead}
        note={t.shop.note}
        breadcrumb={t.nav.shop}
        imageSrc="/images/shop/collection-agir-pack.webp"
      >
        <div className="flex flex-wrap items-center gap-3">
          <a href="#catalogue" className="btn btn-primary">
            <ShoppingBag size={16} aria-hidden="true" />
            {t.common.discover}
          </a>
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="btn btn-secondary"
          >
            <ShoppingBag size={16} aria-hidden="true" />
            {t.shop.openCart} ({totalItems})
          </button>
        </div>
      </PageHero>

      <section id="catalogue" className="section section-ivory relative scroll-mt-24 overflow-hidden">
        <div className="ui-container-wide relative">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.common.filters}>
              {shopCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shop-pill rounded-full border px-4 py-2 text-[0.76rem] font-extrabold transition-colors ${
                    activeCategory === cat.id
                      ? 'is-active'
                      : 'border-ink/12 bg-white text-muted hover:border-forest/40 hover:text-ink'
                  }`}
                >
                  {localized(cat.label)}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 self-start rounded-full border border-forest/20 bg-mint/60 px-4 py-2 text-[0.78rem] font-extrabold text-forest-deep transition-colors hover:bg-mint sm:self-auto"
            >
              <ShoppingBag size={15} aria-hidden="true" />
              <span>
                {totalItems} {t.shop.itemsCount} · {formatFcfa(totalAmount)}
              </span>
            </button>
          </Reveal>

          <MobileCardPager
            items={filteredProducts}
            className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
            getKey={(product) => product.id}
            renderItem={(product) => (
              <ProductCard
                product={product}
                onAdd={addToCart}
                t={t}
                localized={localized}
              />
            )}
          />
        </div>
      </section>

      <CTASection
        eyebrow={t.shop.eyebrow}
        title={t.shop.ctaTitle}
        text={t.shop.ctaText}
        primary={t.shop.ctaPrimary}
        primaryTo="/contact"
        secondary={t.shop.ctaSecondary}
        secondaryTo="/faire-un-don"
      />

      {totalItems > 0 && !cartOpen ? (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="shop-float-cart fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full px-5 py-3.5 text-sm font-extrabold shadow-lift transition-transform hover:-translate-y-0.5"
          aria-label={t.shop.openCart}
        >
          <ShoppingBag size={17} aria-hidden="true" />
          <span>
            {totalItems} · {formatFcfa(totalAmount)}
          </span>
        </button>
      ) : null}

      {cartOpen ? (
        <div className="fixed inset-0 z-[95]">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
            aria-hidden="true"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label={t.shop.cartTitle}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
              <div>
                <h2 className="display-4 text-ink">{t.shop.cartTitle}</h2>
                <p className="text-[0.74rem] font-semibold text-muted">
                  {totalItems} {t.shop.itemsCount}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label={t.shop.closeCart}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 text-ink hover:bg-cream"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {detailedCart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag size={36} className="text-muted/40" aria-hidden="true" />
                  <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                    {t.shop.cartEmpty}
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {detailedCart.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-3.5 rounded-2xl border border-ink/10 bg-white p-3.5"
                    >
                      <img
                        src={item.product.images[0].src}
                        alt={localized(item.product.title)}
                        className="h-16 w-16 shrink-0 rounded-xl bg-cream object-contain p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold leading-snug text-ink">
                            {localized(item.product.title)}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={t.shop.remove}
                            className="text-muted hover:text-[var(--color-action)]"
                          >
                            <Trash2 size={15} aria-hidden="true" />
                          </button>
                        </div>
                        {item.size ? (
                          <p className="mt-0.5 text-[0.72rem] font-semibold text-muted">
                            {t.shop.sizeLabel} : {item.size}
                          </p>
                        ) : null}
                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border border-ink/12 bg-cream/60">
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, -1)}
                              aria-label="-"
                              className="px-2.5 py-1 text-ink hover:text-forest"
                            >
                              <Minus size={13} aria-hidden="true" />
                            </button>
                            <span className="px-2 text-xs font-extrabold text-ink">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.key, 1)}
                              aria-label="+"
                              className="px-2.5 py-1 text-ink hover:text-forest"
                            >
                              <Plus size={13} aria-hidden="true" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-forest-deep">
                            {formatFcfa(item.subtotal)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {detailedCart.length > 0 ? (
              <div className="border-t border-ink/10 bg-cream/60 px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-bold text-muted">{t.shop.total}</span>
                  <span className="font-display text-xl font-bold text-forest-deep">
                    {formatFcfa(totalAmount)}
                  </span>
                </div>
                <p className="mt-2 text-[0.72rem] leading-relaxed text-muted">
                  {t.shop.checkoutHint}
                </p>
                <div className="mt-4 flex flex-col gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-primary w-full"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    {t.shop.checkoutWhatsapp}
                  </a>
                  <a href={mailtoHref} className="btn btn-secondary w-full">
                    <Mail size={16} aria-hidden="true" />
                    {t.shop.checkoutEmail}
                  </a>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="mt-1 text-center text-[0.74rem] font-bold text-muted underline underline-offset-4 hover:text-ink"
                  >
                    {t.shop.clearCart}
                  </button>
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      ) : null}
    </>
  )
}
