'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Header from './Header'
import Footer from './Footer'
import Hero from './Hero'
import EstimatorModal from './EstimatorModal'

export default function HomeContent() {
  const [estimatorOpen, setEstimatorOpen] = useState(false)

  return (
    <>
      <Header onOpenEstimator={() => setEstimatorOpen(true)} />
      <main>
        <Hero onOpenEstimator={() => setEstimatorOpen(true)} />

        {/* Services */}
        <section className="services" id="services">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">What We Do</p>
              <h2>Our Services</h2>
              <p>Expert residential remodeling for homes throughout Lane County</p>
            </div>
            <div className="services-grid">
              <div className="service-card">
                <span className="service-icon">🔧</span>
                <h3>Tile Design &amp; Installation</h3>
                <p>Beautiful bathroom floors and walk-in showers. Tile is our specialty and favorite way to transform your space.</p>
                <Link href="/services/tile-installation-eugene" className="service-link">Learn More →</Link>
              </div>
              <div className="service-card">
                <span className="service-icon">🏠</span>
                <h3>Kitchen Remodeling</h3>
                <p>Complete kitchen transformations from cabinets to countertops. Create the heart of your home.</p>
                <Link href="/services/kitchen-remodeling-eugene" className="service-link">Learn More →</Link>
              </div>
              <div className="service-card">
                <span className="service-icon">🚿</span>
                <h3>Bathroom Renovation</h3>
                <p>Modern bathroom updates that add value and comfort to your Eugene home.</p>
                <Link href="/services/bathroom-renovation-eugene" className="service-link">Learn More →</Link>
              </div>
              <div className="service-card">
                <span className="service-icon">🌲</span>
                <h3>Decks &amp; Fencing</h3>
                <p>Custom-built outdoor spaces perfect for Oregon living. Durable, stylish, and built to last.</p>
                <Link href="/services/deck-builder-eugene" className="service-link">Learn More →</Link>
              </div>
              <div className="service-card">
                <span className="service-icon">☂️</span>
                <h3>Patio Covers</h3>
                <p>Extend your outdoor season with quality patio covers designed for Lane County weather.</p>
                <Link href="/services/patio-cover-eugene" className="service-link">Learn More →</Link>
              </div>
              <div className="service-card">
                <span className="service-icon">🛠️</span>
                <h3>General Remodeling</h3>
                <p>Complete home renovations and additions. Whatever your project, we&apos;ve got you covered.</p>
                <Link href="/services" className="service-link">Learn More →</Link>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="why-choose" id="about">
          <div className="container">
            <div style={{ maxWidth: '1160px' }}>
              <p className="why-section-eyebrow">Why Halleman</p>
              <h2>Eugene&apos;s Go-To Remodeling Team</h2>
              <p className="why-intro">
                We&apos;re a family of four living right here in Eugene — we build for our neighbors the same way we&apos;d build for ourselves.
              </p>
              <div className="feature">
                <h3>ServiceMaster Professional Background</h3>
                <p>Josh Halleman brings professional training and expertise from ServiceMaster, ensuring top-quality workmanship on every project.</p>
              </div>
              <div className="feature">
                <h3>Local Eugene Family Business</h3>
                <p>We understand Lane County homes and building requirements. No out-of-town crews, no surprises.</p>
              </div>
              <div className="feature">
                <h3>Licensed, Bonded &amp; Insured</h3>
                <p>Full Oregon licensing and insurance protection for your complete peace of mind.</p>
              </div>
              <div className="feature">
                <h3>15+ Years of Experience</h3>
                <p>From small updates to complete remodels, we&apos;ve transformed hundreds of homes across Lane County.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="featured-gallery" id="gallery">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">Our Work</p>
              <h2>Recent Projects</h2>
              <p>See the quality and craftsmanship we bring to every project</p>
            </div>

            <div className="gallery-grid">
              <div className="gallery-item">
                <div className="gallery-image" style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                  <Image
                    src="/kitchen.jpg"
                    alt="Kitchen remodel in Eugene, Oregon"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="gallery-info">
                  <h4>Kitchen Remodel</h4>
                  <p>Eugene, OR</p>
                </div>
              </div>

              <div className="gallery-item">
                <div className="gallery-image" style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                  <Image
                    src="/bathroom.jpg"
                    alt="Bathroom renovation in Cottage Grove, Oregon"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="gallery-info">
                  <h4>Bathroom Renovation</h4>
                  <p>Cottage Grove, OR</p>
                </div>
              </div>

              <div className="gallery-item">
                <div className="gallery-image" style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                  <Image
                    src="/homerenovation.jpg"
                    alt="Custom home renovation project in Veneta, Oregon"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="gallery-info">
                  <h4>Home Renovation</h4>
                  <p>Veneta, OR</p>
                </div>
              </div>

              <div className="gallery-item">
                <div className="gallery-image" style={{ position: 'relative', width: '100%', height: '260px', overflow: 'hidden' }}>
                  <Image
                    src="/tile.jpg"
                    alt="Tile installation project in Coburg, Oregon"
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="gallery-info">
                  <h4>Tile Installation</h4>
                  <p>Coburg, OR</p>
                </div>
              </div>
            </div>

            <div className="gallery-cta">
              <Link href="/gallery" className="btn-secondary">View Full Gallery</Link>
            </div>
          </div>
        </section>

        {/* Service Areas */}
        <section className="service-areas">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">Where We Work</p>
              <h2>Serving Lane County</h2>
              <p>Professional remodeling services throughout the Eugene area</p>
            </div>
            <div className="areas-grid">
              <div className="area-card">
                <span className="area-pin">📍</span>
                <h3>Eugene</h3>
                <p>Complete home remodeling services in Eugene and surrounding neighborhoods</p>
              </div>
              <div className="area-card">
                <span className="area-pin">📍</span>
                <h3>Cottage Grove</h3>
                <p>Kitchen, bathroom, and deck services for Cottage Grove residents</p>
              </div>
              <div className="area-card">
                <span className="area-pin">📍</span>
                <h3>Veneta</h3>
                <p>Trusted contractor for Veneta homeowners</p>
              </div>
              <div className="area-card">
                <span className="area-pin">📍</span>
                <h3>Coburg</h3>
                <p>Quality remodeling in Coburg and the surrounding area</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section" id="contact">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Start Your Project?</h2>
              <p>Get a free, no-obligation estimate today. We&apos;ll discuss your vision and provide a detailed quote.</p>
              <div className="cta-buttons">
                <button className="btn-cta-white" onClick={() => setEstimatorOpen(true)}>Get Free Estimate</button>
                <a href="tel:5415254133" className="btn-phone-large">(541) 525-4133</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <EstimatorModal isOpen={estimatorOpen} onClose={() => setEstimatorOpen(false)} />
    </>
  )
}