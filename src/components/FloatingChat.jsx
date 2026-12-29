import { useEffect, useRef, useState } from 'react'
import { Bot, Loader2, Send, X } from 'lucide-react'
import { sendAssistantMessage } from '../services/assistantService'

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    role: 'assistant',
    text: 'Welcome to InstaChat! Ask me anything about plans, features, or WhatsApp automation.',
  },
]

const DEFAULT_WHATSAPP_MESSAGE =
  'Hello InstaChat Team, I would like to know more about your WhatsApp Business API plans and solutions.'

export default function FloatingChat() {
  const [draft, setDraft] = useState('')
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const listRef = useRef(null)

  useEffect(() => {
    if (!open || !listRef.current) return
    listRef.current.scrollTop = listRef.current.scrollHeight
  }, [open, messages, sending])

  async function handleSubmit(event) {
    event.preventDefault()
    const trimmed = draft.trim()
    if (!trimmed || sending) return

    const userMsg = { id: `user-${Date.now()}`, role: 'user', text: trimmed }
    // Exclude the static welcome greeting from API history
    const history = messages.filter((m) => m.id !== 'welcome')

    setMessages((prev) => [...prev, userMsg])
    setDraft('')
    setError('')
    setSending(true)

    try {
      const reply = await sendAssistantMessage({ message: trimmed, history })
      setMessages((prev) => [
        ...prev,
        { id: `assistant-${Date.now()}`, role: 'assistant', text: reply },
      ])
    } catch (err) {
      setError(err?.message || 'Something went wrong. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div
      className="whatsapp flex flex-col items-end gap-3"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
    >
      {open && (
        <aside
          id="support-chat"
          aria-label="InstaChat AI Assistant"
          className="flex max-h-[28rem] w-[min(22rem,calc(100vw-24px))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <div className="flex items-center gap-2">
              <Bot size={18} className="text-emerald-600" />
              <strong className="text-sm">InstaChat Assistant</strong>
            </div>
            <button
              type="button"
              aria-label="Close chat"
              className="grid h-8 w-8 place-items-center rounded-lg hover:bg-cream"
              onClick={() => setOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-2.5 overflow-y-auto px-4 py-3 text-sm"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={
                  msg.role === 'user'
                    ? 'ml-auto max-w-[85%] whitespace-pre-wrap rounded-xl rounded-br-sm bg-emerald-600 px-3 py-2 text-white'
                    : 'mr-auto max-w-[85%] whitespace-pre-wrap rounded-xl rounded-bl-sm bg-cream px-3 py-2 text-forest'
                }
              >
                {msg.text}
              </div>
            ))}
            {sending && (
              <div className="mr-auto flex w-fit items-center gap-2 rounded-xl rounded-bl-sm bg-cream px-3 py-2 text-xs text-muted">
                <Loader2 size={14} className="animate-spin" />
                <span>Thinking...</span>
              </div>
            )}
            {error && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                {error}
              </p>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line p-3"
          >
            <input
              aria-label="Message"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask about InstaChat..."
              maxLength={1000}
              disabled={sending}
              className="min-w-0 flex-1 rounded-lg bg-cream px-3 py-2 text-sm outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={sending || !draft.trim()}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-600 text-white transition-opacity disabled:opacity-40"
            >
              <Send size={16} />
            </button>
          </form>
        </aside>
      )}
      <button
        aria-label="Toggle chatbot"
        aria-expanded={open}
        aria-controls="support-chat"
        className="grid h-16 w-16 place-items-center rounded-full bg-green-500 text-forest"
        onClick={() => setOpen(!open)}
      >
        <Bot size={32} />
      </button>
      <a
        href={
          'https://wa.me/918381009662?text=' +
          encodeURIComponent(
            open && draft.trim() ? draft.trim() : DEFAULT_WHATSAPP_MESSAGE
          )
        }
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-600 transition-colors"
        title="Chat with us on WhatsApp"
      >
        <svg
          className="w-8 h-8 text-white"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  )
}
