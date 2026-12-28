import { useEffect, useRef, useState } from 'react'

const base = (
  import.meta.env.VITE_API_BASE_URL ||
  'https://whatsapp-api-backend-van7.onrender.com'
).replace(/\/+$/, '')

function readToken() {
  const value = localStorage.getItem('token')
  try {
    return JSON.parse(value)
  } catch {
    return value
  }
}

function clearSession(token) {
  if (token !== readToken()) return
  localStorage.removeItem('token')
  localStorage.removeItem('instachat.session')
}

function rejected(message = 'Session expired. Please log in again.') {
  return Object.assign(new Error(message), { revoked: true })
}

async function request(path, options) {
  const response = await fetch(base + '/api/vendor/' + path, {
    cache: 'no-store',
    ...options,
  })
  const body = await response.json().catch(() => null)
  if (
    !response.ok ||
    body?.isSuccess !== true ||
    body.success === false ||
    !body.data
  ) {
    const message = body?.message || 'Could not verify your vendor account.'
    if ([401, 403, 404].includes(response.status) || response.ok)
      throw rejected(message)
    throw new Error(message)
  }
  return body.data
}

// Decoded claims can reject a stale session. Only GET /me can authorize it.
function claims(token) {
  try {
    const [header, payload, signature, extra] = token.split('.')
    if (!header || !signature || extra !== undefined) throw rejected()
    const { exp, iat, sub } = JSON.parse(
      atob(payload.replace(/-/g, '+').replace(/_/g, '/')),
    )
    if (
      !Number.isFinite(exp) ||
      !Number.isFinite(iat) ||
      !sub ||
      exp * 1000 <= Date.now()
    ) {
      throw rejected()
    }
    return { expiresAt: exp * 1000, issuedAt: iat * 1000, sub }
  } catch {
    throw rejected()
  }
}

async function verify(token, signal) {
  const { expiresAt, issuedAt, sub } = claims(token)
  const { vendor } = await request('me', {
    method: 'GET',
    headers: { Authorization: 'Bearer ' + token },
    signal,
  })
  if (
    vendor?._id !== sub ||
    expiresAt <= Date.now() ||
    (vendor.lastLogoutAt && issuedAt <= Date.parse(vendor.lastLogoutAt))
  ) {
    throw rejected()
  }
  if (vendor.approvalStatus === 'Pending Approval') {
    throw rejected('Your registration is awaiting Admin approval.')
  }
  if (
    vendor.approvalStatus !== 'Approved' ||
    vendor.accountStatus !== 'Active' ||
    vendor.access?.canPerformActions === false ||
    vendor.access?.accessMode === 'READ_ONLY'
  ) {
    throw rejected(
      'Dashboard access requires Admin approval and an active vendor account.',
    )
  }
  return { vendor, expiresAt }
}

export function useVendorSession() {
  const pending = useRef(null)
  const [session, setSession] = useState({ status: 'checking' })

  useEffect(() => {
    if (session.status !== 'authenticated') return
    const delay = session.expiresAt - Date.now()
    if (delay > 2147483647) return
    const expiry = setTimeout(() => {
      setSession({ status: 'guest' })
      clearSession(session.token)
    }, delay)
    return () => clearTimeout(expiry)
  }, [session])

  useEffect(() => {
    function revoke() {
      pending.current?.abort()
      setSession({ status: 'guest' })
      clearSession(readToken())
    }

    async function refresh(event) {
      if (event?.type === 'storage' && event.key && event.key !== 'token')
        return
      if (event?.type === 'pageshow' && !event.persisted) return
      pending.current?.abort()
      pending.current = new AbortController()
      const { signal } = pending.current
      let token
      try {
        token = readToken()
        if (!token) {
          setSession({ status: 'guest' })
          if (localStorage.getItem('instachat.session') !== null)
            clearSession(token)
          return
        }
        setSession({ status: 'checking' })
        if (document.hidden) return
        const { expiresAt } = await verify(token, signal)
        if (!signal.aborted && token === readToken()) {
          setSession({ status: 'authenticated', token, expiresAt })
        }
      } catch (error) {
        if (signal.aborted) return
        setSession({ status: 'guest' })
        if (error.revoked) clearSession(token)
      }
    }

    refresh()
    const events = ['storage', 'focus', 'pageshow', 'online']
    events.forEach((name) => window.addEventListener(name, refresh))
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('instachat:auth-revoked', revoke)
    const timer = setInterval(() => {
      if (!document.hidden) refresh()
    }, 60000)
    return () => {
      pending.current?.abort()
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('instachat:auth-revoked', revoke)
      clearInterval(timer)
      events.forEach((name) => window.removeEventListener(name, refresh))
    }
  }, [])

  async function login({ email, password }, signal) {
    const previous = readToken()
    const { token } = await request('login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      signal,
    })
    const { vendor, expiresAt } = await verify(token, signal)
    signal.throwIfAborted()
    if (previous !== readToken())
      throw new Error('Session changed. Please try again.')
    pending.current?.abort()
    try {
      localStorage.setItem('instachat.session', JSON.stringify(vendor))
      localStorage.setItem('token', JSON.stringify(token))
    } catch {
      localStorage.removeItem('instachat.session')
      throw new Error('Allow browser storage to stay signed in.')
    }
    setSession({ status: 'authenticated', token, expiresAt })
  }

  return { status: session.status, login }
}
