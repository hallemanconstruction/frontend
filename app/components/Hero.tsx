'use client'

interface HeroProps {
  onOpenEstimator?: () => void
}

export default function Hero({ onOpenEstimator }: HeroProps) {
  return (
    <section className="hero" id="home">
      <div className="container">
        <p className="hero-eyebrow">Eugene, Oregon&apos;s Trusted Contractor</p>
        <h2 className="hero-title">
          Built Right.
          <span className="accent">Built to Last.</span>
        </h2>
        <p className="hero-subtitle">
          Expert home remodeling from kitchens and bathrooms to custom decks and tile work —
          15+ years of craftsmanship serving Lane County.
        </p>
        <div className="hero-cta">
          <button className="btn-primary" onClick={onOpenEstimator}>Get Your Free Estimate</button>
          <a href="tel:5415254133" className="btn-secondary">Call (541) 525-4133</a>
        </div>
        <div className="hero-trust">
          <div className="trust-item">
            <span className="trust-icon">✓</span>
            <span>Licensed &amp; Insured</span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">✓</span>
            <span>15+ Years Experience</span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">✓</span>
            <span>Family Owned &amp; Operated</span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">✓</span>
            <span>Oregon CCB Licensed</span>
          </div>
        </div>
      </div>
    </section>
  )
}