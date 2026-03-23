import Header from '../components/Header'
import Footer from '../components/Footer'

export const metadata = {
  title: 'Terms of Service | Halleman Construction LLC',
  description: 'Terms of service for Halleman Construction LLC',
}

export default function TermsOfService() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <p className="hero-eyebrow">Legal</p>
            <h1>Terms of Service</h1>
            <p>Please read these terms carefully before engaging our services.</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container">
            <div style={{ maxWidth: '760px', margin: '0 auto' }}>
              <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '2rem', fontFamily: 'var(--font-barlow-condensed)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Last updated: {new Date().toLocaleDateString()}
              </p>

              <div className="prose-content">
                <h2>Services</h2>
                <p>
                  Halleman Construction LLC provides professional construction and remodeling services including tile installation, kitchen remodeling, bathroom renovation, deck construction, fence installation, and patio covers in Eugene, Oregon and surrounding areas.
                </p>

                <h2>Estimates</h2>
                <p>
                  All estimates provided are approximations based on the information provided by the client. Final project costs may vary based on actual project scope, materials selected, and unforeseen conditions discovered during work. Online cost estimator tools are for reference only and do not constitute a formal quote.
                </p>

                <h2>Project Timeline</h2>
                <p>
                  Project timelines are estimates and may be affected by weather conditions, material availability, permit processing times, and other factors beyond our control. We will communicate any timeline changes as they occur.
                </p>

                <h2>Payment Terms</h2>
                <p>
                  Payment terms will be outlined in individual project contracts. Typical payment schedules include deposits, progress payments, and final payment upon completion. All payments are due as outlined in the signed contract.
                </p>

                <h2>Licensing and Insurance</h2>
                <p>
                  Halleman Construction LLC is a licensed, bonded, and insured contractor in the state of Oregon. We maintain all required licenses and insurance coverage for your protection. Proof of insurance and licensing is available upon request.
                </p>

                <h2>Warranty</h2>
                <p>
                  We stand behind our work and offer warranties on workmanship. Specific warranty terms will be outlined in individual project contracts. Manufacturer warranties on materials are passed through to the client.
                </p>

                <h2>Changes to Scope</h2>
                <p>
                  Any changes to the agreed project scope must be documented in a written change order signed by both parties before work proceeds. Additional costs and timeline adjustments resulting from scope changes will be outlined in the change order.
                </p>

                <h2>Dispute Resolution</h2>
                <p>
                  In the event of a dispute, both parties agree to attempt resolution through good-faith negotiation before pursuing any legal action. Oregon law governs these terms.
                </p>

                <h2>Contact Information</h2>
                <p>
                  <strong>Phone:</strong>{' '}
                  <a href="tel:5415254133">(541) 525-4133</a>
                </p>
                <p>
                  <strong>Email:</strong>{' '}
                  <a href="mailto:info@hallemanconstructionllc.com">info@hallemanconstructionllc.com</a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}