import { useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Landmark,
  Loader2,
  Pencil,
  Upload,
  User,
} from 'lucide-react'
import { signupVendorAccount } from '../services/vendorSignupService'

const STEPS = [
  { label: 'Company', full: 'Company Information', icon: Building2 },
  { label: 'Contact', full: 'Contact Information', icon: User },
  { label: 'Business', full: 'Business Information', icon: FileText },
  { label: 'Documents', full: 'Document Links', icon: Upload },
  { label: 'Bank & UPI', full: 'Bank Details & Payment Information', icon: Landmark },
  { label: 'Review', full: 'Review & Submit', icon: CheckCircle2 },
]

const DOCUMENTS = [
  { key: 'gstCertificate', name: 'GST Certificate' },
  { key: 'panCard', name: 'PAN Card' },
  { key: 'businessRegistration', name: 'Business Registration' },
  { key: 'addressProof', name: 'Address Proof' },
]

const INDUSTRIES = [
  'Retail & E-commerce',
  'Healthcare',
  'Real Estate',
  'Education',
  'Finance & Insurance',
  'Travel & Hospitality',
  'Technology',
  'Automotive',
  'Food & Beverage',
  'Other',
]

const BUSINESS_TYPES = [
  'Private Limited',
  'LLP',
  'Partnership',
  'Sole Proprietorship',
  'Public Limited',
]

const PLAN_OPTIONS = [
  'Free Plan',
  'Starter Plan',
  'Professional Plan',
  'Enterprise Plan',
  '1 Year Plan',
]

const EMPTY_FORM = {
  // Step 1: Company
  businessName: '',
  industry: '',
  website: '',
  address: '',
  businessEmail: '',
  businessPhone: '',
  city: '',
  state: '',
  country: '',
  // Step 2: Contact
  firstName: '',
  lastName: '',
  mobileNumber: '',
  username: '',
  email: '',
  contactPersonName: '',
  contactEmail: '',
  whatsappNumber: '',
  // Step 3: Business
  businessType: '',
  gstNumber: '',
  registrationNumber: '',
  plan: '',
  password: '',
  confirmPassword: '',
  // Step 4: Documents
  gstCertificate: '',
  panCard: '',
  businessRegistration: '',
  addressProof: '',
  // Step 5: Bank & UPI
  accountHolderName: '',
  bankName: '',
  accountNumber: '',
  confirmAccountNumber: '',
  ifscCode: '',
  branchName: '',
  branchAddress: '',
  bankCity: '',
  bankState: '',
  pinCode: '',
  upiId: '',
  upiQrCodeUrl: '',
}

const STEP_FIELDS = {
  1: [
    ['businessName', 'Vendor / Company Name', true],
    ['industry', 'Industry'],
    ['website', 'Website'],
    ['address', 'Business Address'],
    ['businessEmail', 'Business Email'],
    ['businessPhone', 'Business Mobile Number'],
    ['city', 'City'],
    ['state', 'State'],
    ['country', 'Country'],
  ],
  2: [
    ['firstName', 'First Name', true],
    ['lastName', 'Last Name', true],
    ['mobileNumber', 'Mobile Number', true],
    ['username', 'Username', true],
    ['email', 'Email', true],
    ['contactPersonName', 'Contact Person Name'],
    ['contactEmail', 'Contact Email'],
    ['whatsappNumber', 'WhatsApp Number'],
  ],
  3: [
    ['businessType', 'Business Type'],
    ['gstNumber', 'GST Number'],
    ['registrationNumber', 'Registration Number'],
    ['plan', 'Plan'],
    ['password', 'Create Password', true, 'password'],
    ['confirmPassword', 'Confirm Password', true, 'password'],
  ],
  5: [
    ['accountHolderName', 'Account Holder Name'],
    ['bankName', 'Bank Name'],
    ['accountNumber', 'Account Number'],
    ['confirmAccountNumber', 'Confirm Account Number'],
    ['ifscCode', 'IFSC Code'],
    ['branchName', 'Branch Name'],
    ['branchAddress', 'Branch Address'],
    ['bankCity', 'City'],
    ['bankState', 'State'],
    ['pinCode', 'PIN Code'],
    ['upiId', 'UPI ID'],
  ],
}

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim())

const validPhone = (value) => {
  const count = String(value).replace(/\D/g, '').length
  return /^\+?[\d\s()-]{7,20}$/.test(value.trim()) && count >= 7 && count <= 15
}

const validWebUrl = (value) => {
  try {
    const parsed = new URL(String(value).trim())
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

function resolveVendorLoginUrl(vendorPanelUrl) {
  const base = (vendorPanelUrl || '').trim().replace(/\/+$/, '')
  if (base) return `${base}/signin`
  if (typeof window !== 'undefined' && window.location.hostname === 'localhost') {
    return window.location.port === '5173'
      ? 'http://localhost:5174/signin'
      : 'http://localhost:5173/signin'
  }
  return '/signin'
}

function Field({ label, name, value, onChange, error, required = false, type = 'text' }) {
  return (
    <label className="block text-xs font-medium text-forest">
      <span className="inline-flex items-center gap-0.5">
        {label}
        {required && <span className="text-red-500">*</span>}
      </span>
      <input
        name={name}
        type={type}
        value={value || ''}
        onChange={onChange}
        className={`mt-1.5 min-h-0 h-10 w-full rounded-lg border bg-white px-3 text-sm text-forest transition focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
            : 'border-line focus:border-green-500 focus:ring-green-500/20'
        }`}
      />
      {error && <span className="mt-1 block text-[11px] font-medium text-red-600">{error}</span>}
    </label>
  )
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <label className="block text-xs font-medium text-forest">
      <span>{label}</span>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="mt-1.5 min-h-0 h-10 w-full rounded-lg border border-line bg-white px-3 text-sm text-forest transition focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20"
      >
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  )
}

function PasswordField({ name, label, value, onChange, show, onToggle, error }) {
  return (
    <label className="block text-xs font-medium text-forest">
      <span className="inline-flex items-center gap-0.5">
        {label}
        <span className="text-red-500">*</span>
      </span>
      <span
        className={`mt-1.5 flex h-10 w-full items-center overflow-hidden rounded-lg border bg-white transition focus-within:ring-2 ${
          error
            ? 'border-red-400 focus-within:border-red-500 focus-within:ring-red-100'
            : 'border-line focus-within:border-green-500 focus-within:ring-green-500/20'
        }`}
      >
        <input
          name={name}
          type={show ? 'text' : 'password'}
          value={value || ''}
          onChange={onChange}
          className="min-h-0 h-full w-full bg-transparent px-3 text-sm text-forest outline-none"
        />
        <button
          type="button"
          onClick={onToggle}
          aria-label={show ? 'Hide password' : 'Show password'}
          className="min-h-0 grid h-full w-10 place-items-center text-muted hover:text-leaf"
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </span>
      {error && <span className="mt-1 block text-[11px] font-medium text-red-600">{error}</span>}
    </label>
  )
}

export default function VendorSignupForm({ vendorPanelUrl }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [createdVendor, setCreatedVendor] = useState(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const topRef = useRef(null)

  const vendorLoginUrl = resolveVendorLoginUrl(vendorPanelUrl)

  const companyEntries = useMemo(
    () => [
      ['Company Name', form.businessName],
      ['Industry', form.industry],
      ['Website', form.website],
      ['Business Address', form.address],
      ['Business Email', form.businessEmail],
      ['Business Phone', form.businessPhone],
      ['City', form.city],
      ['State', form.state],
      ['Country', form.country],
    ],
    [form]
  )

  const contactEntries = useMemo(
    () => [
      ['First Name', form.firstName],
      ['Last Name', form.lastName],
      ['Mobile Number', form.mobileNumber],
      ['Username', form.username],
      ['Email', form.email],
      ['Contact Person', form.contactPersonName],
      ['Contact Email', form.contactEmail],
      ['WhatsApp Number', form.whatsappNumber],
    ],
    [form]
  )

  const businessEntries = useMemo(
    () => [
      ['Business Type', form.businessType],
      ['GST Number', form.gstNumber],
      ['Registration Number', form.registrationNumber],
      ['Plan', form.plan],
    ],
    [form]
  )

  const bankEntries = useMemo(
    () => [
      ['Account Holder Name', form.accountHolderName],
      ['Bank Name', form.bankName],
      ['Account Number', form.accountNumber],
      ['IFSC Code', form.ifscCode],
      ['Branch Name', form.branchName],
      ['Branch Address', form.branchAddress],
      ['City', form.bankCity],
      ['State', form.bankState],
      ['PIN Code', form.pinCode],
      ['UPI ID', form.upiId],
    ],
    [form]
  )

  function scrollTop() {
    topRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  function update(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
    if (submitError) setSubmitError('')
  }

  function validate(target) {
    const next = {}
    if (target === 1) {
      if (!form.businessName.trim()) next.businessName = 'Vendor / Company Name is required.'
      else if (form.businessName.trim().length < 2 || form.businessName.trim().length > 120) {
        next.businessName = 'Use 2 to 120 characters.'
      }
      if (form.address.trim().length > 300) next.address = 'Use at most 300 characters.'
      if (form.country.trim() && form.country.trim().length < 2) next.country = 'Enter a valid country.'
      if (form.website && !validWebUrl(form.website)) next.website = 'Enter a URL starting with https:// or http://.'
      if (form.businessEmail && !isEmail(form.businessEmail)) next.businessEmail = 'Enter a valid email address.'
      if (form.businessPhone && !validPhone(form.businessPhone)) next.businessPhone = 'Enter a valid mobile number.'
    }
    if (target === 2) {
      if (!form.firstName.trim()) next.firstName = 'First Name is required.'
      if (!form.lastName.trim()) next.lastName = 'Last Name is required.'
      if (!form.mobileNumber.trim()) next.mobileNumber = 'Mobile Number is required.'
      else if (!validPhone(form.mobileNumber)) next.mobileNumber = 'Enter a valid mobile number.'
      if (!form.username.trim()) next.username = 'Username is required.'
      else if (form.username.trim().length < 3 || form.username.trim().length > 50) {
        next.username = 'Username must be between 3 and 50 characters.'
      } else if (!/^[a-z0-9._-]+$/i.test(form.username.trim())) {
        next.username = 'Use letters, numbers, dots, underscores or hyphens.'
      }
      if (!form.email.trim()) next.email = 'Email is required.'
      else if (!isEmail(form.email)) next.email = 'Enter a valid email address.'
      if (form.contactEmail && !isEmail(form.contactEmail)) next.contactEmail = 'Enter a valid email address.'
      if (form.whatsappNumber && !validPhone(form.whatsappNumber)) next.whatsappNumber = 'Enter a valid mobile number.'
    }
    if (target === 3) {
      if (!form.password) next.password = 'Password is required.'
      else if (form.password.length < 8) next.password = 'Password must be at least 8 characters.'
      else if (form.password.length > 128) next.password = 'Use at most 128 characters.'
      if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.'
    }
    if (target === 4) {
      DOCUMENTS.forEach((doc) => {
        if (!validWebUrl(form[doc.key])) next[doc.key] = 'Enter a valid HTTP or HTTPS document URL.'
      })
    }
    if (target === 5) {
      if (form.upiQrCodeUrl && !validWebUrl(form.upiQrCodeUrl)) next.upiQrCodeUrl = 'Enter a valid QR image URL.'
      if (form.accountNumber && !/^\d{6,18}$/.test(form.accountNumber.trim())) next.accountNumber = 'Enter 6 to 18 digits.'
      if (form.ifscCode && !/^[A-Z]{4}0[A-Z0-9]{6}$/i.test(form.ifscCode.trim())) next.ifscCode = 'Enter a valid IFSC code.'
      if ((form.accountNumber || form.confirmAccountNumber) && form.accountNumber !== form.confirmAccountNumber) {
        next.confirmAccountNumber = 'Account numbers do not match.'
      }
      if (form.pinCode && !/^\d{6}$/.test(form.pinCode.trim())) next.pinCode = 'Enter a valid 6-digit PIN code.'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function next() {
    if (validate(step)) {
      setStep((c) => Math.min(6, c + 1))
      scrollTop()
    }
  }

  async function submit() {
    if (loading) return
    for (let target = 1; target <= 5; target++) {
      if (!validate(target)) {
        setStep(target)
        scrollTop()
        return
      }
    }
    setLoading(true)
    setSubmitError('')
    try {
      const payload = {
        companyName: form.businessName.trim(),
        username: form.username.trim().toLowerCase(),
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        industry: form.industry || undefined,
        website: form.website.trim(),
        businessAddress: form.address.trim(),
        businessEmail: form.businessEmail.trim(),
        businessPhone: form.businessPhone.trim(),
        city: form.city.trim(),
        state: form.state.trim(),
        country: form.country.trim() || undefined,
        email: form.email.trim().toLowerCase(),
        mobileNumber: form.mobileNumber.trim(),
        password: form.password,
        confirmPassword: form.confirmPassword,
        contactPersonName: form.contactPersonName.trim(),
        contactEmail: form.contactEmail.trim(),
        whatsappNumber: form.whatsappNumber.trim(),
        businessType: form.businessType || undefined,
        planTier: form.plan || undefined,
        gstNumber: form.gstNumber.trim(),
        registrationNumber: form.registrationNumber.trim(),
        documents: DOCUMENTS.map(({ key, name }) => {
          const fileUrl = form[key].trim()
          return {
            type: name,
            fileUrl,
            fileName: new URL(fileUrl).pathname.split('/').pop().slice(0, 255) || name,
          }
        }),
        bankDetails: {
          accountHolderName: form.accountHolderName.trim(),
          bankName: form.bankName.trim(),
          accountNumber: form.accountNumber.trim(),
          confirmAccountNumber: form.confirmAccountNumber.trim(),
          ifscCode: form.ifscCode.trim().toUpperCase(),
          branchName: form.branchName.trim(),
          branchAddress: form.branchAddress.trim(),
          city: form.bankCity.trim(),
          state: form.bankState.trim(),
          pinCode: form.pinCode.trim(),
          upiId: form.upiId.trim(),
          upiQrCodeUrl: form.upiQrCodeUrl.trim(),
        },
      }
      const result = await signupVendorAccount(payload)
      setCreatedVendor(result.vendor || { email: form.email.trim().toLowerCase(), companyName: form.businessName.trim() })
      scrollTop()
    } catch (error) {
      setSubmitError(error?.message || 'Unable to submit your registration. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (createdVendor) {
    return (
      <div ref={topRef} className="space-y-4 py-3 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-500/15 text-leaf">
          <CheckCircle2 size={30} />
        </div>
        <h2 className="text-xl font-bold text-forest">Registration Submitted!</h2>
        <p className="mx-auto max-w-sm text-sm text-muted">
          Your vendor application is awaiting Admin approval. You can sign in to the Vendor Panel now.
        </p>
        <div className="rounded-xl border border-line bg-cream/70 p-4 text-left text-xs">
          <p className="font-semibold text-forest">
            {createdVendor.companyName || form.businessName} · {form.firstName} {form.lastName}
          </p>
          <p className="mt-0.5 text-muted">{createdVendor.email || form.email}</p>
          <span className="mt-2.5 inline-flex items-center rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
            Status: Pending Approval
          </span>
        </div>
        <a
          href={vendorLoginUrl}
          className="btn-primary inline-flex w-full items-center justify-center gap-2 min-h-12 text-base"
        >
          Go to Vendor Panel
          <ArrowRight size={18} />
        </a>
      </div>
    )
  }

  const activeStep = STEPS[step - 1]
  const ActiveIcon = activeStep.icon

  return (
    <div ref={topRef}>
      <div className="text-center mb-4">
        <h2 className="text-xl font-bold text-forest">Vendor Registration</h2>
        <p className="text-xs text-muted mt-0.5">Complete your application for Admin review.</p>
      </div>

      {/* Progress Stepper */}
      <div className="relative mb-5">
        <div className="absolute left-4 right-4 top-3.5 h-0.5 bg-line" />
        <div
          className="absolute left-4 top-3.5 h-0.5 bg-green-600 transition-all duration-300"
          style={{ width: `calc(${((step - 1) / (STEPS.length - 1)) * 100}% - 2rem)` }}
        />
        <div className="relative grid grid-cols-6 gap-1">
          {STEPS.map((item, index) => {
            const num = index + 1
            const isCompleted = num < step
            const isActive = num === step
            return (
              <div key={item.label} className="flex flex-col items-center text-center">
                <span
                  className={`grid h-7 w-7 place-items-center rounded-full border text-xs font-semibold transition ${
                    isCompleted
                      ? 'border-green-600 bg-green-600 text-white'
                      : isActive
                        ? 'border-green-600 bg-white text-leaf ring-4 ring-green-500/15'
                        : 'border-line bg-white text-muted'
                  }`}
                >
                  {isCompleted ? <Check size={14} /> : num}
                </span>
                <span className={`mt-1 hidden sm:block text-[10px] font-medium ${isActive ? 'text-forest' : 'text-muted'}`}>
                  {item.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Active Step Header */}
      <div className="mb-4 flex items-center justify-between border-b border-line pb-2.5">
        <div className="flex items-center gap-2">
          <ActiveIcon size={16} className="text-leaf" />
          <h3 className="text-sm font-semibold text-forest">{activeStep.full}</h3>
        </div>
        <span className="text-[11px] font-medium text-muted">
          Step {step} of {STEPS.length}
        </span>
      </div>

      {step === 5 && (
        <p className="mb-3 rounded-lg bg-cream px-3 py-2 text-xs text-muted">
          Bank &amp; UPI details are optional — skip or complete later.
        </p>
      )}

      {/* Step Body */}
      {(step <= 3 || step === 5) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {STEP_FIELDS[step].map(([name, label, required, type]) => {
            if (name === 'industry' || name === 'businessType' || name === 'plan') {
              return (
                <SelectField
                  key={name}
                  name={name}
                  label={label}
                  value={form[name]}
                  onChange={update}
                  options={
                    name === 'industry'
                      ? INDUSTRIES
                      : name === 'businessType'
                        ? BUSINESS_TYPES
                        : PLAN_OPTIONS
                  }
                />
              )
            }
            if (name === 'password') {
              return (
                <PasswordField
                  key={name}
                  name={name}
                  label={label}
                  value={form[name]}
                  onChange={update}
                  show={showPassword}
                  onToggle={() => setShowPassword((v) => !v)}
                  error={errors[name]}
                />
              )
            }
            if (name === 'confirmPassword') {
              return (
                <PasswordField
                  key={name}
                  name={name}
                  label={label}
                  value={form[name]}
                  onChange={update}
                  show={showConfirmPassword}
                  onToggle={() => setShowConfirmPassword((v) => !v)}
                  error={errors[name]}
                />
              )
            }
            return (
              <Field
                key={name}
                name={name}
                label={label}
                required={required}
                type={type || (name.toLowerCase().includes('email') ? 'email' : 'text')}
                value={form[name]}
                onChange={update}
                error={errors[name]}
              />
            )
          })}
        </div>
      )}

      {step === 5 && (
        <div className="mt-3 rounded-lg border border-line p-3">
          <Field
            label="UPI QR Code image URL (optional)"
            type="url"
            name="upiQrCodeUrl"
            value={form.upiQrCodeUrl}
            onChange={update}
            error={errors.upiQrCodeUrl}
          />
        </div>
      )}

      {step === 4 && (
        <div className="space-y-3">
          <p className="text-xs text-muted">
            Direct uploads are unavailable before sign-in. Use secure document links accessible to the review team.
          </p>
          {DOCUMENTS.map(({ key, name }) => (
            <div key={key} className="rounded-lg border border-line p-3">
              <Field
                label={`${name} URL`}
                type="url"
                name={key}
                required
                value={form[key]}
                onChange={update}
                error={errors[key]}
              />
            </div>
          ))}
        </div>
      )}

      {step === 6 && (
        <div className="space-y-3">
          {[
            ['Company Information', 1, companyEntries],
            ['Contact Information', 2, contactEntries],
            ['Business Information', 3, businessEntries],
            ['Bank & UPI Details', 5, bankEntries],
          ].map(([section, editStep, entries]) => (
            <div key={section} className="overflow-hidden rounded-xl border border-line bg-white">
              <div className="flex items-center justify-between border-b border-line bg-cream/70 px-3.5 py-2">
                <h4 className="text-xs font-semibold text-forest">{section}</h4>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => setStep(editStep)}
                  className="min-h-0 inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold text-leaf hover:bg-green-500/10"
                >
                  <Pencil size={12} /> Edit
                </button>
              </div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-3.5 text-xs">
                {entries.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[11px] text-muted">{label}</dt>
                    <dd className="mt-0.5 break-words font-medium text-forest">{value || '—'}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}

          <div className="overflow-hidden rounded-xl border border-line bg-white">
            <div className="flex items-center justify-between border-b border-line bg-cream/70 px-3.5 py-2">
              <h4 className="text-xs font-semibold text-forest">Document Links</h4>
              <button
                type="button"
                disabled={loading}
                onClick={() => setStep(4)}
                className="min-h-0 inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold text-leaf hover:bg-green-500/10"
              >
                <Pencil size={12} /> Edit
              </button>
            </div>
            <div className="divide-y divide-line px-3.5 py-1.5 text-xs">
              {DOCUMENTS.map((doc) => (
                <div key={doc.key} className="flex items-center justify-between gap-2 py-1.5">
                  <span className="text-muted">{doc.name}</span>
                  <span className={`break-all font-medium ${form[doc.key] ? 'text-leaf' : 'text-muted'}`}>
                    {form[doc.key] || 'Not provided'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {submitError && (
            <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              {submitError}
            </p>
          )}
        </div>
      )}

      {/* Footer Actions */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
        {step === 1 ? (
          <a href={vendorLoginUrl} className="text-xs font-medium text-leaf hover:underline">
            Already registered? Sign in
          </a>
        ) : (
          <button
            type="button"
            disabled={loading}
            onClick={() => {
              setStep((c) => c - 1)
              scrollTop()
            }}
            className="btn-secondary min-h-10 px-4 py-2 text-xs"
          >
            Previous
          </button>
        )}
        {step < 6 ? (
          <button type="button" onClick={next} className="btn-primary min-h-10 px-5 py-2 text-xs">
            Next Step
          </button>
        ) : (
          <button
            type="button"
            disabled={loading}
            onClick={submit}
            className="btn-primary min-h-10 px-5 py-2 text-xs inline-flex items-center gap-1.5"
          >
            {loading && <Loader2 size={14} className="animate-spin" />}
            {loading ? 'Submitting...' : 'Submit Registration'}
          </button>
        )}
      </div>
    </div>
  )
}
