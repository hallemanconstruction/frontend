import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'About Us | Halleman Construction LLC Eugene, Oregon',
  description: 'Learn about Halleman Construction LLC — a family-owned remodeling contractor in Eugene, Oregon with 15+ years of experience. Licensed, bonded, and insured.',
}

export default function About() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="page-hero">
          <div className="container">
            <p className="hero-eyebrow">Who We Are</p>
            <h1>About Halleman Construction</h1>
            <p>A family-owned remodeling company built on trust, quality, and community — right here in Eugene.</p>
          </div>
        </section>

        {/* Stats */}
        <section style={{ background: '#f5f4f0', padding: '3.5rem 0' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', maxWidth: '900px', margin: '0 auto' }}>
              <div className="about-stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years of Experience</span>
              </div>
              <div className="about-stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="about-stat">
                <span className="stat-number">5</span>
                <span className="stat-label">Cities Served</span>
              </div>
              <div className="about-stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Licensed & Insured</span>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="section-padding">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center', maxWidth: '1100px', margin: '0 auto' }}>
              <div>
                <p className="why-section-eyebrow">Our Story</p>
                <h2 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: 'clamp(2rem, 3.5vw, 3rem)', textTransform: 'uppercase', letterSpacing: '0.03em', color: '#0f1923', lineHeight: 1.05, marginBottom: '1.25rem' }}>
                  Built on Craftsmanship &amp; Community
                </h2>
                <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '1.25rem', fontSize: '0.98rem' }}>
                  Josh Halleman founded Halleman Construction LLC after years of professional training and field experience with ServiceMaster — one of the most respected names in restoration and remodeling. That foundation shaped a no-shortcuts approach to every project we take on.
                </p>
                <p style={{ color: '#6b7280', lineHeight: 1.8, marginBottom: '1.25rem', fontSize: '0.98rem' }}>
                  We&apos;re a family of four living right here in Eugene. We&apos;re your neighbors, and we build for you the same way we&apos;d build for ourselves — with care, precision, and a commitment to doing it right the first time.
                </p>
                <p style={{ color: '#6b7280', lineHeight: 1.8, fontSize: '0.98rem' }}>
                  From a single tile backsplash to a full kitchen gut, every project gets the same attention to detail. No cutting corners. No substandard materials. Just quality work you&apos;ll be proud of for years to come.
                </p>
              </div>
              <div className="image-placeholder">
                <Image
                  src="/hallemanfamily.jpg"
                  alt="The Halleman family — your local Eugene remodeling team"
                  width={500}
                  height={375}
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="why-choose" style={{ background: '#f5f4f0' }}>
          <div className="container">
            <div style={{ maxWidth: '860px', margin: '0 auto' }}>
              <div className="section-header">
                <p className="section-eyebrow">Why Halleman</p>
                <h2>What Sets Us Apart</h2>
                <p>The values and standards that guide every project we take on</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                {[
                  {
                    title: 'ServiceMaster Trained',
                    body: 'Josh\'s professional background with ServiceMaster means industry-standard processes and quality control on every job.',
                  },
                  {
                    title: 'Local & Family Owned',
                    body: 'We live in Eugene. We understand Lane County homes, building codes, and what it takes to work well in our climate.',
                  },
                  {
                    title: 'Licensed, Bonded & Insured',
                    body: 'Oregon CCB licensed. Full liability and workers\' comp coverage for your complete peace of mind.',
                  },
                  {
                    title: 'Tile is Our Specialty',
                    body: 'We love tile work. It\'s where our craft shines — bathroom floors, walk-in showers, kitchen backsplashes, and custom patterns.',
                  },
                  {
                    title: 'Transparent Pricing',
                    body: 'No surprise invoices. We provide detailed estimates upfront and communicate any scope changes before they happen.',
                  },
                  {
                    title: 'We Stand Behind Our Work',
                    body: 'Workmanship warranties on every project. If something isn\'t right, we make it right — no runaround.',
                  },
                ].map(({ title, body }) => (
                  <div key={title} className="feature" style={{ marginBottom: 0 }}>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="section-padding">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">What We Build</p>
              <h2>Our Services</h2>
              <p>Expert remodeling for homes throughout Lane County</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', maxWidth: '700px', margin: '0 auto' }}>
              {[
                { label: 'Tile Installation', href: '/services/tile-installation-eugene' },
                { label: 'Kitchen Remodeling', href: '/services/kitchen-remodeling-eugene' },
                { label: 'Bathroom Renovation', href: '/services/bathroom-renovation-eugene' },
                { label: 'Deck Construction', href: '/services/deck-builder-eugene' },
                { label: 'Fence Installation', href: '/services/deck-builder-eugene' },
                { label: 'Patio Covers', href: '/services/patio-cover-eugene' },
              ].map(({ label, href }) => (
                <Link key={label} href={href} className="service-city-link" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>Let&apos;s Build Something Together</h2>
              <p>Get a free, no-obligation estimate. We&apos;ll come see your project and give you a straight answer.</p>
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