import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'
import { seoPages } from '../lib/seoData'

export const metadata = {
  title: 'Construction Services Eugene OR | Halleman Construction LLC',
  description: 'Complete construction and remodeling services in Eugene, Oregon and Lane County. Tile installation, kitchen remodeling, bathroom renovation, decks, fencing, patio covers. Licensed contractor.',
  alternates: {
    canonical: 'https://hallemanconstructionllc.com/services',
  },
}

const SERVICE_CARDS = [
  {
    service: 'Tile Installation',
    slug: 'tile-installation',
    icon: '🔧',
    description: 'Expert tile installation for kitchens, bathrooms, floors, and backsplashes. We work with ceramic, porcelain, natural stone, and glass tile.',
    features: ['Kitchen backsplashes', 'Bathroom floors and showers', 'Floor tile installation', 'Custom tile patterns'],
  },
  {
    service: 'Kitchen Remodeling',
    slug: 'kitchen-remodeling',
    icon: '🏠',
    description: 'Complete kitchen renovations including cabinets, countertops, tile work, and custom designs tailored to your needs.',
    features: ['Custom cabinet installation', 'Countertop installation', 'Tile backsplashes', 'Complete kitchen renovations'],
  },
  {
    service: 'Bathroom Renovation',
    slug: 'bathroom-renovation',
    icon: '🚿',
    description: 'Transform your bathroom with professional remodeling. From small updates to complete renovations.',
    features: ['Shower and tub installation', 'Tile work and flooring', 'Vanity installation', 'Complete bathroom remodels'],
  },
  {
    service: 'Decks & Fencing',
    slug: 'deck-builder',
    icon: '🌲',
    description: 'Custom deck building and fence installation with quality materials and expert craftsmanship.',
    features: ['Custom deck designs', 'Cedar and composite decking', 'Privacy and picket fences', 'Railings and stairs'],
  },
  {
    service: 'Patio Covers',
    slug: 'patio-cover',
    icon: '☂️',
    description: 'Custom patio cover installation to protect and enhance your outdoor living areas year-round.',
    features: ['Custom patio cover designs', 'Wood and aluminum options', 'Weather protection', 'Pergolas and shade structures'],
  },
]

const CITIES = [
  { name: 'Eugene', key: 'eugene' },
  { name: 'Springfield', key: 'springfield' },
  { name: 'Cottage Grove', key: 'cottage-grove' },
  { name: 'Veneta', key: 'veneta' },
  { name: 'Coburg', key: 'coburg' },
]

export default function Services() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="page-hero">
          <div className="container">
            <p className="hero-eyebrow">What We Build</p>
            <h1>Our Services</h1>
            <p>Professional construction and remodeling throughout Eugene and Lane County, Oregon</p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="section-padding">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">Specialties</p>
              <h2>Expert Remodeling Services</h2>
              <p>Every project is completed with precision, quality materials, and 15+ years of experience</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
              {SERVICE_CARDS.map((card) => (
                <div key={card.slug} className="service-card">
                  <span className="service-icon">{card.icon}</span>
                  <h2 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: '1.4rem', textTransform: 'uppercase', letterSpacing: '0.03em', color: '#0f1923', marginBottom: '0.75rem', lineHeight: 1.1 }}>
                    {card.service}
                  </h2>
                  <p style={{ color: '#6b7280', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '1rem' }}>{card.description}</p>
                  <ul className="feature-list" style={{ marginBottom: '1.25rem' }}>
                    {card.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <div className="service-city-links">
                    {CITIES.map((city) => {
                      const slug = `${card.slug}-${city.key}`
                      const exists = seoPages.some(p => p.slug === slug)
                      if (!exists) return null
                      return (
                        <Link key={city.key} href={`/services/${slug}`} className="service-city-link">
                          {city.name}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="section-padding" style={{ background: '#f5f4f0' }}>
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">Coverage</p>
              <h2>Service Areas</h2>
              <p>We serve homeowners throughout Lane County, Oregon</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', maxWidth: '900px', margin: '0 auto' }}>
              {CITIES.map((city) => (
                <div key={city.key} style={{ background: 'white', borderRadius: '8px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                  <h3 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800, fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#0f1923', marginBottom: '0.75rem' }}>
                    {city.name}
                  </h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {seoPages
                      .filter(p => p.slug.endsWith(`-${city.key}`) && !['home-remodeling-lane-county', 'licensed-contractor-eugene', 'outdoor-living-eugene'].includes(p.slug))
                      .map(p => (
                        <li key={p.slug}>
                          <Link href={`/services/${p.slug}`} className="area-service-link">
                            {p.service}
                          </Link>
                        </li>
                      ))
                    }
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* More Resources */}
        <section className="section-padding">
          <div className="container">
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div className="section-header">
                <p className="section-eyebrow">More Resources</p>
                <h2>Additional Service Pages</h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                <Link href="/services/home-remodeling-lane-county" className="resource-card">
                  <span className="resource-title">Home Remodeling</span>
                  <span className="resource-sub">Lane County, OR</span>
                </Link>
                <Link href="/services/licensed-contractor-eugene" className="resource-card">
                  <span className="resource-title">Licensed Contractor</span>
                  <span className="resource-sub">Eugene, OR</span>
                </Link>
                <Link href="/services/outdoor-living-eugene" className="resource-card">
                  <span className="resource-title">Outdoor Living</span>
                  <span className="resource-sub">Eugene, OR</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Get Started?</h2>
              <p>Contact us today for a free estimate on your construction or remodeling project.</p>
              <div className="cta-buttons">
                <Link href="/contact" className="btn-cta-white">Get Free Estimate</Link>
                <a href="tel:5415254133" className="btn-phone-large">Call (541) 525-4133</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}