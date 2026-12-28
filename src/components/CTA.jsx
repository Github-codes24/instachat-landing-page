import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react'

const perks = [
  { emoji: '✅', text: 'No Credit Card Required' },
  { emoji: '🚀', text: 'Setup in 5 Minutes' },
  { emoji: '🎯', text: '14-Day Free Trial' },
  { emoji: '🔒', text: 'Cancel Anytime' },
]

export default function CTA({ onOpenEnquiry }) {
  return (
    <section className="section-space relative overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 via-dark-900 to-emerald-900/10" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-green-500/15 border border-green-500/30 text-green-400 text-sm font-medium px-5 py-2.5 rounded-full mb-8 mx-auto">
          <Sparkles className="w-4 h-4" />
          Join 50,000+ businesses already growing with Digitpic
        </div>

        {/* Headline */}
        <h2 className="section-title mb-6">
          Ready to Transform Your{' '}
          <span className="gradient-text">WhatsApp Business?</span>
        </h2>

        {/* Subtext */}
        <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
          Start for free today. No technical skills needed. Get your first AI chatbot live
          and your first campaign sent in under 10 minutes.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            type="button"
            onClick={() => onOpenEnquiry?.()}
            className="btn-primary text-base  inline-flex items-center justify-center gap-2"
          >
            Enquire Now
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onOpenEnquiry?.()}
            className="btn-white text-base  inline-flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-5 h-5 text-green-600" />
            Talk to Sales
          </button>
        </div>

        {/* Perks */}
        <div className="flex flex-wrap justify-center gap-6">
          {perks.map((perk, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
              <span>{perk.emoji}</span>
              <span>{perk.text}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
