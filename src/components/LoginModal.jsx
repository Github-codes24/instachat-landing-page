import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, X } from 'lucide-react'
import BrandLogo from './BrandLogo'

function validate(input) {
  if (!input.value) return input.name === 'email' ? 'Enter your email address.' : 'Enter your password.'
  if (input.name === 'email' && (!input.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value))) {
    return 'Enter a valid email address.'
  }
  return ''
}

// Optional login adapter owns session persistence and navigation on success.
export default function LoginModal({ onClose, onEnquire, onLogin, resetUrl }) {
  const dialog = useRef(null)
  const pending = useRef(null)
  const [closing, setClosing] = useState(false)
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  useLayoutEffect(() => {
    const node = dialog.current
    const viewport = window.visualViewport
    const resize = () => {
      node.style.height = (viewport?.height ?? window.innerHeight) + 'px'
      node.style.top = (viewport?.offsetTop ?? 0) + 'px'
      if (node.contains(document.activeElement)) {
        document.activeElement.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      }
    }
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    node.showModal()
    resize()
    node.querySelector('input').focus({ preventScroll: true })
    viewport?.addEventListener('resize', resize)
    viewport?.addEventListener('scroll', resize)
    return () => {
      viewport?.removeEventListener('resize', resize)
      viewport?.removeEventListener('scroll', resize)
      pending.current?.abort()
      node.close()
      document.body.style.overflow = overflow
    }
  }, [])

  function dismiss(next = onClose) {
    if (closing) return
    pending.current?.abort()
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

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      dismiss()
      return
    }
    if (event.key !== 'Tab') return
    const controls = dialog.current.querySelectorAll('button:enabled, input:enabled, a[href]')
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault()
      const destination = event.shiftKey ? last : first
      destination.focus()
    }
  }

  function update(event) {
    const field = event.target
    if (errors[field.name]) setErrors({ ...errors, [field.name]: validate(field) })
    setMessage('')
  }

  async function submit(event) {
    event.preventDefault()
    if (pending.current || closing) return
    const { email, password, remember } = event.currentTarget.elements
    const issues = { email: validate(email), password: validate(password) }
    setErrors(issues)
    if (issues.email || issues.password) {
      const invalid = issues.email ? email : password
      invalid.focus()
      return
    }
    if (!onLogin) {
      setMessage('Login is not connected yet. Your details were not sent.')
      return
    }
    const request = new AbortController()
    pending.current = request
    setBusy(true)
    setMessage('')
    try {
      await onLogin({ email: email.value, password: password.value, remember: remember.checked }, request.signal)
      if (!request.signal.aborted) dismiss()
    } catch {
      if (!request.signal.aborted) setMessage('Unable to log in. Check your email and password and try again.')
    } finally {
      pending.current = null
      if (!request.signal.aborted) setBusy(false)
    }
  }

  const PasswordIcon = visible ? EyeOff : Eye
  return (
    <dialog ref={dialog} className="login-dialog" data-closing={closing}
      aria-labelledby="login-title" aria-describedby="login-subtitle" aria-modal="true"
      onCancel={event => { event.preventDefault(); dismiss() }}
      onKeyDown={handleKeyDown}
      onClick={event => { if (event.target === event.currentTarget) dismiss() }}>
      <div className="login-panel relative min-w-0 w-full max-w-[440px] max-h-full overflow-y-auto overscroll-contain rounded-2xl border border-slate-700 bg-dark-600 p-4 min-[375px]:p-6 sm:p-8">
        <button type="button" aria-label="Close login" onClick={() => dismiss()}
          className="absolute top-2 right-2 grid w-11 place-items-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-white">
          <X size={20} />
        </button>
        <div className="w-36 mx-auto mb-5"><BrandLogo /></div>
        <h2 id="login-title" className="text-center text-2xl font-bold sm:text-3xl">Welcome back!</h2>
        <p id="login-subtitle" className="text-center text-sm text-slate-400 mt-1">Log in to your InstaChat account.</p>

        <form method="dialog" noValidate onSubmit={submit} className="mt-6 text-sm" aria-busy={busy}>
          <label htmlFor="login-email" className="font-medium">Email address</label>
          <div className="relative mt-2">
            <Mail className="login-icon" size={18} aria-hidden="true" />
            <input id="login-email" name="email" type="email" autoComplete="username" required
              placeholder="Enter your email address" className="login-input pr-3" disabled={busy}
              aria-invalid={!!errors.email} aria-describedby={errors.email ? 'login-email-error' : undefined} onChange={update} />
          </div>
          {errors.email && <p id="login-email-error" className="mt-1 text-red-400" role="alert">{errors.email}</p>}

          <label htmlFor="login-password" className="block mt-4 font-medium">Password</label>
          <div className="relative mt-2">
            <Lock className="login-icon" size={18} aria-hidden="true" />
            <input id="login-password" name="password" type={visible ? 'text' : 'password'}
              required autoComplete="current-password" placeholder="Enter your password"
              className="login-input pr-12" disabled={busy} onChange={update}
              aria-invalid={!!errors.password} aria-describedby={errors.password ? 'login-password-error' : undefined} />
            <button type="button" className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-lg text-slate-400 hover:text-green-400"
              aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)}>
              <PasswordIcon size={18} />
            </button>
          </div>
          {errors.password && <p id="login-password-error" className="mt-1 text-red-400" role="alert">{errors.password}</p>}

          <div className="my-2 flex flex-wrap items-center justify-between gap-x-2 text-xs min-[420px]:text-sm">
            <label className="flex min-h-11 items-center gap-2 cursor-pointer">
              <input type="checkbox" name="remember" className="w-4 h-4 min-h-0 accent-green-500" disabled={busy} />
              Remember me
            </label>
            {resetUrl ? <a href={resetUrl} className="text-green-400">Forgot password?</a> :
              <button type="button" className="text-green-400 hover:underline"
                onClick={() => setMessage('Password reset is not connected yet.')}>Forgot password?</button>}
          </div>
          <button type="submit" disabled={busy || closing} className="btn-primary w-full min-h-12 text-base">
            {busy ? <><Loader2 className="animate-spin" size={18} /> Logging in...</> : <>Log In <ArrowRight size={18} /></>}
          </button>
          <p role="status" className="mt-3 text-center text-xs leading-5 text-slate-400">
            {message || (!onLogin && 'Login is not connected yet.')}
          </p>
        </form>
        <p className="mt-3 border-t border-slate-700 pt-2 text-center text-sm text-slate-400">
          Don't have an account?{' '}
          <button type="button" className="font-semibold text-green-400 hover:underline" onClick={() => dismiss(onEnquire)}>Enquire Now</button>
        </p>
      </div>
    </dialog>
  )
}
