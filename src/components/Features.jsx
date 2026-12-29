import { Bot, Megaphone, Users, Zap, BarChart3, Shield, MessageCircle, Workflow } from 'lucide-react'

const features = [
  {
    icon: Bot,
    title: 'AI Chatbot',
    description: 'Instantly respond to customer queries 24/7 with intelligent AI-powered chatbots. No coding required.',
    badge: 'Powered by AI',
  },
  {
    icon: Megaphone,
    title: 'Bulk Campaigns',
    description: 'Send personalized WhatsApp messages to thousands of contacts at once with high open rates.',
    badge: 'High Delivery',
  },
  {
    icon: Users,
    title: 'Lead Management',
    description: 'Capture, track and nurture leads through your sales funnel directly on WhatsApp.',
    badge: 'CRM Built-in',
  },
  {
    icon: Workflow,
    title: 'Smart Automation',
    description: 'Build powerful workflows to automate follow-ups, drip campaigns, and customer journeys.',
    badge: 'No-Code Builder',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reports',
    description: 'Get real-time insights on message delivery, opens, clicks, and campaign performance.',
    badge: 'Real-time',
  },
  {
    icon: MessageCircle,
    title: 'Team Inbox',
    description: 'Collaborate with your team in a shared inbox. Assign chats, add notes, and never miss a lead.',
    badge: 'Multi-agent',
  },
  {
    icon: Shield,
    title: 'Official API Access',
    description: 'Send messages at scale via official WhatsApp Business API with no risk of account bans.',
    badge: 'Meta Verified',
  },
  {
    icon: Zap,
    title: 'Instant Notifications',
    description: 'Send order updates, payment confirmations, OTPs and transactional alerts instantly.',
    badge: 'Transactional',
  },
]

export default function Features() {
  return (
    <section id="features" className="section-space relative overflow-hidden">
      {/* BG */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="section-tag mb-5 mx-auto w-fit">
            <Zap className="w-4 h-4" />
            Everything You Need
          </div>
          <h2 className="section-title mb-5">
            All-in-One WhatsApp{' '}
            <span className="gradient-text">Business Platform</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Everything your business needs to sell, support, and grow on WhatsApp —
            all in one powerful dashboard.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid auto-rows-fr grid-cols-1 sm:grid-cols-2 min-[1100px]:grid-cols-4 gap-5">
          {features.map((feature, i) => (
            <div
              key={i}
              className="surface-card"
            >
              {/* Badge */}
              <div className="float-right inline-flex items-center text-xs font-medium text-muted bg-cream px-2.5 py-1 rounded-full mb-4">
                {feature.badge}
              </div>

              {/* Icon */}
              <div className="feature-icon w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-leaf" />
              </div>

              {/* Content */}
              <h3 className="text-forest font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{feature.description}</p>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
