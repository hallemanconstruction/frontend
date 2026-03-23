'use client'
import { useEffect, useState } from 'react'
import { leadsApi } from '../lib/api'
import type { LeadCreateDto } from '../lib/types'

interface EstimatorModalProps {
  isOpen: boolean
  onClose: () => void
}

const PROJECT_RATES: Record<string, { label: string; icon: string; unit: string; lowRate: number; highRate: number; defaultSize: number; minSize: number; maxSize: number; step: number }> = {
  tile: { label: 'Tile Installation', icon: '◧', unit: 'sq ft', lowRate: 10, highRate: 25, defaultSize: 200, minSize: 20, maxSize: 2000, step: 10 },
  kitchen: { label: 'Kitchen Remodeling', icon: '⌂', unit: 'project', lowRate: 15000, highRate: 45000, defaultSize: 1, minSize: 1, maxSize: 1, step: 1 },
  bathroom: { label: 'Bathroom Renovation', icon: '◎', unit: 'project', lowRate: 9000, highRate: 25000, defaultSize: 1, minSize: 1, maxSize: 1, step: 1 },
  deck: { label: 'Deck Construction', icon: '⬒', unit: 'sq ft', lowRate: 19, highRate: 45, defaultSize: 300, minSize: 50, maxSize: 1500, step: 25 },
  fence: { label: 'Fence Installation', icon: '▥', unit: 'linear ft', lowRate: 18, highRate: 50, defaultSize: 150, minSize: 20, maxSize: 1000, step: 10 },
  patio: { label: 'Patio Cover', icon: '⛱', unit: 'sq ft', lowRate: 50, highRate: 150, defaultSize: 200, minSize: 50, maxSize: 800, step: 25 },
}

const TIERS = [
  { key: 'basic' as const, label: 'Basic', desc: 'Budget-friendly materials', multiplier: 0.8 },
  { key: 'mid' as const, label: 'Standard', desc: 'Most popular choice', multiplier: 1.0 },
  { key: 'high' as const, label: 'Premium', desc: 'High-end finishes', multiplier: 1.3 },
]

type Step = 'project' | 'details' | 'estimate' | 'contact' | 'submitted'

export default function EstimatorModal({ isOpen, onClose }: EstimatorModalProps) {
  const [step, setStep] = useState<Step>('project')
  const [projectType, setProjectType] = useState('')
  const [size, setSize] = useState(0)
  const [complexity, setComplexity] = useState<'basic' | 'mid' | 'high'>('mid')
  const [estimateLow, setEstimateLow] = useState(0)
  const [estimateHigh, setEstimateHigh] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [contactInfo, setContactInfo] = useState({ fullName: '', email: '', phone: '' })

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto'
    return () => { document.body.style.overflow = 'auto' }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const reset = () => {
    setStep('project')
    setProjectType('')
    setSize(0)
    setComplexity('mid')
    setEstimateLow(0)
    setEstimateHigh(0)
    setContactInfo({ fullName: '', email: '', phone: '' })
  }

  const handleClose = () => { reset(); onClose() }

  const selectProject = (type: string) => {
    setProjectType(type)
    setSize(PROJECT_RATES[type].defaultSize)
    setStep('details')
  }

  const calculateEstimate = () => {
    const rates = PROJECT_RATES[projectType]
    if (!rates) return
    const mult = TIERS.find(t => t.key === complexity)?.multiplier ?? 1.0
    if (rates.unit === 'project') {
      setEstimateLow(Math.round(rates.lowRate * mult))
      setEstimateHigh(Math.round(rates.highRate * mult))
    } else {
      setEstimateLow(Math.round(size * rates.lowRate * mult))
      setEstimateHigh(Math.round(size * rates.highRate * mult))
    }
    setStep('estimate')
  }

  const handleSubmitLead = async () => {
    setIsSubmitting(true)
    try {
      const rates = PROJECT_RATES[projectType]
      const leadData: LeadCreateDto = {
        fullName: contactInfo.fullName,
        email: contactInfo.email,
        phone: contactInfo.phone,
        preferredContactMethod: 'either',
        projectType,
        location: '',
        budgetRange: `$${estimateLow.toLocaleString()} - $${estimateHigh.toLocaleString()}`,
        timeline: '',
        projectDescription: `Estimated via online tool: ${rates.label}${rates.unit !== 'project' ? ` - ${size} ${rates.unit}` : ''} (${complexity} tier)`,
        pageSource: '/estimator',
        estimatedCostLow: estimateLow,
        estimatedCostHigh: estimateHigh,
      }
      await leadsApi.create(leadData)
      setStep('submitted')
    } catch {
      alert('Something went wrong. Please try again or call us at (541) 525-4133.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null
  const rates = PROJECT_RATES[projectType]
  const stepNumber = step === 'project' ? 1 : step === 'details' ? 2 : step === 'estimate' ? 3 : step === 'contact' ? 4 : 5
  const totalSteps = 4

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative bg-white shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col" style={{ borderRadius: '4px' }}>

        {/* Header */}
        <div className="px-10 py-8 text-white" style={{ background: '#0f1923', borderBottom: '3px solid #d4662a' }}>
          <div className="flex justify-between items-start">
            <div>
              <p style={{ fontSize: '0.7rem', fontFamily: 'var(--font-barlow-condensed)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#d4662a', marginBottom: '0.4rem' }}>
                Lane County, Oregon
              </p>
              <h2 style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: '1.6rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.04em', lineHeight: 1 }}>
                Free Project Estimate
              </h2>
            </div>
            <button onClick={handleClose} className="text-white/40 hover:text-white text-2xl leading-none -mt-1 transition-colors">&times;</button>
          </div>
          {step !== 'submitted' && (
            <div className="mt-5 flex gap-2">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  className="h-1 flex-1 transition-all duration-300"
                  style={{ background: i < stepNumber ? '#d4662a' : 'rgba(255,255,255,0.15)' }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="px-10 py-8 overflow-y-auto flex-1">

          {/* Step 1: Pick project */}
          {step === 'project' && (
            <div>
              <p style={{ color: '#6b7280', marginBottom: '1.5rem', fontSize: '0.95rem' }}>What type of project are you planning?</p>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(PROJECT_RATES).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => selectProject(key)}
                    className="group p-5 text-left transition-all"
                    style={{ border: '2px solid #e5e7eb', borderRadius: '4px', background: 'white' }}
                    onMouseOver={(e) => { e.currentTarget.style.borderColor = '#d4662a' }}
                    onMouseOut={(e) => { e.currentTarget.style.borderColor = '#e5e7eb' }}
                  >
                    <span className="text-xl block mb-2">{val.icon}</span>
                    <span style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0f1923', display: 'block' }}>
                      {val.label}
                    </span>
                    {val.unit !== 'project' && (
                      <span style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.2rem', display: 'block' }}>
                        ${val.lowRate}–${val.highRate}/{val.unit}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 'details' && rates && (
            <div>
              <button onClick={() => setStep('project')} style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '1.25rem', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                &larr; Back
              </button>
              <h3 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800, fontSize: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0f1923', marginBottom: '0.25rem' }}>
                {rates.icon} {rates.label}
              </h3>
              <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '2rem' }}>Adjust the details below</p>

              {rates.unit !== 'project' && (
                <div style={{ marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.75rem' }}>
                    <label style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0f1923' }}>Project Size</label>
                    <div style={{ background: '#0f1923', color: 'white', padding: '0.3rem 0.75rem', fontSize: '0.85rem', fontWeight: 700, borderRadius: '3px' }}>
                      {size} {rates.unit}
                    </div>
                  </div>
                  <input
                    type="range"
                    min={rates.minSize}
                    max={rates.maxSize}
                    step={rates.step}
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                    className="w-full h-2 appearance-none cursor-pointer"
                    style={{ accentColor: '#d4662a' }}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.4rem' }}>
                    <span>{rates.minSize}</span>
                    <span>{rates.maxSize} {rates.unit}</span>
                  </div>
                </div>
              )}

              <div style={{ marginBottom: '2rem' }}>
                <label style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0f1923', display: 'block', marginBottom: '0.75rem' }}>
                  Project Tier
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {TIERS.map((tier) => (
                    <button
                      key={tier.key}
                      onClick={() => setComplexity(tier.key)}
                      style={{
                        padding: '0.9rem 0.5rem',
                        textAlign: 'center',
                        border: `2px solid ${complexity === tier.key ? '#d4662a' : '#e5e7eb'}`,
                        background: complexity === tier.key ? 'rgba(212,102,42,0.05)' : 'white',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                      }}
                    >
                      <div style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: complexity === tier.key ? '#d4662a' : '#0f1923' }}>
                        {tier.label}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: '#9ca3af', marginTop: '0.2rem' }}>{tier.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={calculateEstimate}
                className="w-full text-white font-bold py-3 transition-colors"
                style={{ background: '#d4662a', border: 'none', borderRadius: '4px', fontFamily: 'var(--font-barlow-condensed)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer' }}
                onMouseOver={(e) => (e.currentTarget.style.background = '#b85521')}
                onMouseOut={(e) => (e.currentTarget.style.background = '#d4662a')}
              >
                Calculate Estimate
              </button>
            </div>
          )}

          {/* Step 3: Estimate result */}
          {step === 'estimate' && rates && (
            <div>
              <button onClick={() => setStep('details')} style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '1.25rem', background: 'none', border: 'none', cursor: 'pointer' }}>
                &larr; Adjust
              </button>
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800, fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0f1923' }}>{rates.label}</h3>
                {rates.unit !== 'project' && (
                  <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                    {size} {rates.unit} &middot; {TIERS.find(t => t.key === complexity)?.label} tier
                  </p>
                )}
              </div>
              <div style={{ background: '#f5f4f0', border: '2px solid #d4662a', borderRadius: '4px', padding: '2.5rem 2rem', marginBottom: '1.5rem', textAlign: 'center' }}>
                <p style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#d4662a', marginBottom: '0.75rem' }}>
                  Estimated Cost
                </p>
                <p style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: '3.5rem', fontWeight: 900, color: '#0f1923', lineHeight: 1 }}>
                  ${estimateLow.toLocaleString()}
                </p>
                <p style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: '1.1rem', color: '#6b7280', marginTop: '0.25rem' }}>to ${estimateHigh.toLocaleString()}</p>
                <div style={{ width: '32px', height: '2px', background: '#d4662a', margin: '1.25rem auto' }} />
                <p style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Based on current Lane County, OR rates</p>
              </div>
              <button
                onClick={() => setStep('contact')}
                className="w-full text-white font-bold py-3 mb-3 transition-colors"
                style={{ background: '#d4662a', border: 'none', borderRadius: '4px', fontFamily: 'var(--font-barlow-condensed)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer' }}
                onMouseOver={(e) => (e.currentTarget.style.background = '#b85521')}
                onMouseOut={(e) => (e.currentTarget.style.background = '#d4662a')}
              >
                Get an Exact Quote
              </button>
              <div style={{ textAlign: 'center' }}>
                <a href="tel:5415254133" style={{ color: '#d4662a', fontSize: '0.85rem', fontWeight: 600 }}>
                  Or call (541) 525-4133
                </a>
              </div>
            </div>
          )}

          {/* Step 4: Contact */}
          {step === 'contact' && (
            <div>
              <button onClick={() => setStep('estimate')} style={{ fontSize: '0.85rem', color: '#9ca3af', marginBottom: '1.25rem', background: 'none', border: 'none', cursor: 'pointer' }}>
                &larr; Back
              </button>
              <h3 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800, fontSize: '1.4rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0f1923', marginBottom: '1rem' }}>
                Get Your Exact Quote
              </h3>
              <div style={{ background: '#f5f4f0', borderRadius: '4px', padding: '0.85rem 1rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.9rem' }}>
                <span style={{ color: '#6b7280' }}>{PROJECT_RATES[projectType]?.label}</span>
                <span style={{ fontWeight: 700, color: '#0f1923' }}>${estimateLow.toLocaleString()} – ${estimateHigh.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {[
                  { key: 'fullName', label: 'Full Name', type: 'text', placeholder: 'John Smith' },
                  { key: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com' },
                  { key: 'phone', label: 'Phone', type: 'tel', placeholder: '(541) 555-1234' },
                ].map(({ key, label, type, placeholder }) => (
                  <div key={key}>
                    <label style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#0f1923', display: 'block', marginBottom: '0.4rem' }}>
                      {label}
                    </label>
                    <input
                      type={type}
                      value={contactInfo[key as keyof typeof contactInfo]}
                      onChange={(e) => setContactInfo({ ...contactInfo, [key]: e.target.value })}
                      placeholder={placeholder}
                      className="w-full px-4 py-3 border transition-all"
                      style={{ borderColor: '#e5e7eb', borderRadius: '4px', outline: 'none', fontSize: '0.95rem' }}
                      onFocus={(e) => { e.target.style.borderColor = '#d4662a'; e.target.style.boxShadow = '0 0 0 3px rgba(212,102,42,0.1)' }}
                      onBlur={(e) => { e.target.style.borderColor = '#e5e7eb'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>
                ))}
              </div>
              <button
                onClick={handleSubmitLead}
                disabled={isSubmitting || !contactInfo.fullName || !contactInfo.email || !contactInfo.phone}
                className="w-full mt-6 text-white font-bold py-3 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ background: '#d4662a', border: 'none', borderRadius: '4px', fontFamily: 'var(--font-barlow-condensed)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer' }}
                onMouseOver={(e) => { if (!isSubmitting) e.currentTarget.style.background = '#b85521' }}
                onMouseOut={(e) => { if (!isSubmitting) e.currentTarget.style.background = '#d4662a' }}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </button>
              <p style={{ fontSize: '0.7rem', color: '#9ca3af', textAlign: 'center', marginTop: '0.75rem' }}>
                We&apos;ll contact you within 24 hours. No spam, ever.
              </p>
            </div>
          )}

          {/* Step 5: Done */}
          {step === 'submitted' && (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
              <div style={{ width: '56px', height: '56px', background: 'rgba(212,102,42,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', borderRadius: '50%' }}>
                <span style={{ color: '#d4662a', fontSize: '1.5rem', fontWeight: 900 }}>✓</span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: '1.8rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0f1923', marginBottom: '0.75rem' }}>
                Request Submitted!
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '2.5rem', maxWidth: '280px', margin: '0 auto 2.5rem', lineHeight: 1.6 }}>
                We&apos;ll review your project and get back to you within 24 hours with an exact quote.
              </p>
              <button
                onClick={handleClose}
                style={{ background: '#0f1923', color: 'white', border: 'none', padding: '0.85rem 2rem', borderRadius: '4px', fontFamily: 'var(--font-barlow-condensed)', fontWeight: 700, fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer' }}
                onMouseOver={(e) => (e.currentTarget.style.background = '#1a2535')}
                onMouseOut={(e) => (e.currentTarget.style.background = '#0f1923')}
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}