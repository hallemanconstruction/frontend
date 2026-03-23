import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import { seoPages, getAllSlugs, getSeoPageBySlug } from '../../lib/seoData'
import type { SeoPage } from '../../lib/seoData'
import ServiceEstimator from '../../components/ServiceEstimator'

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const page = getSeoPageBySlug(slug)
  if (!page) return {}

  const url = `https://hallemanconstructionllc.com/services/${page.slug}`

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      siteName: 'Halleman Construction LLC',
      locale: 'en_US',
      type: 'website',
    },
  }
}

function generateJsonLd(page: SeoPage) {
  const schemas = []

  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: 'Halleman Construction LLC',
    description: page.description,
    url: 'https://hallemanconstructionllc.com',
    telephone: '+1-541-525-4133',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Eugene',
      addressRegion: 'OR',
      addressCountry: 'US',
    },
    areaServed: [
      { '@type': 'City', name: 'Eugene', containedInPlace: { '@type': 'AdministrativeArea', name: 'Lane County, Oregon' } },
      { '@type': 'City', name: 'Springfield' },
      { '@type': 'City', name: 'Cottage Grove' },
      { '@type': 'City', name: 'Veneta' },
      { '@type': 'City', name: 'Coburg' },
    ],
    priceRange: '$$',
  })

  schemas.push({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${page.service} in ${page.city}`,
    description: page.description,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: 'Halleman Construction LLC',
      telephone: '+1-541-525-4133',
    },
    areaServed: { '@type': 'City', name: page.city },
    serviceType: page.service,
  })

  if (page.faq.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    })
  }

  return schemas
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const page = getSeoPageBySlug(slug)
  if (!page) notFound()

  const schemas = generateJsonLd(page)
  const contentParagraphs = page.content.split('\n\n')

  const relatedPages = seoPages.filter(
    (p) =>
      p.slug !== page.slug &&
      (p.service === page.service || p.city === page.city) &&
      p.slug !== 'home-remodeling-lane-county' &&
      p.slug !== 'licensed-contractor-eugene' &&
      p.slug !== 'outdoor-living-eugene'
  ).slice(0, 6)

  return (
    <>
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <Header />
      <main>
        {/* Hero */}
        <section className="page-hero">
          <div className="container">
            <nav className="breadcrumb">
              <Link href="/">Home</Link>
              <span className="sep">/</span>
              <Link href="/services">Services</Link>
              <span className="sep">/</span>
              <span className="current">{page.service} — {page.city}</span>
            </nav>
            <h1>{page.h1}</h1>
            <p>{page.heroSubtitle}</p>
            <div className="page-hero-actions">
              <Link href="/contact" className="btn-primary">Get Free Estimate</Link>
              <a href="tel:5415254133" className="btn-secondary">Call (541) 525-4133</a>
            </div>
          </div>
        </section>

        {/* Intro + Features Sidebar */}
        <section className="section-padding">
          <div className="container">
            <div style={{ maxWidth: '960px', margin: '0 auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '3rem', alignItems: 'start' }}>
                <div>
                  <h2 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: '2rem', textTransform: 'uppercase', letterSpacing: '0.03em', color: '#0f1923', marginBottom: '1.25rem', lineHeight: 1.05 }}>
                    {page.service} in {page.city}
                  </h2>
                  <p style={{ color: '#374151', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: '1.5rem' }}>{page.intro}</p>
                  {contentParagraphs.map((paragraph, i) => (
                    <p key={i} style={{ color: '#6b7280', lineHeight: 1.75, marginBottom: '1rem', fontSize: '0.95rem' }}>{paragraph}</p>
                  ))}
                </div>

                <div className="features-sidebar">
                  <h3>What We Offer</h3>
                  <ul className="feature-list">
                    {page.features.map((feature, i) => (
                      <li key={i}>{feature}</li>
                    ))}
                  </ul>
                  <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #e5e7eb' }}>
                    <p style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#9ca3af', marginBottom: '0.6rem' }}>
                      Serving {page.city} and:
                    </p>
                    <div className="area-tags">
                      {page.nearbyAreas.map((area) => (
                        <span key={area} className="area-tag">{area}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Estimator */}
        {page.estimatorType && (
          <section className="section-padding" style={{ background: '#f5f4f0' }}>
            <div className="container">
              <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center', marginBottom: '2.5rem' }}>
                <p className="section-eyebrow" style={{ justifyContent: 'center' }}>Free Tool</p>
                <h2 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: '2rem', textTransform: 'uppercase', letterSpacing: '0.03em', color: '#0f1923', marginBottom: '0.75rem', lineHeight: 1.05 }}>
                  Instant {page.service} Estimate
                </h2>
                <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
                  Get an instant cost range for your {page.service.toLowerCase()} project in {page.city}. Based on current Lane County contractor rates.
                </p>
              </div>
              <ServiceEstimator defaultType={page.estimatorType} />
            </div>
          </section>
        )}

        {/* FAQ */}
        {page.faq.length > 0 && (
          <section className="section-padding">
            <div className="container">
              <div style={{ maxWidth: '760px', margin: '0 auto' }}>
                <div className="section-header" style={{ textAlign: 'left', marginBottom: '2.5rem' }}>
                  <p className="section-eyebrow" style={{ justifyContent: 'flex-start' }}>Common Questions</p>
                  <h2 style={{ textAlign: 'left' }}>Frequently Asked Questions</h2>
                </div>
                <div>
                  {page.faq.map((item, i) => (
                    <div key={i} className="faq-item">
                      <h3>{item.question}</h3>
                      <p>{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Related Services */}
        {relatedPages.length > 0 && (
          <section className="section-padding" style={{ background: '#f5f4f0' }}>
            <div className="container">
              <div className="section-header">
                <p className="section-eyebrow">More Options</p>
                <h2>Related Services</h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', maxWidth: '900px', margin: '0 auto' }}>
                {relatedPages.map((related) => (
                  <Link key={related.slug} href={`/services/${related.slug}`} className="related-card">
                    <span className="related-service">{related.service}</span>
                    <span className="related-city">{related.city}, OR</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Start Your {page.service} Project</h2>
              <p>
                Contact us today for a free estimate in {page.city}. Licensed, bonded, and insured.
              </p>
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