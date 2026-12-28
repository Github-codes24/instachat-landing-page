import FloatingChat from './components/FloatingChat'
import { useState } from 'react'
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

// Touch browsers can defer :active until release. Keep feedback on the
// touched element until the gesture ends or becomes a scroll.
function showTouchFeedback(event) {
  if (event.pointerType !== 'touch' || !event.isPrimary) return
  const target = event.target.closest(
    '.hero .preview, .card-dark, .partner-card, .plans > div, .steps > div, .btn-primary, .btn-white, .btn-secondary, .social-link, .whatsapp a, button[aria-pressed]'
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
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')

  const handleOpenEnquiry = (planName = '') => {
    setSelectedPlan(typeof planName === 'string' ? planName : '')
    setEnquiryModalOpen(true)
  }

  const handleCloseEnquiry = () => {
    setEnquiryModalOpen(false)
  }

  return (
    <div onPointerDownCapture={showTouchFeedback} className="min-h-screen bg-dark-900 text-slate-50">
      <Navbar onOpenEnquiry={handleOpenEnquiry} />
      <main>
      <Hero onOpenEnquiry={handleOpenEnquiry} />
      <TrustedBy />
      <Features />
      <HowItWorks />
      <ChatbotSection />
      <BulkCampaigns />
      <Integrations />
      <Pricing onOpenEnquiry={handleOpenEnquiry} />
      <Testimonials />
      <FAQ />
      <CTA onOpenEnquiry={handleOpenEnquiry} />
      </main>
      <Footer />
      <FloatingChat />
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={handleCloseEnquiry}
        initialPlan={selectedPlan}
      />
    </div>
  )
}
