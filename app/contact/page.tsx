'use client'
import { useState, FormEvent } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { leadsApi } from '../lib/api'
import type { LeadCreateDto } from '../lib/types'

export default function Contact() {
  const [formData, setFormData] = useState<LeadCreateDto>({
    fullName: '',
    email: '',
    phone: '',
    preferredContactMethod: 'either',
    projectType: '',
    otherProjectDescription: '',
    location: '',
    otherLocation: '',
    budgetRange: '',
    timeline: '',
    projectDescription: '',
    propertyType: '',
    referralSource: '',
    pageSource: '/contact',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')
    try {
      await leadsApi.create(formData)
      setSubmitSuccess(true)
      setFormData({
        fullName: '', email: '', phone: '', preferredContactMethod: 'either',
        projectType: '', otherProjectDescription: '', location: '', otherLocation: '',
        budgetRange: '', timeline: '', projectDescription: '', propertyType: '',
        referralSource: '', pageSource: '/contact',
      })
    } catch (error) {
      setSubmitError('Failed to submit form. Please try again or call us directly.')
      console.error('Form submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputStyle = {
    padding: '0.75rem 1rem',
    border: '2px solid #e5e7eb',
    borderRadius: '4px',
    fontFamily: 'var(--font-barlow)',
    fontSize: '0.95rem',
    color: '#1a2535',
    background: 'white',
    outline: 'none',
    width: '100%',
    appearance: 'none' as const,
    transition: 'border-color 0.2s, box-shadow 0.2s',
  }

  const labelStyle = {
    fontFamily: 'var(--font-barlow-condensed)',
    fontSize: '0.78rem',
    fontWeight: 700,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.12em',
    color: '#0f1923',
    display: 'block',
    marginBottom: '0.4rem',
  }

  const focusHandlers = {
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      e.target.style.borderColor = '#d4662a'
      e.target.style.boxShadow = '0 0 0 3px rgba(212,102,42,0.1)'
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      e.target.style.borderColor = '#e5e7eb'
      e.target.style.boxShadow = 'none'
    },
  }

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="page-hero">
          <div className="container">
            <p className="hero-eyebrow">Start Your Project</p>
            <h1>Contact Us</h1>
            <p>Get a free, no-obligation estimate. We respond within 24 hours.</p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="section-padding">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5rem', alignItems: 'start', maxWidth: '1100px', margin: '0 auto' }}>

              {/* Contact Info */}
              <div>
                <p className="why-section-eyebrow">Reach Us Directly</p>
                <h2 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: '2rem', textTransform: 'uppercase', letterSpacing: '0.03em', color: '#0f1923', lineHeight: 1.05, marginBottom: '1rem' }}>
                  Get in Touch
                </h2>
                <p style={{ color: '#6b7280', marginBottom: '2.5rem', lineHeight: 1.75, fontSize: '0.95rem' }}>
                  Ready to start your construction or remodeling project? Contact us today for a free estimate. We&apos;ll discuss your project and provide a detailed quote.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="contact-info-item">
                    <h3>Phone</h3>
                    <a href="tel:5415254133">(541) 525-4133</a>
                  </div>
                  <div className="contact-info-item">
                    <h3>Email</h3>
                    <a href="mailto:info@hallemanconstructionllc.com">info@hallemanconstructionllc.com</a>
                  </div>
                  <div className="contact-info-item">
                    <h3>Service Areas</h3>
                    <p>Eugene, Cottage Grove, Veneta, Coburg, and throughout Lane County, Oregon</p>
                  </div>
                  <div className="contact-info-item">
                    <h3>License &amp; Insurance</h3>
                    <p>Licensed, Bonded &amp; Insured<br />Oregon CCB Licensed</p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div style={{ background: 'white', padding: '2.5rem', border: '2px solid #e5e7eb', borderRadius: '8px', borderTop: '3px solid #d4662a' }}>
                <h2 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0f1923', marginBottom: '1.5rem', lineHeight: 1 }}>
                  Request a Free Estimate
                </h2>

                {submitSuccess ? (
                  <div style={{ background: 'rgba(212,102,42,0.06)', border: '2px solid #d4662a', borderRadius: '4px', padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                      <span style={{ color: '#d4662a', fontSize: '1.25rem', fontWeight: 900 }}>✓</span>
                      <h3 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800, fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0f1923' }}>
                        Request Received!
                      </h3>
                    </div>
                    <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>We&apos;ve received your request and will contact you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {submitError && (
                      <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b', padding: '0.75rem 1rem', borderRadius: '4px', fontSize: '0.9rem' }}>
                        {submitError}
                      </div>
                    )}

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div>
                        <label style={labelStyle}>Full Name *</label>
                        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required style={inputStyle} {...focusHandlers} />
                      </div>
                      <div>
                        <label style={labelStyle}>Phone *</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required style={inputStyle} {...focusHandlers} />
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle}>Email *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} required style={inputStyle} {...focusHandlers} />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div>
                        <label style={labelStyle}>Project Type *</label>
                        <select name="projectType" value={formData.projectType} onChange={handleChange} required style={inputStyle} {...focusHandlers}>
                          <option value="">Select type</option>
                          <option value="tile">Tile Installation</option>
                          <option value="kitchen">Kitchen Remodeling</option>
                          <option value="bathroom">Bathroom Renovation</option>
                          <option value="deck">Deck Construction</option>
                          <option value="fence">Fence Installation</option>
                          <option value="patio">Patio Cover</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle}>Location *</label>
                        <select name="location" value={formData.location} onChange={handleChange} required style={inputStyle} {...focusHandlers}>
                          <option value="">Select city</option>
                          <option value="eugene">Eugene</option>
                          <option value="cottage-grove">Cottage Grove</option>
                          <option value="veneta">Veneta</option>
                          <option value="coburg">Coburg</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div>
                        <label style={labelStyle}>Budget Range *</label>
                        <select name="budgetRange" value={formData.budgetRange} onChange={handleChange} required style={inputStyle} {...focusHandlers}>
                          <option value="">Select range</option>
                          <option value="under-5k">Under $5,000</option>
                          <option value="5k-10k">$5,000 – $10,000</option>
                          <option value="10k-20k">$10,000 – $20,000</option>
                          <option value="20k-50k">$20,000 – $50,000</option>
                          <option value="50k-100k">$50,000 – $100,000</option>
                          <option value="over-100k">Over $100,000</option>
                          <option value="not-sure">Not Sure</option>
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle}>Timeline *</label>
                        <select name="timeline" value={formData.timeline} onChange={handleChange} required style={inputStyle} {...focusHandlers}>
                          <option value="">Select timeline</option>
                          <option value="asap">ASAP</option>
                          <option value="1-3months">1–3 Months</option>
                          <option value="3-6months">3–6 Months</option>
                          <option value="6-12months">6–12 Months</option>
                          <option value="planning">Just Planning</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label style={labelStyle}>Project Description</label>
                      <textarea
                        name="projectDescription"
                        value={formData.projectDescription}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell us about your project..."
                        style={{ ...inputStyle, resize: 'vertical' }}
                        {...focusHandlers}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        background: isSubmitting ? '#e0a070' : '#d4662a',
                        color: 'white',
                        border: 'none',
                        padding: '0.9rem 2rem',
                        borderRadius: '4px',
                        fontFamily: 'var(--font-barlow-condensed)',
                        fontSize: '1rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        cursor: isSubmitting ? 'not-allowed' : 'pointer',
                        width: '100%',
                        transition: 'background 0.2s',
                      }}
                      onMouseOver={(e) => { if (!isSubmitting) e.currentTarget.style.background = '#b85521' }}
                      onMouseOut={(e) => { if (!isSubmitting) e.currentTarget.style.background = '#d4662a' }}
                    >
                      {isSubmitting ? 'Submitting...' : 'Get Free Estimate'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}