import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Project Gallery | Halleman Construction LLC Eugene OR',
  description: 'View our completed construction and remodeling projects in Eugene, Oregon. Tile installation, kitchen remodeling, bathroom renovation, decks, and more.',
}

const PROJECTS = [
  { label: 'Tile Installation', sub: 'Kitchen Backsplash · Eugene', photo: '/tile.jpg' },
  { label: 'Kitchen Remodeling', sub: 'Complete Renovation · Cottage Grove', photo: '/kitchen.jpg' },
  { label: 'Bathroom Renovation', sub: 'Shower Remodel · Veneta', photo: '/bathroom.jpg' },
  { label: 'Home Remodeling', sub: 'Home Renovation · Eugene', photo: '/homerenovation.jpg' },
  { label: 'Fence Installation', sub: 'Privacy Fence · Coburg', photo: null },
  { label: 'Patio', sub: 'Patio · Eugene', photo: '/patio.jpg' },
]

export default function Gallery() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="page-hero">
          <div className="container">
            <p className="hero-eyebrow">Our Portfolio</p>
            <h1>Project Gallery</h1>
            <p>Quality craftsmanship across Lane County — see our work for yourself.</p>
          </div>
        </section>

        {/* Intro */}
        <section className="section-padding">
          <div className="container">
            <div style={{ maxWidth: '680px', margin: '0 auto 3.5rem', textAlign: 'center' }}>
              <p className="section-eyebrow">The Work</p>
              <h2 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', textTransform: 'uppercase', letterSpacing: '0.03em', color: '#0f1923', marginBottom: '1rem', lineHeight: 1.05 }}>
                Our Work Speaks for Itself
              </h2>
              <p style={{ color: '#6b7280', fontSize: '1rem', lineHeight: 1.7 }}>
                Browse through our completed projects showcasing tile installation, kitchen remodeling, bathroom renovation, deck construction, and more.
              </p>
            </div>

            <div className="gallery-page-grid">
              {PROJECTS.map((project) => (
                <div key={project.label} className="gallery-page-item">
                  {project.photo ? (
                    <Image
                      src={project.photo}
                      alt={project.label}
                      width={400}
                      height={400}
                      style={{ objectFit: 'cover', width: '100%', height: '100%', position: 'absolute', inset: 0, borderRadius: '8px' }}
                    />
                  ) : (
                    <>
                      <p className="gallery-label">{project.label}</p>
                      <span className="gallery-sublabel">{project.sub}</span>
                    </>
                  )}
                  {project.photo && (
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.75rem 1rem', background: 'linear-gradient(to top, rgba(15,25,35,0.85), transparent)', borderRadius: '0 0 8px 8px' }}>
                      <p style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 800, fontSize: '0.95rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'white', marginBottom: '0.1rem' }}>{project.label}</p>
                      <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.65)' }}>{project.sub}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div style={{ marginTop: '3.5rem', textAlign: 'center' }}>
              <p style={{ color: '#6b7280', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                Want to see more of our work or discuss your project?
              </p>
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn-primary">Get Free Estimate</Link>
                <a href="tel:5415254133" className="btn-secondary" style={{ color: '#0f1923', borderColor: '#0f1923' }}>Call (541) 525-4133</a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Ready for Your Own Transformation?</h2>
              <p>Every project in this gallery started with a free estimate. Yours can too.</p>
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