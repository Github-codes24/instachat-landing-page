import { useVendorSession } from '../services/useVendorSession'
import LoginModal from './LoginModal'
import BrandLogo from './BrandLogo'
import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'

const panel = (import.meta.env.VITE_VENDOR_PANEL_URL || '')
  .trim()
  .replace(/\/+$/, '')

const navLinks = [
  {
    label: 'Product',
    children: [
      { label: 'AI Chatbot', href: '#chatbot' },
      { label: 'Bulk Campaigns', href: '#campaigns' },
      { label: 'Lead Management', href: '#features' },
      { label: 'Automation', href: '#how-it-works' },
    ],
  },
  { label: 'Features', href: '#features' },
  { label: 'Integrations', href: '#integrations' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#' },
]

export default function Navbar({ onOpenEnquiry }) {
  const { status, login } = useVendorSession()
  const [authOpen, setAuthOpen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [product, setProduct] = useState(false)
  const [active, setActive] = useState(location.hash)

  function close() {
    setMobile(false)
    setProduct(false)
  }

  useEffect(() => {
    const update = () => setActive(location.hash)
    const outside = (e) => {
      if (!e.target.closest('nav, dialog')) close()
    }
    const desktop = matchMedia('(min-width: 1100px)')
    desktop.addEventListener('change', close)
    window.addEventListener('hashchange', update)
    document.addEventListener('pointerdown', outside)
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('hashchange', update)
      document.removeEventListener('pointerdown', outside)
    }
  }, [])

  function escape(e) {
    if (e.key !== 'Escape') return
    if (product) {
      setProduct(false)
      document.getElementById('product-toggle').focus()
    } else if (mobile) {
      close()
      document.getElementById('menu-toggle').focus()
    }
  }

  function link(item) {
    return (
      <a
        key={item.label}
        href={item.href}
        onClick={close}
        aria-current={active === item.href ? 'location' : undefined}
      >
        {item.label}
      </a>
    )
  }

  return (
    <>
      <nav
        aria-label="Main"
        onKeyDown={escape}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) close()
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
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
            <div
              className="relative"
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget))
                  setProduct(false)
              }}
            >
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
                {navLinks[0].children.map(link)}
              </div>
            </div>
            {navLinks.slice(1).map(link)}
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
                  if (mobile) document.getElementById('menu-toggle').focus()
                  close()
                  setAuthOpen(true)
                }}
              >
                Login / Signup
              </button>
            )}
            <button
              className="btn-primary"
              onClick={() => {
                if (mobile) document.getElementById('menu-toggle').focus()
                close()
                onOpenEnquiry()
              }}
            >
              Enquire Now
            </button>
          </div>
        </div>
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
