import BrandLogo from './BrandLogo'
import { Twitter, Linkedin, Instagram, Youtube, ArrowRight } from 'lucide-react'

const footerLinks = {
  Product: ['AI Chatbot', 'Bulk Campaigns', 'Lead Management', 'Team Inbox', 'Automation', 'Analytics', 'Integrations', 'WhatsApp API'],
  Company: ['About Us', 'Blog', 'Careers', 'Press Kit', 'Partners', 'Case Studies', 'Affiliate Program'],
  Support: ['Documentation', 'Help Center', 'API Reference', 'Status Page', 'Community', 'Changelog'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Refund Policy'],
}

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-white/5">
      {/* Newsletter Strip */}
      <div className="bg-dark-800/50 border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-3">
            <div>
              <h2 className="text-white font-semibold text-lg">Stay updated with Digitpic</h2>
              <p className="text-slate-300 text-sm mt-1">Get tips, feature updates, and growth strategies in your inbox.</p>
            </div>
            <div className="flex flex-col min-[375px]:flex-row gap-2 w-full lg:w-auto">
              <input
                aria-label="Newsletter email" type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-72 bg-dark-700 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-green-500/50 transition-colors"
              />
              <button className="btn-primary py-2.5 px-3 sm:px-4 text-sm flex items-center gap-1.5">
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 lg:py-7">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-x-4 gap-y-4 sm:gap-x-6 xl:gap-x-8">
          {/* Brand Column */}
          <div className="col-span-2">
            <a href="#" className="brand mb-1">
              <BrandLogo />
            </a>
            <p className="text-slate-300 text-sm leading-5 mb-2.5">
              India's leading WhatsApp Business API platform. Helping 50,000+ businesses
              sell, support, and grow on WhatsApp.
            </p>

            {/* Socials */}
            <div className="flex gap-2">
              {socials.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="social-link w-11 h-11 rounded-lg bg-dark-700 border border-dark-500 flex items-center justify-center text-slate-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            {/* Meta Badge */}
            <div className="mt-2.5 inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-lg">
              <span className="text-blue-400 text-xs font-semibold">Meta Business Partner</span>
              <span className="text-blue-500">✓</span>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links], i) => (
            <div key={i}>
              <h2 className="text-white font-semibold text-sm mb-1.5">{category}</h2>
              <ul>
                {links.map((link, j) => (
                  <li key={j}>
                    <a
                      href="#"
                      className="flex min-h-7 items-center text-slate-300 text-sm transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-3">
        <div className="max-w-7xl mx-auto pl-4 sm:pl-6 lg:pl-8 pr-16 sm:pr-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1">
          <p className="text-gray-600 text-sm">
            © {new Date().getFullYear()} InstaChat Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex shrink-0 items-center gap-2 text-gray-600 text-sm">
            <span>Made with</span>
            <span className="text-green-500">💚</span>
            <span>in India</span>
            <span className="ml-2">🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
