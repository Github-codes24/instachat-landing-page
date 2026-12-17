import { useState, useEffect, useRef } from 'react'
import {
  X,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Building2,
  User,
  Mail,
  Phone,
  MessageSquare,
  Briefcase,
  Layers,
  BarChart3,
  Sparkles,
  Info,
  ChevronDown,
} from 'lucide-react'

const INDUSTRY_OPTIONS = [
  'E-Commerce & Retail',
  'Healthcare & Clinics',
  'Real Estate',
  'Education & EdTech',
  'Finance & Insurance',
  'Travel & Hospitality',
  'SaaS & Technology',
  'Marketing Agency',
  'Logistics & Supply Chain',
  'Other',
]

const INTERESTED_IN_OPTIONS = [
  'WhatsApp Business API',
  'AI Chatbot',
  'Bulk Messaging',
  'Automation',
  'Team Inbox',
  'Complete InstaChat Platform',
]

const VOLUME_OPTIONS = [
  'Up to 5,000 messages / month',
  '5,000 – 25,000 messages / month',
  '25,000 – 100,000 messages / month',
  '100,000 – 500,000 messages / month',
  '500,000+ messages / month',
]

const PLAN_OPTIONS = ['Starter', 'Growth', 'Enterprise']

const createInitialFormState = (preferredPlan = '') => ({
  fullName: '',
  businessName: '',
  email: '',
  mobileNumber: '',
  whatsappNumber: '',
  industry: '',
  interestedIn: '',
  monthlyMessageVolume: '',
  preferredPlan,
  additionalRequirements: '',
})

/**
 * ============================================================================
 * FUTURE BACKEND INTEGRATION POINT (Frontend-Only Placeholder)
 * ============================================================================
 * Keep this integration boundary separate from UI rendering so a backend
 * developer can wire up the real API endpoint without touching form layout.
 *
 * Expected payload structure:
 * {
 *   fullName: string,
 *   businessName: string,
 *   email: string,
 *   mobileNumber: string,
 *   whatsappNumber: string,
 *   industry: string,
 *   interestedIn: string,
 *   monthlyMessageVolume: string,
 *   preferredPlan: string,
 *   additionalRequirements: string,
 *   leadSource: "Website"
 * }
 *
 * Future workflow:
 * Website Enquiry Form -> Backend API -> Unique Lead ID Generation ->
 * Database -> Admin Notification -> Admin Lead & Enquiry Management ->
 * Sales Assignment -> Follow-up -> Vendor Conversion
 *
 * Example future implementation:
 *   const response = await fetch('/api/enquiries', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(payload),
 *   })
 *   if (!response.ok) throw new Error('Unable to submit enquiry')
 *   return await response.json()
 * ============================================================================
 */
async function submitEnquiryPlaceholder(payload) {
  await new Promise((resolve) => setTimeout(resolve, 650))
  return {
    mode: 'frontend-placeholder',
    payload,
  }
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function countDigits(value) {
  return value.replace(/\D/g, '').length
}

function isValidPhone(value) {
  const trimmed = value.trim()
  if (!/^[+\d\s\-()]+$/.test(trimmed)) return false
  const digits = countDigits(trimmed)
  return digits >= 10 && digits <= 15
}

function validateEnquiryForm(data) {
  const errors = {}

  if (!data.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter at least 2 characters.'
  }

  if (!data.businessName.trim()) {
    errors.businessName = 'Business or company name is required.'
  }

  if (!data.email.trim()) {
    errors.email = 'Email address is required.'
  } else if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).'
  }

  if (!data.mobileNumber.trim()) {
    errors.mobileNumber = 'Mobile number is required.'
  } else if (!isValidPhone(data.mobileNumber)) {
    errors.mobileNumber = 'Please enter a valid 10 to 15 digit mobile number.'
  }

  if (data.whatsappNumber.trim() && !isValidPhone(data.whatsappNumber)) {
    errors.whatsappNumber = 'Please enter a valid 10 to 15 digit WhatsApp number.'
  }

  return errors
}

function buildEnquiryPayload(data) {
  return {
    fullName: data.fullName.trim(),
    businessName: data.businessName.trim(),
    email: data.email.trim(),
    mobileNumber: data.mobileNumber.trim(),
    whatsappNumber: data.whatsappNumber.trim(),
    industry: data.industry,
    interestedIn: data.interestedIn,
    monthlyMessageVolume: data.monthlyMessageVolume,
    preferredPlan: data.preferredPlan,
    additionalRequirements: data.additionalRequirements.trim(),
    leadSource: 'Website',
  }
}

export default function EnquiryModal({ isOpen, onClose, initialPlan = '' }) {
  const [formData, setFormData] = useState(() => createInitialFormState(initialPlan))
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedPayload, setSubmittedPayload] = useState(null)
  const [submitError, setSubmitError] = useState('')
  const firstInputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setFormData(createInitialFormState(initialPlan))
      setErrors({})
      setIsSubmitting(false)
      setSubmittedPayload(null)
      setSubmitError('')

      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'

      const focusTimer = setTimeout(() => {
        firstInputRef.current?.focus()
      }, 50)

      return () => {
        clearTimeout(focusTimer)
        document.body.style.overflow = previousOverflow
      }
    }
  }, [isOpen, initialPlan])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, isSubmitting, onClose])

  if (!isOpen) return null

  const handleFieldChange = (field) => (event) => {
    const { value } = event.target
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
    if (submitError) setSubmitError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const validationErrors = validateEnquiryForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setIsSubmitting(true)
    setSubmitError('')

    try {
      const payload = buildEnquiryPayload(formData)
      const result = await submitEnquiryPlaceholder(payload)
      setSubmittedPayload(result.payload)
    } catch {
      setSubmitError('Something went wrong while preparing your enquiry. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResetForm = () => {
    setFormData(createInitialFormState(initialPlan))
    setErrors({})
    setSubmittedPayload(null)
    setSubmitError('')
  }

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget && !isSubmitting) {
      onClose()
    }
  }

  const inputBaseClass =
    'w-full bg-dark-900/80 border rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none transition-colors'
  const getInputClass = (field) =>
    `${inputBaseClass} ${
      errors[field]
        ? 'border-red-500/70 focus:border-red-400'
        : 'border-white/10 focus:border-green-500'
    }`

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-fade-in"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-dark-800 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 bg-dark-700/70 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-medium px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              InstaChat Business Enquiry
            </div>
            <h2 id="enquiry-modal-title" className="text-xl sm:text-2xl font-bold text-white">
              {submittedPayload ? 'Enquiry Prepared (Frontend Preview)' : 'Enquire About InstaChat'}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              {submittedPayload
                ? 'Your details passed frontend validation and are ready for future backend API integration.'
                : 'Tell us about your business requirements and our team will help you get started.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-40"
            aria-label="Close enquiry modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 sm:px-7 py-5 sm:py-6">
          {submittedPayload ? (
            <div className="space-y-5">
              <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base sm:text-lg">
                    Enquiry Form Validated Successfully
                  </h3>
                  <p className="text-gray-300 text-sm mt-1 leading-relaxed">
                    This website currently runs in frontend-only mode. Backend API submission, database
                    storage, and official Lead ID confirmation will become available after backend integration.
                  </p>
                </div>
              </div>

              <div className="bg-dark-900/60 border border-white/10 rounded-xl p-4 flex items-start gap-3">
                <Info className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-gray-400 leading-relaxed">
                  No enquiry has been saved to a database or registered in an Admin Panel yet, and no
                  placeholder Lead ID has been generated.
                </p>
              </div>

              {/* Submitted summary */}
              <div className="bg-dark-700/50 border border-white/10 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Prepared Enquiry Summary
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500 text-xs block">Full Name</span>
                    <span className="text-white font-medium">{submittedPayload.fullName}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-xs block">Business / Company</span>
                    <span className="text-white font-medium">{submittedPayload.businessName}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-xs block">Email Address</span>
                    <span className="text-white font-medium break-all">{submittedPayload.email}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 text-xs block">Mobile Number</span>
                    <span className="text-white font-medium">{submittedPayload.mobileNumber}</span>
                  </div>
                  {submittedPayload.whatsappNumber && (
                    <div>
                      <span className="text-gray-500 text-xs block">WhatsApp Number</span>
                      <span className="text-white font-medium">{submittedPayload.whatsappNumber}</span>
                    </div>
                  )}
                  {submittedPayload.industry && (
                    <div>
                      <span className="text-gray-500 text-xs block">Industry</span>
                      <span className="text-white font-medium">{submittedPayload.industry}</span>
                    </div>
                  )}
                  {submittedPayload.interestedIn && (
                    <div>
                      <span className="text-gray-500 text-xs block">Interested In</span>
                      <span className="text-white font-medium">{submittedPayload.interestedIn}</span>
                    </div>
                  )}
                  {submittedPayload.monthlyMessageVolume && (
                    <div>
                      <span className="text-gray-500 text-xs block">Expected Monthly Volume</span>
                      <span className="text-white font-medium">{submittedPayload.monthlyMessageVolume}</span>
                    </div>
                  )}
                  {submittedPayload.preferredPlan && (
                    <div>
                      <span className="text-gray-500 text-xs block">Preferred Plan</span>
                      <span className="text-green-400 font-semibold">{submittedPayload.preferredPlan}</span>
                    </div>
                  )}
                  <div>
                    <span className="text-gray-500 text-xs block">Lead Source</span>
                    <span className="text-white font-medium">{submittedPayload.leadSource}</span>
                  </div>
                </div>
                {submittedPayload.additionalRequirements && (
                  <div className="pt-2 border-t border-white/5">
                    <span className="text-gray-500 text-xs block mb-1">Additional Requirements</span>
                    <p className="text-gray-300 text-sm whitespace-pre-line">
                      {submittedPayload.additionalRequirements}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="btn-secondary text-sm py-2.5 px-5 flex-1 text-center"
                >
                  Submit Another Enquiry
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-primary text-sm py-2.5 px-6 flex-1 text-center"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {submitError && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3.5 flex items-center gap-2.5 text-sm text-red-300">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Personal Information */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-green-400 mb-3.5">
                  Personal Information
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label htmlFor="enquiry-fullName" className="block text-xs font-medium text-gray-300 mb-1.5">
                      Full Name <span className="text-green-400">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        ref={firstInputRef}
                        id="enquiry-fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleFieldChange('fullName')}
                        placeholder="e.g. Aarav Sharma"
                        className={`${getInputClass('fullName')} pl-10`}
                        disabled={isSubmitting}
                      />
                    </div>
                    {errors.fullName && (
                      <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Business / Company Name */}
                  <div>
                    <label htmlFor="enquiry-businessName" className="block text-xs font-medium text-gray-300 mb-1.5">
                      Business / Company Name <span className="text-green-400">*</span>
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="enquiry-businessName"
                        type="text"
                        value={formData.businessName}
                        onChange={handleFieldChange('businessName')}
                        placeholder="e.g. Acme Commerce Pvt Ltd"
                        className={`${getInputClass('businessName')} pl-10`}
                        disabled={isSubmitting}
                      />
                    </div>
                    {errors.businessName && (
                      <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        {errors.businessName}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label htmlFor="enquiry-email" className="block text-xs font-medium text-gray-300 mb-1.5">
                      Email Address <span className="text-green-400">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="enquiry-email"
                        type="email"
                        value={formData.email}
                        onChange={handleFieldChange('email')}
                        placeholder="you@company.com"
                        className={`${getInputClass('email')} pl-10`}
                        disabled={isSubmitting}
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Mobile Number */}
                  <div>
                    <label htmlFor="enquiry-mobileNumber" className="block text-xs font-medium text-gray-300 mb-1.5">
                      Mobile Number <span className="text-green-400">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="enquiry-mobileNumber"
                        type="tel"
                        value={formData.mobileNumber}
                        onChange={handleFieldChange('mobileNumber')}
                        placeholder="+91 98765 43210"
                        className={`${getInputClass('mobileNumber')} pl-10`}
                        disabled={isSubmitting}
                      />
                    </div>
                    {errors.mobileNumber && (
                      <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        {errors.mobileNumber}
                      </p>
                    )}
                  </div>

                  {/* WhatsApp Number */}
                  <div className="sm:col-span-2">
                    <label htmlFor="enquiry-whatsappNumber" className="block text-xs font-medium text-gray-300 mb-1.5">
                      WhatsApp Number <span className="text-gray-500 font-normal">(optional)</span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="enquiry-whatsappNumber"
                        type="tel"
                        value={formData.whatsappNumber}
                        onChange={handleFieldChange('whatsappNumber')}
                        placeholder="If different from your mobile number"
                        className={`${getInputClass('whatsappNumber')} pl-10`}
                        disabled={isSubmitting}
                      />
                    </div>
                    {errors.whatsappNumber && (
                      <p className="text-xs text-red-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        {errors.whatsappNumber}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Business Requirements */}
              <div className="pt-2 border-t border-white/10">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-green-400 mb-3.5">
                  Business Requirements
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Industry / Business Type */}
                  <div>
                    <label htmlFor="enquiry-industry" className="block text-xs font-medium text-gray-300 mb-1.5">
                      Industry / Business Type
                    </label>
                    <div className="relative">
                      <Briefcase className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="enquiry-industry"
                        value={formData.industry}
                        onChange={handleFieldChange('industry')}
                        className={`${getInputClass('industry')} pl-10 pr-9 appearance-none cursor-pointer`}
                        disabled={isSubmitting}
                      >
                        <option value="" className="bg-dark-800 text-gray-400">
                          Select industry
                        </option>
                        {INDUSTRY_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-dark-800 text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Interested In */}
                  <div>
                    <label htmlFor="enquiry-interestedIn" className="block text-xs font-medium text-gray-300 mb-1.5">
                      Interested In
                    </label>
                    <div className="relative">
                      <Layers className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="enquiry-interestedIn"
                        value={formData.interestedIn}
                        onChange={handleFieldChange('interestedIn')}
                        className={`${getInputClass('interestedIn')} pl-10 pr-9 appearance-none cursor-pointer`}
                        disabled={isSubmitting}
                      >
                        <option value="" className="bg-dark-800 text-gray-400">
                          Select solution
                        </option>
                        {INTERESTED_IN_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-dark-800 text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Expected Monthly Message Volume */}
                  <div>
                    <label htmlFor="enquiry-volume" className="block text-xs font-medium text-gray-300 mb-1.5">
                      Expected Monthly Message Volume
                    </label>
                    <div className="relative">
                      <BarChart3 className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="enquiry-volume"
                        value={formData.monthlyMessageVolume}
                        onChange={handleFieldChange('monthlyMessageVolume')}
                        className={`${getInputClass('monthlyMessageVolume')} pl-10 pr-9 appearance-none cursor-pointer`}
                        disabled={isSubmitting}
                      >
                        <option value="" className="bg-dark-800 text-gray-400">
                          Select expected volume
                        </option>
                        {VOLUME_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-dark-800 text-white">
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Preferred Plan */}
                  <div>
                    <label htmlFor="enquiry-preferredPlan" className="block text-xs font-medium text-gray-300 mb-1.5">
                      Preferred Plan <span className="text-gray-500 font-normal">(optional)</span>
                    </label>
                    <div className="relative">
                      <select
                        id="enquiry-preferredPlan"
                        value={formData.preferredPlan}
                        onChange={handleFieldChange('preferredPlan')}
                        className={`${getInputClass('preferredPlan')} pr-9 appearance-none cursor-pointer`}
                        disabled={isSubmitting}
                      >
                        <option value="" className="bg-dark-800 text-gray-400">
                          Not decided yet
                        </option>
                        {PLAN_OPTIONS.map((plan) => (
                          <option key={plan} value={plan} className="bg-dark-800 text-white">
                            {plan}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Additional Requirements */}
                  <div className="sm:col-span-2">
                    <label htmlFor="enquiry-requirements" className="block text-xs font-medium text-gray-300 mb-1.5">
                      Additional Requirements
                    </label>
                    <textarea
                      id="enquiry-requirements"
                      rows={3}
                      value={formData.additionalRequirements}
                      onChange={handleFieldChange('additionalRequirements')}
                      placeholder="Share your use case, team size, CRM integrations, or timeline..."
                      className={`${getInputClass('additionalRequirements')} resize-y`}
                      disabled={isSubmitting}
                    />
                  </div>
                </div>
              </div>

              {/* Submit Row */}
              <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-white/10">
                <p className="text-xs text-gray-500 text-center sm:text-left">
                  <span className="text-green-400">*</span> Required fields
                </p>
                <div className="flex flex-col-reverse sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    disabled={isSubmitting}
                    className="btn-secondary text-sm py-2.5 px-5 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary text-sm py-2.5 px-6 inline-flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting Enquiry...
                      </>
                    ) : (
                      <>
                        Submit Enquiry
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
