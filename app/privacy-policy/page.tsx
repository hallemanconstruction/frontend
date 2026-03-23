import Header from '../components/Header'
import Footer from '../components/Footer'

export const metadata = {
  title: 'Privacy Policy | Halleman Construction LLC',
  description: 'Privacy policy for Halleman Construction LLC',
}

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <p className="hero-eyebrow">Legal</p>
            <h1>Privacy Policy</h1>
            <p>How we collect, use, and protect your personal information.</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="container">
            <div style={{ maxWidth: '760px', margin: '0 auto' }}>
              <p style={{ color: '#9ca3af', fontSize: '0.85rem', marginBottom: '2rem', fontFamily: 'var(--font-barlow-condensed)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Last updated: {new Date().toLocaleDateString()}
              </p>

              <div className="prose-content">
                <h2>Information We Collect</h2>
                <p>
                  When you request an estimate or contact us through our website, we collect personal information including your name, email address, phone number, and project details. This information is used solely to respond to your inquiry and provide construction services.
                </p>

                <h2>How We Use Your Information</h2>
                <p>We use the information you provide to:</p>
                <ul>
                  <li>Respond to your estimate requests and inquiries</li>
                  <li>Schedule consultations and appointments</li>
                  <li>Provide construction and remodeling services</li>
                  <li>Send project updates and communications</li>
                </ul>

                <h2>Information Sharing</h2>
                <p>
                  We do not sell, trade, or share your personal information with third parties. Your information is kept confidential and used only for providing our construction services. We do not use your contact information for marketing purposes beyond direct communication about your project.
                </p>

                <h2>Data Security</h2>
                <p>
                  We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or disclosure. Lead data is stored in a secured database accessible only to authorized Halleman Construction staff.
                </p>

                <h2>Data Retention</h2>
                <p>
                  We retain contact and project information for as long as necessary to provide our services and for reasonable business record-keeping. You may request deletion of your information at any time by contacting us directly.
                </p>

                <h2>Cookies</h2>
                <p>
                  Our website may use standard cookies for basic functionality. We do not use tracking cookies or third-party advertising cookies. No personal data is collected through cookies.
                </p>

                <h2>Contact Us</h2>
                <p>If you have questions about this privacy policy, please contact us:</p>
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