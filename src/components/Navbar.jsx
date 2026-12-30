import { useVendorSession } from '../services/useVendorSession'
import LoginModal from './LoginModal'
import BrandLogo from './BrandLogo'
import { NAV_ITEMS } from '../data/navMegaMenu'
import { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, Menu, X, ChevronDown } from 'lucide-react'

const panel = (import.meta.env.VITE_VENDOR_PANEL_URL || '')
  .trim()
  .replace(/\/+$/, '')

export default function Navbar({ onOpenEnquiry }) {
  const { status, login } = useVendorSession()
  const [authOpen, setAuthOpen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [product, setProduct] = useState(false)
  const [hoveredKey, setHoveredKey] = useState(null)
  const [active, setActive] = useState(location.hash)
  const [scrollProgress, setScrollProgress] = useState(0)
  const closeTimerRef = useRef(null)

  function clearCloseTimer() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  function openMegaMenu(key) {
    clearCloseTimer()
    setHoveredKey(key)
  }

  function scheduleCloseMegaMenu() {
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      setHoveredKey(null)
    }, 140)
  }

  function close() {
    clearCloseTimer()
    setMobile(false)
    setProduct(false)
    setHoveredKey(null)
  }

  useEffect(() => {
    const sectionIds = ['chatbot', 'features', 'integrations', 'pricing', 'faq']
    let rafId = 0

    const syncScroll = () => {
      rafId = 0
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      const progress =
        docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
      setScrollProgress(progress)

      const offset = 140
      let currentHash = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= offset) {
          currentHash = `#${id}`
        }
      }
      if (currentHash) {
        setActive(currentHash)
      } else if (scrollTop < 120) {
        setActive('')
      }
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScroll)
      }
    }

    const update = () => setActive(location.hash)
    const outside = (e) => {
      if (!e.target.closest('nav, dialog')) close()
    }
    const desktop = matchMedia('(min-width: 1100px)')
    desktop.addEventListener('change', close)
    window.addEventListener('hashchange', update)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('pointerdown', outside)
    syncScroll()
    return () => {
      clearCloseTimer()
      if (rafId) window.cancelAnimationFrame(rafId)
      desktop.removeEventListener('change', close)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('pointerdown', outside)
    }
  }, [])

  function escape(e) {
    if (e.key !== 'Escape') return
    if (hoveredKey) {
      setHoveredKey(null)
    } else if (product) {
      setProduct(false)
      document.getElementById('product-toggle')?.focus()
    } else if (mobile) {
      close()
      document.getElementById('menu-toggle')?.focus()
    }
  }

  function handleMegaAction(item) {
    close()
    if (item.action === 'enquiry') {
      onOpenEnquiry(item.plan || '')
    }
  }

  const activeMegaItem = NAV_ITEMS.find((item) => item.key === hoveredKey)
  const mobileProductLinks = NAV_ITEMS[0].megaMenu.columns[0].links

  return (
    <>
      <nav
        aria-label="Main"
        onKeyDown={escape}
        onMouseLeave={scheduleCloseMegaMenu}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) close()
        }}
      >
        {/* Top Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-line/40"
        >
          <div
            className="h-full bg-gradient-to-r from-green-500 via-emerald-500 to-leaf transition-[width] duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
        <div className="container flex items-center justify-between">
          <a href="#" className="brand" onClick={close}>
            <BrandLogo />
          </a>
          <button
            id="menu-toggle"
            aria-label="Toggle navigation"
            aria-controls="navigation"
            aria-expanded={mobile}
            onClick={() => {
              setMobile(!mobile)
              setProduct(false)
            }}
          >
            {mobile ? <X /> : <Menu />}
          </button>
          <div id="navigation" className={mobile ? 'open' : ''}>
            {/* Mobile Product accordion */}
            <div className="relative lg:hidden">
              <button
                id="product-toggle"
                aria-expanded={product}
                aria-controls="products"
                onClick={() => setProduct(!product)}
              >
                Product{' '}
                <ChevronDown
                  size={16}
                  className={product ? 'rotate-180' : ''}
                />
              </button>
              <div id="products" className={product ? 'open' : ''}>
                {mobileProductLinks.map((sub) => (
                  <a key={sub.label} href={sub.href} onClick={close}>
                    {sub.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Desktop hover-triggered items + mobile remaining links */}
            {NAV_ITEMS.map((item) => (
              <div
                key={item.key}
                className={
                  item.key === 'product'
                    ? 'hidden lg:flex items-center'
                    : 'flex items-center'
                }
                onMouseEnter={() => openMegaMenu(item.key)}
              >
                <a
                  href={item.href}
                  onClick={close}
                  onFocus={() => openMegaMenu(item.key)}
                  aria-expanded={hoveredKey === item.key}
                  aria-current={active === item.href ? 'location' : undefined}
                >
                  {item.label}
                  {item.hasChevron && (
                    <ChevronDown
                      size={16}
                      className={`transition-transform duration-150 ${
                        hoveredKey === item.key ? 'rotate-180' : ''
                      }`}
                    />
                  )}
                </a>
              </div>
            ))}

            {status === 'checking' ? (
              <span role="status" className="ml-auto">
                <span className="sr-only">Verifying session</span>
              </span>
            ) : status === 'authenticated' ? (
              <a
                className="btn-secondary"
                href={panel + '/dashboard'}
                onClick={close}
              >
                Dashboard
              </a>
            ) : (
              <button
                className="btn-secondary"
                aria-haspopup="dialog"
                onClick={() => {
                  if (mobile) document.getElementById('menu-toggle')?.focus()
                  close()
                  setAuthOpen(true)
                }}
              >
                Login / Signuppp
              </button>
            )}
            <button
              className="btn-primary"
              onClick={() => {
                if (mobile) document.getElementById('menu-toggle')?.focus()
                close()
                onOpenEnquiry()
              }}
            >
              Enquire Now
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        {activeMegaItem && (
          <div
            className="hidden lg:block absolute inset-x-0 top-full pt-2 z-50"
            onMouseEnter={() => openMegaMenu(activeMegaItem.key)}
            onMouseLeave={scheduleCloseMegaMenu}
          >
            <div className="container">
              <div className="rounded-2xl border border-line bg-white p-6 shadow-[0_20px_50px_rgba(7,61,44,0.12)]">
                <div className="grid grid-cols-12 gap-6 items-stretch">
                  {/* Left intro column */}
                  <div className="col-span-3 flex flex-col justify-between pr-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-leaf">
                        {activeMegaItem.megaMenu.eyebrow}
                      </span>
                      <h3 className="mt-1.5 text-lg font-bold leading-snug text-forest">
                        {activeMegaItem.megaMenu.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        {activeMegaItem.megaMenu.description}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-col gap-2">
                      {activeMegaItem.megaMenu.primaryCta.action === 'enquiry' ? (
                        <button
                          type="button"
                          onClick={() =>
                            handleMegaAction(activeMegaItem.megaMenu.primaryCta)
                          }
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-green-600 hover:bg-green-700 px-4 py-2.5 text-xs font-semibold text-white transition"
                        >
                          {activeMegaItem.megaMenu.primaryCta.label}
                          <ArrowUpRight size={14} />
                        </button>
                      ) : (
                        <a
                          href={activeMegaItem.megaMenu.primaryCta.href}
                          onClick={close}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-green-600 hover:bg-green-700 px-4 py-2.5 text-xs font-semibold text-white transition"
                        >
                          {activeMegaItem.megaMenu.primaryCta.label}
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                      {activeMegaItem.megaMenu.secondaryCta.action === 'enquiry' ? (
                        <button
                          type="button"
                          onClick={() =>
                            handleMegaAction(activeMegaItem.megaMenu.secondaryCta)
                          }
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-mint/60 hover:bg-mint px-4 py-2 text-xs font-semibold text-forest transition"
                        >
                          {activeMegaItem.megaMenu.secondaryCta.label}
                          <ArrowUpRight size={14} />
                        </button>
                      ) : (
                        <a
                          href={activeMegaItem.megaMenu.secondaryCta.href}
                          onClick={close}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-mint/60 hover:bg-mint px-4 py-2 text-xs font-semibold text-forest transition"
                        >
                          {activeMegaItem.megaMenu.secondaryCta.label}
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Middle link columns */}
                  <div className="col-span-6 grid grid-cols-3 gap-5 border-l border-r border-line px-6">
                    {activeMegaItem.megaMenu.columns.map((col) => (
                      <div key={col.heading}>
                        <div className="text-xs font-bold text-forest mb-2.5">
                          {col.heading}
                        </div>
                        <ul className="space-y-2">
                          {col.links.map((sub) => (
                            <li key={sub.label}>
                              {sub.action === 'enquiry' ? (
                                <button
                                  type="button"
                                  onClick={() => handleMegaAction(sub)}
                                  className="text-left text-[13px] text-muted hover:text-leaf transition-colors min-h-0"
                                >
                                  {sub.label}
                                </button>
                              ) : (
                                <a
                                  href={sub.href}
                                  onClick={close}
                                  className="block text-[13px] text-muted hover:text-leaf transition-colors"
                                >
                                  {sub.label}
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  {/* Right promo card */}
                  <div className="col-span-3 flex flex-col justify-between rounded-xl bg-gradient-to-br from-forest to-emerald-900 p-5 text-white">
                    <div>
                      <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-mint">
                        InstaChat
                      </span>
                      <h4 className="mt-3 text-base font-bold leading-snug">
                        {activeMegaItem.megaMenu.promo.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                        {activeMegaItem.megaMenu.promo.description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        handleMegaAction(activeMegaItem.megaMenu.promo)
                      }
                      className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-green-500 hover:bg-green-400 px-4 py-2.5 text-xs font-bold text-forest transition"
                    >
                      {activeMegaItem.megaMenu.promo.ctaLabel}
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
      {authOpen && (
        <LoginModal
          panel={panel}
          onLogin={login}
          onClose={() => setAuthOpen(false)}
        />
      )}
    </>
  )
}
