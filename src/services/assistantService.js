import { getLandingApiBaseUrl } from './enquiryService'

const MAX_MESSAGE_LENGTH = 1000
const MAX_HISTORY_TURNS = 8

/**
 * Sends a chat message and recent conversation history to the public
 * landing-page AI assistant endpoint and returns the assistant reply.
 */
export async function sendAssistantMessage({ message, history = [], signal } = {}) {
  const trimmed = typeof message === 'string' ? message.trim() : ''
  if (!trimmed) {
    throw new Error('Please enter a message.')
  }
  if (trimmed.length > MAX_MESSAGE_LENGTH) {
    throw new Error(`Message cannot exceed ${MAX_MESSAGE_LENGTH} characters.`)
  }

  const sanitizedHistory = Array.isArray(history)
    ? history
        .filter(
          (item) =>
            item &&
            (item.role === 'user' || item.role === 'assistant' || item.role === 'model') &&
            typeof item.text === 'string' &&
            item.text.trim()
        )
        .slice(-MAX_HISTORY_TURNS)
        .map((item) => ({
          role: item.role,
          text: item.text.trim().slice(0, MAX_MESSAGE_LENGTH),
        }))
    : []

  const baseUrl = getLandingApiBaseUrl()

  let response
  try {
    response = await fetch(`${baseUrl}/api/v1/public/assistant/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        message: trimmed,
        history: sanitizedHistory,
      }),
      signal,
    })
  } catch (err) {
    if (err?.name === 'AbortError') throw err
    throw new Error('Unable to reach the assistant right now. Please try again.')
  }

  let payload = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!response.ok || payload?.success === false) {
    const serverMessage =
      typeof payload?.message === 'string' && payload.message.trim()
        ? payload.message
        : `Request failed with status ${response.status}.`
    throw new Error(serverMessage)
  }

  const reply = payload?.data?.reply
  if (typeof reply !== 'string' || !reply.trim()) {
    throw new Error('Received an empty response from the assistant.')
  }

  return reply.trim()
}
