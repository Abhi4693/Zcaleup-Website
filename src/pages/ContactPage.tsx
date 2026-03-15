import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'

const INDUSTRIES = [
  'Manufacturing',
  'Distribution / Wholesale',
  'Retail',
  'Trader',
  'Construction',
  'Other',
]

const COMPANY_SIZES = [
  'Less than 50 employees',
  '50-100 employees',
  '101-500 employees',
  '501-1,000 employees',
  'More than 1,000 employees',
]

const guidanceCards = [
  {
    title: 'Product demos',
    description:
      'Learn how Zcaleup ERP is built to solve your specific challenges. We provide live sessions that showcase key modules and demonstrate how they optimize your day-to-day operations.',
  },
  {
    title: 'Migration & implementation',
    description:
      'Make ERP rollout simpler with support that customizes every phase of onboarding to meet your organization’s unique needs.',
  },
  {
    title: 'Continuous support',
    description:
      'Get ongoing support from a team that understands your business. Master new features and ensure Zcaleup ERP consistently delivers the results you expect.',
  },
]

interface FormState {
  fullName: string
  companyWebsite: string
  workEmail: string
  phone: string
  industry: string
  companySize: string
  requirements: string
  privacyAgree: boolean
}

interface FormErrors {
  fullName?: string
  workEmail?: string
  phone?: string
  industry?: string
  companySize?: string
  privacyAgree?: string
}

const initialForm: FormState = {
  fullName: '',
  companyWebsite: '',
  workEmail: '',
  phone: '',
  industry: '',
  companySize: '',
  requirements: '',
  privacyAgree: false,
}

function validateEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

function validatePhone(value: string): boolean {
  return value.replace(/\D/g, '').length >= 10
}

export function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)

  function validate(): FormErrors {
    const next: FormErrors = {}
    if (!form.fullName.trim()) next.fullName = 'Full name is required'
    if (!form.workEmail.trim()) next.workEmail = 'Work email is required'
    else if (!validateEmail(form.workEmail)) next.workEmail = 'Enter a valid email address'
    if (!form.phone.trim()) next.phone = 'Phone number is required'
    else if (!validatePhone(form.phone)) next.phone = 'Enter a valid 10-digit phone number'
    if (!form.industry) next.industry = 'Please select industry'
    if (!form.companySize) next.companySize = 'Please select company size'
    if (!form.privacyAgree) next.privacyAgree = 'Please agree to the Privacy Policy'
    return next
  }

  function handleChange<K extends keyof FormState>(field: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="border-b border-gray-200 bg-gray-50/80">
        <div className="container-narrow section-padding text-center">
          <h1 className="heading-xl text-gray-900 mb-4">
            Connect with our experts
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Book a discovery call or connect with our team for expert guidance and experience a new standard of ERP software from Zcaleup.
          </p>
        </div>
      </section>

      {/* Main: Guidance + Form */}
      <section className="section-padding">
        <div className="container-narrow max-w-7xl mx-auto">
          {submitted ? (
            <div className="max-w-xl mx-auto rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank you for contacting us</h2>
              <p className="text-gray-600">
                Our team will get in touch with you shortly.
              </p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left: Personalised guidance */}
              <div className="lg:col-span-5">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Personalised guidance</h2>
                <div className="space-y-6">
                  {guidanceCards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm hover:border-primary-200 hover:shadow-md transition-all"
                    >
                      <h3 className="font-semibold text-gray-900 mb-2">{card.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{card.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Form */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6 sm:p-8 lg:p-10">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Let&apos;s start the conversation</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                        Full name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        className={`block w-full rounded-lg border px-4 py-2.5 text-gray-900 shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                          errors.fullName ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="Your full name"
                        autoComplete="name"
                      />
                      {errors.fullName && <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="companyWebsite" className="block text-sm font-medium text-gray-700 mb-1">
                        Company website
                      </label>
                      <input
                        id="companyWebsite"
                        type="url"
                        value={form.companyWebsite}
                        onChange={(e) => handleChange('companyWebsite', e.target.value)}
                        className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                        placeholder="https://"
                        autoComplete="url"
                      />
                    </div>

                    <div>
                      <label htmlFor="workEmail" className="block text-sm font-medium text-gray-700 mb-1">
                        Work email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="workEmail"
                        type="email"
                        value={form.workEmail}
                        onChange={(e) => handleChange('workEmail', e.target.value)}
                        className={`block w-full rounded-lg border px-4 py-2.5 text-gray-900 shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                          errors.workEmail ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="you@company.com"
                        autoComplete="email"
                      />
                      {errors.workEmail && <p className="mt-1 text-sm text-red-600">{errors.workEmail}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Phone number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className={`block w-full rounded-lg border px-4 py-2.5 text-gray-900 shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                          errors.phone ? 'border-red-500' : 'border-gray-300'
                        }`}
                        placeholder="10-digit mobile number"
                        autoComplete="tel"
                      />
                      {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-1">
                        Industry <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="industry"
                        value={form.industry}
                        onChange={(e) => handleChange('industry', e.target.value)}
                        className={`block w-full rounded-lg border px-4 py-2.5 text-gray-900 shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                          errors.industry ? 'border-red-500' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select industry</option>
                        {INDUSTRIES.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      {errors.industry && <p className="mt-1 text-sm text-red-600">{errors.industry}</p>}
                    </div>

                    <div>
                      <label htmlFor="companySize" className="block text-sm font-medium text-gray-700 mb-1">
                        Company size <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="companySize"
                        value={form.companySize}
                        onChange={(e) => handleChange('companySize', e.target.value)}
                        className={`block w-full rounded-lg border px-4 py-2.5 text-gray-900 shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm ${
                          errors.companySize ? 'border-red-500' : 'border-gray-300'
                        }`}
                      >
                        <option value="">Select</option>
                        {COMPANY_SIZES.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                      {errors.companySize && <p className="mt-1 text-sm text-red-600">{errors.companySize}</p>}
                    </div>

                    <div>
                      <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 mb-1">
                        Describe your requirements
                      </label>
                      <textarea
                        id="requirements"
                        rows={4}
                        value={form.requirements}
                        onChange={(e) => handleChange('requirements', e.target.value)}
                        className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm resize-none"
                        placeholder="Tell us about your business and what you’re looking for..."
                      />
                    </div>

                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form.privacyAgree}
                          onChange={(e) => handleChange('privacyAgree', e.target.checked)}
                          className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <span className="text-sm text-gray-600">
                          By clicking Submit, you agree to our{' '}
                          <a href="#" className="text-primary-600 hover:underline">Privacy Policy</a>
                        </span>
                      </label>
                      {errors.privacyAgree && <p className="mt-1 text-sm text-red-600">{errors.privacyAgree}</p>}
                    </div>

                    <div className="pt-2">
                      <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto min-w-[200px]">
                        Submit
                      </Button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Contact info strip */}
      <section className="border-t border-gray-200 bg-gray-50 py-10">
        <div className="container-narrow max-w-7xl mx-auto">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 text-center">
            Contact us on
          </h3>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-center">
            <p className="text-gray-600 text-sm">
              <span className="font-medium text-gray-900">Mon–Fri (9:00 AM to 7:00 PM)</span>
              <br />
              Toll-Free: 1800 123 4567
            </p>
            <p className="text-gray-600 text-sm">
              <span className="font-medium text-gray-900">Email us</span>
              <br />
              <a href="mailto:contact@zcaleup.com" className="text-primary-600 hover:underline">
                contact@zcaleup.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
