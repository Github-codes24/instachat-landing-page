import FloatingChat from './components/FloatingChat'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedBy from './components/TrustedBy'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import ChatbotSection from './components/ChatbotSection'
import BulkCampaigns from './components/BulkCampaigns'
import Integrations from './components/Integrations'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import EnquiryModal from './components/EnquiryModal'
import LegalDocumentPage from './components/LegalDocumentPage'

function getLegalDocKey(pathname) {
  const clean = (pathname || '/').replace(/\/+$/, '') || '/'
  if (clean === '/terms-of-service') return 'terms'
  if (clean === '/privacy-policy') return 'privacy'
  return null
}

// Touch browsers can defer :active until release. Keep feedback on the
// touched element until the gesture ends or becomes a scroll.
function showTouchFeedback(event) {
  if (event.pointerType !== 'touch' || !event.isPrimary) return
  const target = event.target.closest(
    '.hero .preview, .surface-card, .partner-card, .plans > div, .steps > div, .btn-primary, .btn-white, .btn-secondary, .social-link, .whatsapp a, button[aria-pressed]'
  )
  if (!target || target.matches(':disabled')) return
  target.dataset.pressed = 'true'
  const clear = () => {
    delete target.dataset.pressed
    window.removeEventListener('pointerup', clear)
    window.removeEventListener('pointercancel', clear)
  }
  window.addEventListener('pointerup', clear)
  window.addEventListener('pointercancel', clear)
}

export default function App() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("entered")
        observer.unobserve(entry.target)
      }
    })
    document.querySelectorAll("main > .section-space").forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')
  const [legalDocKey, setLegalDocKey] = useState(() =>
    getLegalDocKey(window.location.pathname)
  )

  useEffect(() => {
    const onPopState = () => {
      setLegalDocKey(getLegalDocKey(window.location.pathname))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigateTo = (path) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path)
    }
    setLegalDocKey(getLegalDocKey(path))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOpenEnquiry = (planName = '') => {
    setSelectedPlan(typeof planName === 'string' ? planName : '')
    setEnquiryModalOpen(true)
  }

  const handleCloseEnquiry = () => {
    setEnquiryModalOpen(false)
  }

  return (
    <div onPointerDownCapture={showTouchFeedback} className="min-h-screen bg-cream text-forest">
      <Navbar onOpenEnquiry={handleOpenEnquiry} />
      {legalDocKey ? (
        <LegalDocumentPage docKey={legalDocKey} onNavigate={navigateTo} />
      ) : (
        <main>
          <Hero onOpenEnquiry={handleOpenEnquiry} />
          <TrustedBy />
          <Features />
          <HowItWorks />
          <ChatbotSection onOpenEnquiry={handleOpenEnquiry} />
          <BulkCampaigns />
          <Integrations />
          <Pricing onOpenEnquiry={handleOpenEnquiry} />
          <Testimonials />
          <FAQ />
          <CTA onOpenEnquiry={handleOpenEnquiry} />
        </main>
      )}
      <Footer onNavigate={navigateTo} />
      <FloatingChat />
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={handleCloseEnquiry}
        initialPlan={selectedPlan}
      />
    </div>
  )
}
