import { useLayoutEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import VendorSignupForm from './VendorSignupForm'

export default function LoginModal({ onClose, panel }) {
  const dialog = useRef(null)
  const [closing, setClosing] = useState(false)

  useLayoutEffect(() => {
    const node = dialog.current
    const viewport = window.visualViewport
    const resize = () => {
      node.style.height = (viewport?.height ?? window.innerHeight) + 'px'
      node.style.top = (viewport?.offsetTop ?? 0) + 'px'
      if (node.contains(document.activeElement)) {
        document.activeElement.scrollIntoView({
          block: 'nearest',
          behavior: 'instant',
        })
      }
    }
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    node.showModal()
    resize()
    node.querySelector('input')?.focus({ preventScroll: true })
    viewport?.addEventListener('resize', resize)
    viewport?.addEventListener('scroll', resize)
    return () => {
      viewport?.removeEventListener('resize', resize)
      viewport?.removeEventListener('scroll', resize)
      node.close()
      document.body.style.overflow = overflow
    }
  }, [])

  function dismiss(next = onClose) {
    if (closing) return
    setClosing(true)
    const node = dialog.current
    const finish = () => {
      if (!node.isConnected) return
      node.close()
      next()
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) finish()
    else window.setTimeout(finish, 220)
  }

  return (
    <dialog
      ref={dialog}
      className="login-dialog"
      data-closing={closing}
      aria-label="Vendor sign up"
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault()
          dismiss()
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss()
      }}
    >
      <div
        data-signup="true"
        className="login-panel relative min-w-0 w-full max-w-[440px] max-h-full overflow-y-auto overscroll-contain rounded-2xl border border-line bg-white p-4 min-[375px]:p-6 sm:p-8"
      >
        <button
          type="button"
          aria-label="Close sign up"
          onClick={() => dismiss()}
          className="absolute top-2 right-2 grid w-11 place-items-center rounded-lg text-muted hover:bg-cream hover:text-forest"
        >
          <X size={20} />
        </button>
        <div className="w-36 mx-auto mb-5">
          <BrandLogo />
        </div>
        <VendorSignupForm vendorPanelUrl={panel} />
      </div>
    </dialog>
  )
}
