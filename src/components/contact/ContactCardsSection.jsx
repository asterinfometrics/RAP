/**
 * 3-card quick contact summary row (Address, Email, Phone) on ContactPage.
 */
export default function ContactCardsSection() {
  return (
    <div className="ls-grid" style={{ marginBottom: '24px' }}>
      <div className="ls-detail-card" style={{ textAlign: 'center', padding: '24px 18px' }}>
        <h2>Address</h2>
        <p style={{ margin: 0, color: '#4b524d', fontSize: '13.5px', lineHeight: 1.6 }}>
          2nd Floor, Karuna Conclave, AD 42 &amp; 45, 4th Ave, Shanthi Colony, Anna Nagar,
          Chennai, Tamil Nadu 600040
        </p>
      </div>
      <div
        className="ls-detail-card"
        style={{
          textAlign: 'center',
          padding: '24px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <h2>Email</h2>
        <p style={{ margin: 0, color: '#4b524d', fontSize: '14px' }}>
          <a
            href="mailto:info@rankraze.com"
            style={{ color: '#0c6b4f', textDecoration: 'none', fontWeight: 600 }}
          >
            info@rankraze.com
          </a>
        </p>
      </div>
      <div
        className="ls-detail-card"
        style={{
          textAlign: 'center',
          padding: '24px 18px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <h2>Call Us</h2>
        <p style={{ margin: 0, color: '#4b524d', fontSize: '14px' }}>
          <a
            href="tel:+919962262210"
            style={{ color: '#0c6b4f', textDecoration: 'none', fontWeight: 600 }}
          >
            +91 99622 62210
          </a>
        </p>
      </div>
    </div>
  )
}
