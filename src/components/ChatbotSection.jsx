import { useEffect, useRef, useState } from 'react'
import { Bot, CheckCircle, RotateCcw, Sparkles } from 'lucide-react'

const capabilities = [
  'Answer FAQs instantly, 24/7',
  'Qualify leads automatically',
  'Book appointments & demos',
  'Send product recommendations',
  'Handle order tracking queries',
  'Collect feedback & reviews',
  'Multi-language support',
  'Seamless human handoff',
]

const initialChatFlow = [
  { from: 'bot', msg: '👋 Hi! Welcome to InstaChat. How can I help your business today?', time: '2:30 PM' },
  { from: 'user', msg: 'How can I automate WhatsApp support & bulk campaigns?', time: '2:30 PM' },
  { from: 'bot', msg: '✅ With InstaChat, you get official WhatsApp Business API + 24/7 AI Chatbot!', time: '2:31 PM' },
  { from: 'bot', msg: '🤖 AI Chatbot — Instant 24/7 replies\n📢 Bulk Campaigns — Personalized broadcasts\n📊 Lead CRM — Track & convert leads\n\nWhat would you like to explore?', time: '2:31 PM' },
]

const QUICK_REPLIES = {
  'What are the plans?':
    '💎 Plans start at ₹999/mo (Starter), ₹2,499/mo (Growth), and custom Enterprise. Yearly billing saves 20%!',
  'How does AI Chatbot work?':
    '🤖 Our AI Chatbot answers FAQs 24/7, qualifies leads automatically, books demos, and hands off to your team anytime.',
  'Can I send Bulk Messages?':
    '📢 Yes! Send Meta-approved template campaigns to thousands of opted-in contacts with high delivery & live analytics.',
}

function getDemoBotReply(text) {
  const q = text.toLowerCase()
  if (q.includes('plan') || q.includes('price') || q.includes('cost') || q.includes('rate')) {
    return QUICK_REPLIES['What are the plans?']
  }
  if (q.includes('bot') || q.includes('ai') || q.includes('auto')) {
    return QUICK_REPLIES['How does AI Chatbot work?']
  }
  if (q.includes('bulk') || q.includes('campaign') || q.includes('broadcast') || q.includes('message')) {
    return QUICK_REPLIES['Can I send Bulk Messages?']
  }
  if (q.includes('api') || q.includes('meta') || q.includes('official') || q.includes('number')) {
    return '✅ InstaChat uses the official Meta WhatsApp Business Cloud API — safe, verified, and works with your business number.'
  }
  if (q.includes('demo') || q.includes('trial') || q.includes('free') || q.includes('start')) {
    return '🎉 You can start with a 14-day free trial! Click "Try AI Chatbot Free" on the right to book your setup.'
  }
  return '🤖 Great question! InstaChat helps you automate WhatsApp replies, run bulk campaigns, and manage leads. Try a question above or click "Try AI Chatbot Free"!'
}

function formatNow() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function ChatbotSection({ onOpenEnquiry }) {
  const [messages, setMessages] = useState(initialChatFlow)
  const [draft, setDraft] = useState('')
  const feedRef = useRef(null)
  const hasCustomMessages = messages.length > initialChatFlow.length

  useEffect(() => {
    if (!feedRef.current || !hasCustomMessages) return
    feedRef.current.scrollTop = feedRef.current.scrollHeight
  }, [messages, hasCustomMessages])

  function sendDemoMessage(rawText) {
    const text = rawText.trim()
    if (!text) return
    const now = formatNow()
    const reply = getDemoBotReply(text)
    setMessages((prev) => [
      ...prev,
      { from: 'user', msg: text, time: now },
      { from: 'bot', msg: reply, time: now },
    ])
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!draft.trim()) return
    sendDemoMessage(draft)
    setDraft('')
  }

  return (
    <section id="chatbot" className="section-space relative overflow-hidden">

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Chat mockup */}
          <div className="preview order-2 lg:order-1 mx-auto">
            <div className="relative bg-white border border-line rounded-3xl overflow-hidden  col-span-2">
              {/* Header */}
              <div className="bg-mint px-4 py-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="w-6 h-6 text-forest" />
                </div>
                <div>
                  <div className="text-forest font-semibold text-sm">InstaChat AI Assistant</div>
                  <div className="text-leaf text-xs">AI-Powered · Always On</div>
                </div>
                <div className="ml-auto flex items-center gap-2">
                  {hasCustomMessages && (
                    <button
                      type="button"
                      onClick={() => setMessages(initialChatFlow)}
                      title="Reset demo chat"
                      aria-label="Reset demo chat"
                      className="min-h-0 inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-semibold text-forest hover:bg-white transition"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Reset
                    </button>
                  )}
                  <Sparkles className="w-5 h-5 text-leaf" />
                </div>
              </div>

              {/* Messages */}
              <div ref={feedRef} className="p-4 space-y-3 bg-white min-h-72 max-h-80 overflow-y-auto">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'gap-2'}`}>
                    {msg.from === 'bot' && (
                      <div className="w-7 h-7 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0 mt-1">
                        <Bot className="w-4 h-4 text-leaf" />
                      </div>
                    )}
                    <div className="max-w-xs">
                      <div className={`text-sm px-3.5 py-2.5 rounded-2xl whitespace-pre-line leading-relaxed ${
                        msg.from === 'bot'
                          ? 'bg-white border border-line text-forest rounded-tl-sm'
                          : 'bg-green-500/20 border border-green-500/20 text-forest rounded-tr-sm'
                      }`}>
                        {msg.msg}
                      </div>
                      <div className={`text-xs text-muted mt-0.5 ${msg.from === 'user' ? 'text-right mr-1' : 'ml-1'}`}>
                        {msg.time} ✓✓
                      </div>
                    </div>
                  </div>
                ))}

                {/* Quick replies */}
                <div className="flex flex-wrap gap-2 pl-9">
                  {Object.keys(QUICK_REPLIES).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => sendDemoMessage(opt)}
                      className="min-h-0 text-xs border border-green-500/40 text-leaf px-2.5 py-1 rounded-full hover:bg-green-500/10 transition-colors cursor-pointer"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input */}
              <form
                onSubmit={handleSubmit}
                className="bg-white border-t border-line px-3 py-2.5 flex items-center gap-2"
              >
                <input
                  type="text"
                  aria-label="Demo reply message"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Reply..."
                  className="min-h-0 flex-1 bg-white border border-line rounded-full px-4 py-2 text-sm text-forest outline-none focus:border-green-500/50"
                />
                <button
                  type="submit"
                  aria-label="Send demo reply"
                  disabled={!draft.trim()}
                  className="min-h-0 w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50"
                >
                  <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                  </svg>
                </button>
              </form>
            </div>

            {/* Stats floating */}
            <div className="notice text-center">
              <div className="text-3xl font-bold gradient-text">3x</div>
              <div className="text-xs text-muted mt-0.5">Faster Response</div>
            </div>
            <div className="notice text-center">
              <div className="text-3xl font-bold text-blue-700">24/7</div>
              <div className="text-xs text-muted mt-0.5">Always Available</div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2">
            <div className="section-tag mb-5 w-fit">
              <Bot className="w-4 h-4" />
              AI Chatbot
            </div>
            <h2 className="section-title mb-5">
              Reply Instantly with{' '}
              <span className="gradient-text">AI Chatbot</span>
            </h2>
            <p className="section-subtitle mb-8">
              Let our intelligent AI handle customer conversations around the clock.
              Reduce response time from hours to seconds and never lose a lead again.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {capabilities.map((cap, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5 text-leaf flex-shrink-0" />
                  <span className="text-muted text-sm">{cap}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onOpenEnquiry?.('AI Chatbot')}
              className="btn-primary inline-flex items-center gap-2"
            >
              Try AI Chatbot Free
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
