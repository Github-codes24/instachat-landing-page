import { useState } from 'react'
import { Check, Zap, Star } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    emoji: '🌱',
    desc: 'Perfect for small businesses getting started',
    monthlyPrice: 999,
    yearlyPrice: 799,
    color: 'border-line',
    btnClass: 'btn-secondary',
    badge: null,
    features: [
      '1 WhatsApp Number',
      '5,000 Messages / month',
      'AI Chatbot (Basic)',
      '2 Team Members',
      'Bulk Campaigns',
      'Basic Analytics',
      'Email Support',
      'API Access',
    ],
    notIncluded: ['Custom Branding', 'Priority Support', 'Dedicated Manager'],
  },
  {
    name: 'Growth',
    emoji: '🚀',
    desc: 'For growing businesses that need more power',
    monthlyPrice: 2499,
    yearlyPrice: 1999,
    color: 'border-green-500/50',
    btnClass: 'btn-primary',
    badge: 'Most Popular',
    features: [
      '3 WhatsApp Numbers',
      '25,000 Messages / month',
      'AI Chatbot (Advanced)',
      '10 Team Members',
      'Unlimited Campaigns',
      'Advanced Analytics',
      'Priority Email & Chat Support',
      'All Integrations',
      'Custom Branding',
      'A/B Testing',
    ],
    notIncluded: ['Dedicated Manager'],
  },
  {
    name: 'Enterprise',
    emoji: '🏢',
    desc: 'For large teams and enterprise needs',
    monthlyPrice: null,
    yearlyPrice: null,
    color: 'border-line',
    btnClass: 'btn-secondary',
    badge: null,
    features: [
      'Unlimited Numbers',
      'Unlimited Messages',
      'AI Chatbot (Custom)',
      'Unlimited Team Members',
      'All Growth Features',
      'SLA Guaranteed Uptime',
      'Dedicated Account Manager',
      'Custom Integrations',
      'On-boarding & Training',
      'White-label Solution',
      '24/7 Priority Support',
    ],
    notIncluded: [],
  },
]

const VOLUME_PRESETS = [
  { label: '5K', value: 5000 },
  { label: '15K', value: 15000 },
  { label: '25K', value: 25000 },
  { label: '50K', value: 50000 },
  { label: '100K+', value: 100000 },
]

function getRecommendedPlanName(volume) {
  if (volume <= 5000) return 'Starter'
  if (volume <= 25000) return 'Growth'
  return 'Enterprise'
}

export default function Pricing({ onOpenEnquiry }) {
  const [isYearly, setIsYearly] = useState(false)
  const [monthlyMessages, setMonthlyMessages] = useState(15000)
  const recommendedPlan = getRecommendedPlanName(monthlyMessages)

  return (
    <section id="pricing" className="section-space bg-white relative overflow-hidden">

      <div className="container">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="section-tag mb-5 mx-auto w-fit">
            <Zap className="w-4 h-4" />
            Simple Pricing
          </div>
          <h2 className="section-title mb-5">
            Transparent Pricing,{' '}
            <span className="gradient-text">No Hidden Fees</span>
          </h2>
          <p className="section-subtitle mx-auto mb-8">
            Start free, upgrade when ready. All plans include a 14-day free trial.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-1 bg-white border border-line rounded-full p-1.5">
            <button
              aria-pressed={!isYearly} onClick={() => setIsYearly(false)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !isYearly ? 'bg-green-500 text-forest' : 'text-muted hover:text-forest'
              }`}
            >
              Monthly
            </button>
            <button
              aria-pressed={isYearly} onClick={() => setIsYearly(true)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                isYearly ? 'bg-green-500 text-forest' : 'text-muted hover:text-forest'
              }`}
            >
              Yearly
              <span className="bg-cream text-forest text-xs px-2 py-0.5 rounded-full font-semibold">-20%</span>
            </button>
          </div>

          {/* Monthly Message Volume Recommender */}
          <div className="mt-8 mx-auto max-w-2xl rounded-2xl border border-line bg-cream/70 p-5 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <label
                  htmlFor="monthly-messages-slider"
                  className="text-sm font-semibold text-forest"
                >
                  Monthly Messages Volume
                </label>
                <p className="text-xs text-muted">
                  Slide to see which plan fits your monthly broadcast & chat volume
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-white border border-line px-3 py-1 text-xs font-bold text-forest">
                  {monthlyMessages >= 100000
                    ? '100,000+ msgs/mo'
                    : `${monthlyMessages.toLocaleString()} msgs/mo`}
                </span>
                <span className="rounded-full bg-green-500/15 border border-green-500/30 px-3 py-1 text-xs font-bold text-leaf">
                  Recommended: {recommendedPlan}
                </span>
              </div>
            </div>

            <input
              id="monthly-messages-slider"
              type="range"
              min={1000}
              max={100000}
              step={1000}
              value={monthlyMessages}
              onChange={(e) => setMonthlyMessages(Number(e.target.value))}
              className="w-full accent-green-600 cursor-pointer min-h-0 h-2"
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {VOLUME_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setMonthlyMessages(preset.value)}
                    className={`min-h-0 px-2.5 py-1 rounded-full text-xs font-semibold border transition ${
                      monthlyMessages === preset.value
                        ? 'bg-green-600 border-green-600 text-white'
                        : 'bg-white border-line text-muted hover:text-forest'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-muted">
                1K – 100K+ messages / month
              </span>
            </div>
          </div>
        </div>

        {/* Plans */}
        <div className="plans grid lg:grid-cols-3 gap-8 lg:gap-5">
          {plans.map((plan, i) => {
            const isRecommended = plan.name === recommendedPlan
            const badgeText = isRecommended
              ? 'Recommended for You'
              : plan.badge
            return (
            <div
              key={i}
              className={`relative border rounded-2xl p-7 transition-all duration-300 ${
                isRecommended
                  ? 'border-green-500 ring-2 ring-green-500/40 shadow-lg bg-gradient-to-b from-green-500/10 to-white'
                  : `${plan.color} bg-white`
              }`}
            >
              {badgeText && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 whitespace-nowrap bg-green-500 text-forest text-xs font-bold px-4 py-1.5 rounded-full shadow-sm">
                    <Star className="w-3.5 h-3.5" />
                    {badgeText}
                  </div>
                </div>
              )}

              <div className="mb-6">
                <div className="text-2xl mb-2">{plan.emoji}</div>
                <h3 className="text-forest font-bold text-xl mb-1">{plan.name}</h3>
                <p className="text-muted text-sm">{plan.desc}</p>
              </div>

              <div className="mb-6">
                {plan.monthlyPrice ? (
                  <div>
                    <div className="flex items-end gap-1">
                      <span className="text-4xl font-bold text-forest">
                        ₹{isYearly ? plan.yearlyPrice.toLocaleString() : plan.monthlyPrice.toLocaleString()}
                      </span>
                      <span className="text-muted text-sm mb-1.5">/month</span>
                    </div>
                    {isYearly && (
                      <div className="text-xs text-leaf mt-1">
                        Save ₹{((plan.monthlyPrice - plan.yearlyPrice) * 12).toLocaleString()}/year
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-3xl font-bold text-forest">Custom</div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onOpenEnquiry?.(plan.name)}
                className={`${plan.btnClass} w-full text-sm text-center block py-3 mb-7`}
              >
                Enquire Now
              </button>

              <div className="space-y-3">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-leaf flex-shrink-0" />
                    <span className="text-muted text-sm">{f}</span>
                  </div>
                ))}
                {plan.notIncluded.map((f, j) => (
                  <div key={j} className="flex items-center gap-2.5 ">
                    <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                      <div className="w-3 h-0.5 bg-gray-600 rounded"></div>
                    </div>
                    <span className="text-muted text-sm line-through">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            )
          })}
        </div>

        {/* Bottom Note */}
        <p className="text-center text-muted text-sm mt-10">
          All prices are exclusive of taxes. WhatsApp conversation charges apply separately as per Meta's pricing.
          <a href="#" className="text-leaf hover:underline ml-1">Learn more →</a>
        </p>
      </div>
    </section>
  )
}
