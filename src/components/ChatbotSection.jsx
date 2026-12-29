import { Bot, CheckCircle, Sparkles } from 'lucide-react'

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

const chatFlow = [
  { from: 'bot', msg: '👋 Hi! Welcome to StyleZone. How can I help you?', time: '2:30 PM' },
  { from: 'user', msg: 'Do you have red sneakers in size 10?', time: '2:30 PM' },
  { from: 'bot', msg: '✅ Yes! We have 3 styles in size 10. Let me show you...', time: '2:31 PM', typing: false },
  { from: 'bot', msg: '🛍️ Nike Air Max — ₹7,499\n👟 Adidas Ultraboost — ₹8,999\n⚡ Puma RS-X — ₹5,499\n\nWhich would you like to know more about?', time: '2:31 PM' },
]

export default function ChatbotSection() {
  return (
    <section id="chatbot" className="section-space relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                <div className="ml-auto">
                  <Sparkles className="w-5 h-5 text-leaf" />
                </div>
              </div>

              {/* Messages */}
              <div className="p-4 space-y-3 bg-white min-h-72">
                {chatFlow.map((msg, i) => (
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
                  {['Nike Air Max', 'Adidas Ultraboost', 'All Sneakers'].map(opt => (
                    <span key={opt} className="text-xs border border-green-500/40 text-leaf px-2.5 py-1 rounded-full hover:bg-green-500/10 transition-colors">
                      {opt}
                    </span>
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="bg-white border-t border-line px-3 py-2.5 flex items-center gap-2">
                <div className="flex-1 bg-white border border-line rounded-full px-4 py-2 text-sm text-muted">
                  Reply...
                </div>
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center hover:scale-105 transition-transform">
                  <svg className="w-4 h-4 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                  </svg>
                </div>
              </div>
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

            <a href="#" className="btn-primary inline-flex items-center gap-2">
              Try AI Chatbot Free
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
