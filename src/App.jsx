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
    <div className="min-h-screen bg-dark-900 text-white overflow-x-hidden">
      <Navbar onOpenEnquiry={handleOpenEnquiry} />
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
      <Footer />
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={handleCloseEnquiry}
        initialPlan={selectedPlan}
      />
    </div>
  )
}
