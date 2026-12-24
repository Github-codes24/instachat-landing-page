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
  ChevronDown,
} from 'lucide-react'
import { submitWebsiteEnquiry } from '../services/enquiryService'

const INDUSTRY_OPTIONS = [
  'E-Commerce & Retail',
  'Retail & E-commerce',
  'Healthcare & Clinics',
  'Healthcare',
  'Real Estate',
  'Education & EdTech',
  'Education',
  'Finance & Insurance',
  'Travel & Hospitality',
  'SaaS & Technology',
  'Technology',
  'Marketing Agency',
  'Logistics & Supply Chain',
  'Automotive',
  'Food & Beverage',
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
  '5,000 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Å“ 25,000 messages / month',
  '25,000 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Å“ 100,000 messages / month',
  '100,000 ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Å“ 500,000 messages / month',
  '500,000+ messages / month',
]

const PLAN_OPTIONS = ['Starter', 'Growth', 'Enterprise']

const createInitialFormState = () => ({
  businessName: '', industry: '', website: '', address: '', businessEmail: '', businessMobileNumber: '', city: '', state: '', country: '',
  firstName: '', lastName: '', email: '', mobileNumber: '', contactPersonName: '', contactEmail: '', whatsappNumber: '',
})
/**
 * Submits website enquiry data to the configured backend API and returns the
 * persisted lead record along with the backend-generated Lead ID.
 */
async function submitEnquiryToBackend(payload) {
  return submitWebsiteEnquiry(payload)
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
  if (!data.businessName.trim()) errors.businessName = 'Vendor / Company Name is required.'
  if (data.website.trim() && !/^https?:\/\/.+\..+/i.test(data.website.trim())) errors.website = 'Enter a valid website URL beginning with http:// or https://.'
  if (!data.firstName.trim()) errors.firstName = 'First Name is required.'
  if (!data.lastName.trim()) errors.lastName = 'Last Name is required.'
  for (const field of ['email', 'businessEmail', 'contactEmail']) {
    if (data[field].trim() && !EMAIL_REGEX.test(data[field].trim())) errors[field] = 'Please enter a valid email address.'
  }
  if (!data.email.trim()) errors.email = 'Email is required.'
  if (!data.mobileNumber.trim()) errors.mobileNumber = 'Mobile Number is required.'
  else if (!isValidPhone(data.mobileNumber)) errors.mobileNumber = 'Please enter a valid 10 to 15 digit mobile number.'
  for (const field of ['businessMobileNumber', 'whatsappNumber']) {
    if (data[field].trim() && !isValidPhone(data[field])) errors[field] = 'Please enter a valid 10 to 15 digit mobile number.'
  }
  return errors
}

function buildEnquiryPayload(data) {
  return {
    fullName: `${data.firstName.trim()} ${data.lastName.trim()}`.trim(),
    businessName: data.businessName.trim(), industry: data.industry.trim(), website: data.website.trim(), address: data.address.trim(),
    businessEmail: data.businessEmail.trim(), businessMobileNumber: data.businessMobileNumber.trim(), city: data.city.trim(), state: data.state.trim(), country: data.country.trim(),
    firstName: data.firstName.trim(), lastName: data.lastName.trim(), email: data.email.trim(), mobileNumber: data.mobileNumber.trim(),
    contactPersonName: data.contactPersonName.trim(), contactEmail: data.contactEmail.trim(), whatsappNumber: data.whatsappNumber.trim(), leadSource: 'Website',
  }
}
export default function EnquiryModal({ isOpen, onClose, initialPlan = '' }) {
  const [formData, setFormData] = useState(() => createInitialFormState(initialPlan))
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedPayload, setSubmittedPayload] = useState(null)
  const [submittedLeadId, setSubmittedLeadId] = useState('')
  const [submittedMessage, setSubmittedMessage] = useState('')
  const [submitError, setSubmitError] = useState('')
  const firstInputRef = useRef(null)
  const submitLockRef = useRef(false)
  const lastSubmittedSignatureRef = useRef('')

  useEffect(() => {
    if (isOpen) {
      setFormData(createInitialFormState(initialPlan))
      setErrors({})
      setIsSubmitting(false)
      setSubmittedPayload(null)
      setSubmittedLeadId('')
      setSubmittedMessage('')
      setSubmitError('')
      submitLockRef.current = false
      lastSubmittedSignatureRef.current = ''

      const opener = document.activeElement
      const previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'

      const focusTimer = setTimeout(() => {
        firstInputRef.current?.focus()
      }, 50)

      return () => {
        clearTimeout(focusTimer)
        opener?.focus({ preventScroll: true })
        document.body.style.overflow = previousOverflow
      }
    }
  }, [isOpen, initialPlan])

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Tab') {
        const controls = document.querySelectorAll('[role="dialog"] :is(button,input,select):enabled')
        const first = controls[0]
        const last = controls[controls.length - 1]
        if (!first || !document.activeElement.closest('[role="dialog"]') ||
            document.activeElement === (event.shiftKey ? first : last)) {
          event.preventDefault()
          ;(event.shiftKey ? last : first)?.focus()
        }
      }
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
    if (isSubmitting || submitLockRef.current) return

    const validationErrors = validateEnquiryForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      document.getElementById('enquiry-' + Object.keys(validationErrors)[0])?.focus()
      return
    }

    const payload = buildEnquiryPayload(formData)
    const submissionSignature = JSON.stringify({
      email: payload.email.toLowerCase(),
      mobileNumber: payload.mobileNumber,
      businessName: payload.businessName.toLowerCase(),
    })

    if (lastSubmittedSignatureRef.current === submissionSignature) {
      setSubmitError('This enquiry has already been submitted.')
      return
    }

    submitLockRef.current = true
    setIsSubmitting(true)
    setSubmitError('')

    try {
      const result = await submitEnquiryToBackend(payload)
      lastSubmittedSignatureRef.current = submissionSignature
      setSubmittedLeadId(result.leadId || '')
      setSubmittedMessage(result.message || 'Your enquiry has been submitted successfully.')
      setSubmittedPayload(payload)
    } catch (err) {
      setSubmitError(
        err?.message || 'Unable to submit your enquiry right now. Please try again.'
      )
    } finally {
      submitLockRef.current = false
      setIsSubmitting(false)
    }
  }

  const handleResetForm = () => {
    setFormData(createInitialFormState(initialPlan))
    setErrors({})
    setSubmittedPayload(null)
    setSubmittedLeadId('')
    setSubmittedMessage('')
    setSubmitError('')
    lastSubmittedSignatureRef.current = ''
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm "
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-dark-800 border border-white/10 rounded-2xl  overflow-hidden flex flex-col max-h-[94dvh]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 bg-dark-700/70 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-medium px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              InstaChat Business Enquiry
            </div>
            <h2 id="enquiry-modal-title" className="text-xl sm:text-2xl font-bold text-white">
              {submittedPayload ? 'Enquiry Submitted Successfully' : 'Enquire About InstaChat'}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              {submittedPayload
                ? submittedMessage || 'Your enquiry has been registered and our team will contact you shortly.'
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
                    Thank you! Your enquiry has been received.
                  </h3>
                  <p className="text-gray-300 text-sm mt-1 leading-relaxed">
                    {submittedMessage || 'Our team has received your enquiry and will reach out to you soon.'}
                  </p>
                  {submittedLeadId && (
                    <p className="text-xs text-green-400 font-semibold mt-2">
                      Reference Lead ID: {submittedLeadId}
                    </p>
                  )}
                </div>
              </div>

              {/* Submitted summary */}
              <div className="bg-dark-700/50 border border-white/10 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Submitted Enquiry Summary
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
              {submitError && <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{submitError}</div>}
              <section>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-green-400">Company Information</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ['businessName', 'Vendor / Company Name', true], ['industry', 'Industry'], ['website', 'Website'], ['address', 'Business Address'],
                    ['businessEmail', 'Business Email'], ['businessMobileNumber', 'Business Mobile Number'], ['city', 'City'], ['state', 'State'], ['country', 'Country'],
                  ].map(([field, label, required]) => <div key={field}>
                    <label htmlFor={`enquiry-${field}`} className="mb-1.5 block text-xs font-medium text-gray-300">{label}{required && <span className="text-green-400"> *</span>}</label>
                    {field === 'industry' ? <select aria-required={required} aria-invalid={!!errors[field]} aria-describedby={errors[field] ? field + '-error' : undefined} id={`enquiry-${field}`} value={formData[field]} onChange={handleFieldChange(field)} className={getInputClass(field)} disabled={isSubmitting}><option value="">Select Industry</option>{INDUSTRY_OPTIONS.map((industry) => <option key={industry} value={industry}>{industry}</option>)}</select> : <input ref={field === 'businessName' ? firstInputRef : undefined} aria-required={required} aria-invalid={!!errors[field]} aria-describedby={errors[field] ? field + '-error' : undefined} id={`enquiry-${field}`} type={field.toLowerCase().includes('email') ? 'email' : field.endsWith('Number') ? 'tel' : 'text'} value={formData[field]} onChange={handleFieldChange(field)} placeholder={label} className={getInputClass(field)} disabled={isSubmitting} />}
                    {errors[field] && <p id={field + '-error'} className="mt-1 text-xs text-red-400">{errors[field]}</p>}
                  </div>)}
                </div>
              </section>
              <section>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-green-400">Contact Information</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    ['firstName', 'First Name', true], ['lastName', 'Last Name', true], ['mobileNumber', 'Mobile Number', true], ['email', 'Email', true],
                    ['contactPersonName', 'Contact Person Name'], ['contactEmail', 'Contact Email'], ['whatsappNumber', 'WhatsApp Number'],
                  ].map(([field, label, required]) => <div key={field}>
                    <label htmlFor={`enquiry-${field}`} className="mb-1.5 block text-xs font-medium text-gray-300">{label}{required && <span className="text-green-400"> *</span>}</label>
                    <input aria-required={required} aria-invalid={!!errors[field]} aria-describedby={errors[field] ? field + '-error' : undefined} id={`enquiry-${field}`} type={field.toLowerCase().includes('email') ? 'email' : field.endsWith('Number') ? 'tel' : 'text'} value={formData[field]} onChange={handleFieldChange(field)} placeholder={label} className={getInputClass(field)} disabled={isSubmitting} />
                    {errors[field] && <p id={field + '-error'} className="mt-1 text-xs text-red-400">{errors[field]}</p>}
                  </div>)}
                </div>
              </section>
              <div className="flex flex-col-reverse justify-between gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
                <p className="text-center text-xs text-gray-500 sm:text-left"><span className="text-green-400">*</span> Required fields</p>
                <div className="flex flex-col-reverse gap-3 sm:flex-row">
                  <button type="button" onClick={onClose} disabled={isSubmitting} className="btn-secondary px-5 py-2.5 text-sm">Cancel</button>
                  <button type="submit" disabled={isSubmitting} className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm disabled:opacity-70">
                    {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" />Submitting Enquiry...</> : <>Submit Enquiry<Send className="h-4 w-4" /></>}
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
