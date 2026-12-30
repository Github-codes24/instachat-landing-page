import { Link, Plug } from 'lucide-react'

const integrations = [
  { name: 'Shopify', emoji: '🛒', category: 'E-Commerce', color: 'from-green-600 to-green-700' },
  { name: 'WooCommerce', emoji: '🏪', category: 'E-Commerce', color: 'from-purple-600 to-violet-700' },
  { name: 'Razorpay', emoji: '💳', category: 'Payments', color: 'from-blue-600 to-blue-700' },
  { name: 'Google Sheets', emoji: '📊', category: 'Productivity', color: 'from-green-700 to-emerald-700' },
  { name: 'Instagram', emoji: '📸', category: 'Social', color: 'from-pink-500 to-rose-600' },
  { name: 'Facebook', emoji: '📘', category: 'Social', color: 'from-blue-600 to-indigo-700' },
  { name: 'WhatsApp', emoji: '💬', category: 'Messaging', color: 'from-emerald-500 to-green-600' },
]

export default function Integrations() {
  return (
    <section id="integrations" className="section-space relative overflow-hidden">

      <div className="container">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="section-tag mb-5 mx-auto w-fit">
            <Plug className="w-4 h-4" />
            Integrations
          </div>
          <h2 className="section-title mb-5">
            Connects With Your{' '}
            <span className="gradient-text">Favorite Tools</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Integrate InstaChat with 100+ tools you already use. Sync data, trigger
            messages, and automate workflows across your entire business stack.
          </p>
        </div>

        {/* Integration Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-10">
          {integrations.map((integration, i) => (
            <div
              key={i}
              className="partner-card group bg-white border border-line rounded-2xl p-2 py-4 flex flex-col items-center gap-3 transition-all duration-300 cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${integration.color} flex items-center justify-center text-2xl group-hover:scale-105 transition-transform `}>
                {integration.emoji}
              </div>
              <div className="text-center">
                <div className="text-forest text-sm font-medium">{integration.name}</div>
                <div className="text-muted text-xs mt-0.5">{integration.category}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2 text-muted text-sm">
            <Link className="w-4 h-4 text-leaf" />
            <span>100+ integrations available</span>
          </div>
          <span className="hidden sm:block text-gray-700">•</span>
          <div className="flex items-center gap-2 text-muted text-sm">
            <span>+ REST API & Webhooks for custom integrations</span>
          </div>
          <a href="#" className="btn-secondary text-sm py-2 px-5 inline-flex items-center gap-1.5">
            View All Integrations
          </a>
        </div>
      </div>
    </section>
  )
}
