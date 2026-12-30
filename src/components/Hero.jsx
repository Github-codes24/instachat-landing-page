import { useEffect, useRef, useState } from 'react'
import Workflow from "./Workflow"
import { ArrowRight, Play, CheckCircle, Zap, Users, MessageSquare, Smile, Paperclip, MoreVertical, ChevronLeft, RotateCcw } from 'lucide-react'

const PLAN_OPTIONS = [
  { label: 'Starter 🌱', plan: 'Starter', reply: 'Starter (₹999/mo): 1 WhatsApp Number, 5,000 msgs/mo & Basic AI Chatbot.' },
  { label: 'Growth 🚀', plan: 'Growth', reply: 'Growth (₹2,499/mo): 3 Numbers, 25,000 msgs/mo, Advanced AI & Unlimited Campaigns.' },
  { label: 'Enterprise 🏢', plan: 'Enterprise', reply: 'Enterprise (Custom): Unlimited Numbers & Messages, Dedicated Manager & White-label.' },
]

function getHeroBotReply(text) {
  const q = text.toLowerCase()
  if (q.includes('starter')) return { reply: PLAN_OPTIONS[0].reply, plan: 'Starter' }
  if (q.includes('growth')) return { reply: PLAN_OPTIONS[1].reply, plan: 'Growth' }
  if (q.includes('enterprise')) return { reply: PLAN_OPTIONS[2].reply, plan: 'Enterprise' }
  if (q.includes('price') || q.includes('plan') || q.includes('cost')) {
    return { reply: 'Plans start at ₹999/mo (Starter) and ₹2,499/mo (Growth). Choose a plan below or click Enquire Now!', plan: '', showOptions: true }
  }
  return { reply: 'Thanks for reaching out! Pick a plan option below or click Enquire Now for a live demo.', plan: '', showOptions: true }
}

const badges = [
  { icon: CheckCircle, text: 'Official WhatsApp Business API' },
  { icon: Zap, text: 'AI-Powered Automation' },
  { icon: Users, text: 'No Coding Required' },
]

export default function Hero({ onOpenEnquiry }) {
  const [draft, setDraft] = useState('')
  const [extraMessages, setExtraMessages] = useState([])
  const feedRef = useRef(null)

  useEffect(() => {
    if (!feedRef.current || extraMessages.length === 0) return
    feedRef.current.scrollTop = feedRef.current.scrollHeight
  }, [extraMessages])

  function sendHeroMessage(text, preset = null) {
    const trimmed = text.trim()
    if (!trimmed) return
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    const bot = preset || getHeroBotReply(trimmed)
    setExtraMessages((prev) => [
      ...prev,
      { from: 'user', text: trimmed, time: now },
      { from: 'bot', text: bot.reply, plan: bot.plan, showOptions: bot.showOptions, time: now },
    ])
  }

  function handleFormSubmit(event) {
    event.preventDefault()
    if (!draft.trim()) return
    sendHeroMessage(draft)
    setDraft('')
  }
  return (
    <section className="hero">
      <div className="relative z-10 container w-full">
        <div className="hero-layout grid lg:grid-cols-2 gap-10 items-center lg:items-start">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="section-tag mb-5 ">
              <span className="w-2 h-2 rounded-full bg-green-400 "></span>
              Official WhatsApp Business API Partner
            </div>

            {/* Headline */}
            <h1 className="font-bold mb-5">
              Supercharge Your{' '}
              <span className="gradient-text">WhatsApp</span>{' '}
              Business Communication
            </h1>

            {/* Subheadline */}
            <p className="text-muted text-base xl:text-lg leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0">
              Reply instantly with AI Chatbot · Automate follow-ups & workflows ·
              Send bulk personalized campaigns · Track & manage leads easily
            </p>

            {/* Badges */}
            <div className="benefits">
              {badges.map((badge, i) => (
                <span key={i} className="flex items-center gap-1.5 text-sm text-muted">
                  <badge.icon className="w-4 h-4 text-leaf" />
                  {badge.text}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <button
                type="button"
                onClick={() => onOpenEnquiry?.()}
                className="btn-primary text-base  inline-flex items-center justify-center gap-2"
              >
                Enquire Now
                <ArrowRight className="w-5 h-5" />
              </button>
              <a href="#chatbot" className="btn-secondary text-base  inline-flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Watch Demo
              </a>
            </div>

          </div>

          {/* Right Content - Chat UI Mockup */}
          <div className="hero-demo">
            <div className="preview">
              {/* Phone mockup */}
              <div className="relative bg-white border border-line rounded-3xl  overflow-hidden">
                {/* Phone header */}
                <div className="bg-white px-4 py-3 flex items-center gap-3 border-b border-line">
                  <ChevronLeft size={20} aria-hidden="true" />
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-forest font-bold text-sm">I</div>
                  <div>
                    <div className="text-forest text-sm font-semibold">InstaChat Bot</div>
                    <div className="text-leaf text-xs flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span>
                      Online
                    </div>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5">
                    {extraMessages.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setExtraMessages([])}
                        title="Reset demo chat"
                        aria-label="Reset demo chat"
                        className="min-h-0 inline-flex items-center gap-1 rounded-full border border-line bg-cream px-2.5 py-1 text-[11px] font-semibold text-forest hover:bg-mint/40 transition"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Reset
                      </button>
                    )}
                    <MoreVertical size={20} aria-hidden="true" />
                  </div>
                </div>

                {/* Chat messages */}
                <div ref={feedRef} className="p-4 space-y-3 chat-feed max-h-[310px] overflow-y-auto">
                  {/* Incoming */}
                  <div className="chat-bubble flex gap-2 max-w-xs">
                    <div className="w-7 h-7 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-xs text-leaf flex-shrink-0 mt-1">I</div>
                    <div>
                      <div className="bg-white border border-line text-forest text-sm px-3.5 py-2.5 rounded-2xl rounded-tl-sm">
                        👋 Hi! Welcome to InstaChat. How can I help you today?
                      </div>
                      <div className="text-xs text-muted mt-1 ml-1">10:24 AM ✓✓</div>
                    </div>
                  </div>

                  {/* Outgoing */}
                  <div className="chat-bubble flex justify-end">
                    <div>
                      <div className="bg-green-500/20 border border-green-500/20 text-forest text-sm px-3.5 py-2.5 rounded-2xl rounded-tr-sm max-w-full">
                        I want to know about pricing
                      </div>
                      <div className="text-xs text-muted mt-1 mr-1 text-right">10:24 AM ✓✓</div>
                    </div>
                  </div>

                  {/* Incoming - quick reply */}
                  <div className="chat-bubble flex gap-2 max-w-xs">
                    <div className="w-7 h-7 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-xs text-leaf flex-shrink-0 mt-1">I</div>
                    <div className="space-y-2">
                      <div className="bg-white border border-line text-forest text-sm px-3.5 py-2.5 rounded-2xl rounded-tl-sm">
                        Sure! We have 3 plans — Starter, Growth & Enterprise. 🚀
                        <br/>Which one fits your business?
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {PLAN_OPTIONS.map((opt) => (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => sendHeroMessage(opt.label, opt)}
                            className="min-h-0 text-xs border border-green-500/40 text-leaf px-2.5 py-1 rounded-full hover:bg-green-500/10 transition-colors cursor-pointer"
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      <div className="text-xs text-muted ml-1">10:25 AM ✓✓</div>
                    </div>
                  </div>

                  {/* Interactive replies */}
                  {extraMessages.map((msg, idx) =>
                    msg.from === 'user' ? (
                      <div key={idx} className="chat-bubble flex justify-end">
                        <div>
                          <div className="bg-green-500/20 border border-green-500/20 text-forest text-sm px-3.5 py-2.5 rounded-2xl rounded-tr-sm max-w-full">
                            {msg.text}
                          </div>
                          <div className="text-xs text-muted mt-1 mr-1 text-right">{msg.time} ✓✓</div>
                        </div>
                      </div>
                    ) : (
                      <div key={idx} className="chat-bubble flex gap-2 max-w-xs">
                        <div className="w-7 h-7 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-xs text-leaf flex-shrink-0 mt-1">I</div>
                        <div>
                          <div className="bg-white border border-line text-forest text-sm px-3.5 py-2.5 rounded-2xl rounded-tl-sm">
                            {msg.text}
                          </div>
                          {msg.showOptions && (
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              {PLAN_OPTIONS.map((opt) => (
                                <button
                                  key={opt.label}
                                  type="button"
                                  onClick={() => sendHeroMessage(opt.label, opt)}
                                  className="min-h-0 text-xs border border-green-500/40 text-leaf px-2.5 py-1 rounded-full hover:bg-green-500/10 transition-colors cursor-pointer bg-white"
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                          )}
                          {msg.plan && (
                            <button
                              type="button"
                              onClick={() => onOpenEnquiry?.(msg.plan)}
                              className="min-h-0 text-xs font-semibold text-leaf hover:underline ml-1 mt-1"
                            >
                              Enquire for {msg.plan} →
                            </button>
                          )}
                          <div className="text-xs text-muted mt-1 ml-1">{msg.time} ✓✓</div>
                        </div>
                      </div>
                    )
                  )}

                  {/* Typing indicator */}
                  {extraMessages.length === 0 && (
                    <div className="chat-bubble flex gap-2">
                      <div className="w-7 h-7 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center text-xs text-leaf flex-shrink-0">I</div>
                      <div className="bg-white border border-line px-3.5 py-3 rounded-2xl rounded-tl-sm flex gap-1 items-center">
                        <div className="typing-dot w-2 h-2 rounded-full bg-gray-500"></div>
                        <div className="typing-dot w-2 h-2 rounded-full bg-gray-500"></div>
                        <div className="typing-dot w-2 h-2 rounded-full bg-gray-500"></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input bar */}
                <form
                  onSubmit={handleFormSubmit}
                  className="bg-white border-t border-line px-3 py-2.5 flex items-center gap-2"
                >
                  <div className="flex-1 flex items-center gap-2 bg-white border border-line rounded-full px-3.5 py-1.5 text-sm text-muted">
                    <Smile size={18} aria-hidden="true" className="shrink-0" />
                    <input
                      type="text"
                      aria-label="Hero demo message"
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder="Type a message..."
                      className="min-h-0 w-full bg-transparent text-sm text-forest outline-none"
                    />
                    <Paperclip size={16} className="ml-auto shrink-0" aria-hidden="true" />
                  </div>
                  <button
                    type="submit"
                    aria-label="Send hero demo message"
                    disabled={!draft.trim()}
                    className="min-h-0 w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50"
                  >
                    <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                    </svg>
                  </button>
                </form>
              </div>

              {/* Notifications */}
              <div className="notice">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4 text-leaf" />
                  </div>
                  <div>
                    <div className="text-forest text-xs font-medium">New Lead</div>
                    <div className="text-muted text-xs">+91 98••• ••210</div>
                  </div>
                </div>
              </div>

            </div>
            <Workflow />
          </div>
        </div>
      </div>
    </section>
  )
}
