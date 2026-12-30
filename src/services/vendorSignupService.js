import { getLandingApiBaseUrl } from './enquiryService'

/**
 * Registers a new vendor account via POST /api/vendor/signup.
 */
export async function signupVendorAccount(payload, { signal } = {}) {
  const baseUrl = getLandingApiBaseUrl()

  let response
  try {
    response = await fetch(`${baseUrl}/api/vendor/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal,
    })
  } catch (err) {
    if (err?.name === 'AbortError') throw err
    throw new Error('Unable to reach the server. Please check your connection and try again.')
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok || data?.isSuccess === false || data?.success === false) {
    const firstFieldError =
      Array.isArray(data?.errors) && data.errors.length > 0
        ? data.errors[0]?.message || data.errors[0]
        : null
    const message =
      (typeof firstFieldError === 'string' && firstFieldError.trim()) ||
      (typeof data?.message === 'string' && data.message.trim()) ||
      `Registration failed (${response.status}).`
    const error = new Error(message)
    error.fieldErrors = Array.isArray(data?.errors) ? data.errors : []
    throw error
  }

  return {
    message: data?.message || 'Vendor account created successfully.',
    vendor: data?.data?.vendor || null,
  }
}
