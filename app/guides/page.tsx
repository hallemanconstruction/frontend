import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'

export const metadata = {
  title: 'Home Remodeling Guides | Eugene, Oregon',
  description: 'Expert home remodeling guides for Eugene, Oregon homeowners — tile, kitchen, bathroom, decks, and more.',
}

export default function GuidesHome() {
  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="page-hero">
          <div className="container">
            <p className="hero-eyebrow">Expert Advice</p>
            <h1>Home Remodeling Guides</h1>
            <p>
              Straightforward, no-BS guides to help you plan your project, avoid mistakes,
              and understand what actually matters before hiring a contractor.
            </p>
          </div>
        </section>

        {/* Guides List */}
        <section className="section-padding">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">Guides</p>
              <h2>Browse Our Guides</h2>
              <p>Built for homeowners in Eugene and Lane County</p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '1.5rem',
                maxWidth: '1000px',
                margin: '0 auto',
              }}
            >
              {[
                {
                  title: 'Tile, Brick & Masonry Guide',
                  description:
                    'Everything you need to know about tile installation, materials, pricing, and mistakes to avoid.',
                  href: '/guides/tile-brick-masonry-eugene-oregon',
                },
                {
                 title: 'Flagstone & Brick Walkway Installation Guide',
                 description:
                   'Complete 2026 guide to flagstone and brick walkway installation in Eugene, Oregon — costs, materials, drainage tips, and what to expect.',
                 href: '/guides/flagstone-brick-walkways-eugene',
}
              
              ].map((guide) => (
                <Link
                  key={guide.title}
                  href={guide.href}
                  className="feature"
                  style={{
                    textDecoration: 'none',
                    display: 'block',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    background: '#ffffff',
                    border: '1px solid #e5e7eb',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <h3 style={{ marginBottom: '0.5rem' }}>{guide.title}</h3>
                  <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
                    {guide.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Need Help With Your Project?</h2>
              <p>
                If you’d rather skip the guesswork, we can walk your project and give you a
                straight, honest estimate.
              </p>
              <div className="cta-buttons">
                <Link href="/contact" className="btn-cta-white">
                  Get Free Estimate
                </Link>
                <a href="tel:5415254133" className="btn-phone-large">
                  Call (541) 525-4133
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}