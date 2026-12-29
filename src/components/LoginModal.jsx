import signupTheme from '../signup.css?inline'
﻿import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, X } from 'lucide-react'
import BrandLogo from './BrandLogo'

function validate(input) {
  if (!input.value)
    return input.name === 'email'
      ? 'Enter your email address.'
      : 'Enter your password.'
  if (
    input.name === 'email' &&
    (!input.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value))
  ) {
    return 'Enter a valid email address.'
  }
  return ''
}

export default function LoginModal({ onClose, onLogin, panel }) {
  const [signup, setSignup] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [started, setStarted] = useState(false)
  const dialog = useRef(null)
  const signupFrame = useRef(null)
  const pending = useRef(null)
  const [closing, setClosing] = useState(false)
  const [visible, setVisible] = useState(false)
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')

  // Fit short steps without leaving space below the actions. The CSS height
  // cap also works when a separate panel origin prevents measuring the form.
  useLayoutEffect(() => {
    if (!signup || !loaded) return
    const frame = signupFrame.current
    const form = frame.contentDocument?.querySelector('.registration-embed')
    if (!form) return

    // Only the same-origin embedded wizard receives the landing theme.
    const theme = form.ownerDocument.createElement("style")
    theme.textContent = signupTheme
    form.ownerDocument.head.append(theme)

    const measure = () => {
      const section = form.querySelector('section')
      const overflow = section ? section.scrollHeight - section.clientHeight : 0
      const height = Math.ceil(form.getBoundingClientRect().height + overflow)
      if (height) frame.parentElement.style.setProperty('--signup-height', height + 'px')
    }
    const sizes = new ResizeObserver(measure)
    const observe = () => {
      sizes.disconnect()
      sizes.observe(form)
      form.querySelectorAll('section > *').forEach(child => sizes.observe(child))
      measure()
    }
    const changes = new MutationObserver(observe)
    changes.observe(form, { childList: true, subtree: true })
    observe()
    return () => {
      theme.remove()
      changes.disconnect()
      sizes.disconnect()
    }
  }, [signup, loaded])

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
    if (event.key !== 'Tab' || signup) return
    const controls = dialog.current.querySelectorAll(
      'button:enabled, input:enabled, a[href]',
    )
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
    if (errors[field.name])
      setErrors({ ...errors, [field.name]: validate(field) })
    setMessage('')
  }

  async function submit(event) {
    event.preventDefault()
    if (pending.current || closing) return
    const { email, password } = event.currentTarget.elements
    const issues = { email: validate(email), password: validate(password) }
    setErrors(issues)
    if (issues.email || issues.password) {
      const invalid = issues.email ? email : password
      invalid.focus()
      return
    }
    const request = new AbortController()
    pending.current = request
    setBusy(true)
    setMessage('')
    try {
      await onLogin(
        { email: email.value, password: password.value },
        request.signal,
      )
      if (!request.signal.aborted) dismiss()
    } catch (error) {
      if (!request.signal.aborted)
        setMessage(
          error instanceof TypeError
            ? 'Unable to reach the vendor service. Check your connection and try again.'
            : error.message || 'Unable to log in. Please try again.',
        )
    } finally {
      pending.current = null
      if (!request.signal.aborted) setBusy(false)
    }
  }

  const PasswordIcon = visible ? EyeOff : Eye
  return (
    <dialog
      ref={dialog}
      className="login-dialog"
      data-closing={closing}
      aria-label="Login or sign up"
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      onKeyDown={handleKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss()
      }}
    >
      <div
        data-signup={signup}
        className="login-panel relative min-w-0 w-full max-w-[440px] max-h-full overflow-y-auto overscroll-contain rounded-2xl border border-line bg-white p-4 min-[375px]:p-6 sm:p-8"
      >
        <button
          type="button"
          aria-label="Close login"
          onClick={() => dismiss()}
          className="absolute top-2 right-2 grid w-11 place-items-center rounded-lg text-muted hover:bg-cream hover:text-forest"
        >
          <X size={20} />
        </button>
        <div className="w-36 mx-auto mb-5">
          <BrandLogo />
        </div>
        <div
          role="tablist"
          aria-label="Vendor account"
          className="mb-5 flex rounded-xl bg-cream p-1"
        >
          {['Login', 'Sign Up'].map((label, index) => {
            const selected = signup === Boolean(index)
            return (
              <button
                type="button"
                key={label}
                id={'tab-' + index}
                role="tab"
                aria-selected={selected}
                aria-controls={'auth-' + index}
                disabled={busy || closing}
                className={
                  'flex-1 rounded-lg text-sm font-semibold ' +
                  (selected ? 'bg-green-500 text-forest' : 'text-muted')
                }
                onClick={() => {
                  if (index) setStarted(true)
                  setSignup(Boolean(index))
                  setMessage('')
                }}
              >
                {label}
              </button>
            )
          })}
        </div>
        <div
          id="auth-0"
          role="tabpanel"
          aria-labelledby="tab-0"
          hidden={signup}
        >
          <h2
            id="login-title"
            className="text-center text-2xl font-bold sm:text-3xl"
          >
            Welcome back!
          </h2>
          <p
            id="login-subtitle"
            className="text-center text-sm text-muted mt-1"
          >
            Log in to your InstaChat account.
          </p>

          <form
            method="dialog"
            noValidate
            onSubmit={submit}
            className="mt-6 text-sm"
            aria-busy={busy}
          >
            <label htmlFor="login-email" className="font-medium">
              Email address
            </label>
            <div className="relative mt-2">
              <Mail className="login-icon" size={18} aria-hidden="true" />
              <input
                id="login-email"
                name="email"
                maxLength={254}
                type="email"
                autoComplete="username"
                required
                placeholder="Enter your email address"
                className="login-input pr-3"
                disabled={busy}
                aria-invalid={!!errors.email}
                aria-describedby={
                  errors.email ? 'login-email-error' : undefined
                }
                onChange={update}
              />
            </div>
            {errors.email && (
              <p
                id="login-email-error"
                className="mt-1 text-red-700"
                role="alert"
              >
                {errors.email}
              </p>
            )}

            <label htmlFor="login-password" className="block mt-4 font-medium">
              Password
            </label>
            <div className="relative mt-2">
              <Lock className="login-icon" size={18} aria-hidden="true" />
              <input
                id="login-password"
                name="password"
                maxLength={128}
                type={visible ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="Enter your password"
                className="login-input pr-12"
                disabled={busy}
                onChange={update}
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password ? 'login-password-error' : undefined
                }
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 grid w-11 place-items-center rounded-lg text-muted hover:text-leaf"
                aria-label={visible ? 'Hide password' : 'Show password'}
                onClick={() => setVisible(!visible)}
              >
                <PasswordIcon size={18} />
              </button>
            </div>
            {errors.password && (
              <p
                id="login-password-error"
                className="mt-1 text-red-700"
                role="alert"
              >
                {errors.password}
              </p>
            )}

            <div className="my-2 flex flex-wrap items-center justify-between gap-x-2 text-xs min-[420px]:text-sm">
              <a href={panel + '/forgot-password'} className="text-leaf">
                Forgot password?
              </a>
            </div>
            <button
              type="submit"
              disabled={busy || closing}
              className="btn-primary w-full min-h-12 text-base"
            >
              {busy ? (
                <>
                  <Loader2 className="animate-spin" size={18} /> Logging in...
                </>
              ) : (
                <>
                  Login <ArrowRight size={18} />
                </>
              )}
            </button>
            <p
              role="status"
              className="mt-3 text-center text-xs leading-5 text-muted"
            >
              {message}
            </p>
          </form>
        </div>
        <div
          id="auth-1"
          role="tabpanel"
          aria-labelledby="tab-1"
          hidden={!signup}
        >
          {started && (
            <>
              {!loaded && <p role="status">Loading registration...</p>}
              <iframe
                ref={signupFrame}
                title="Vendor registration"
                className="w-full border-0"
                src={panel + '/signup/personal-information?embed=signup'}
                onLoad={() => setLoaded(true)}
              />
            </>
          )}
        </div>
      </div>
    </dialog>
  )
}
