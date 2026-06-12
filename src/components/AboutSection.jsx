import './AboutSection.css';

/**
 * About section explaining the app and its purpose.
 */
export default function AboutSection() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about__grid">
          {/* Visual */}
          <div className="about__visual">
            <div className="about__visual-card">
              <div className="about__visual-qr">
                <div className="about__qr-pattern">
                  {Array.from({ length: 49 }).map((_, i) => (
                    <div
                      key={i}
                      className={`about__qr-cell ${Math.random() > 0.4 ? 'about__qr-cell--filled' : ''}`}
                    />
                  ))}
                </div>
              </div>
              <div className="about__visual-glow" aria-hidden="true" />
            </div>
          </div>

          {/* Content */}
          <div className="about__content">
            <span className="about__badge">About</span>
            <h2 className="about__title">
              Simple, Fast & <span className="about__title-accent">Beautiful</span>
            </h2>
            <p className="about__text">
              Smart QR Generator is a free, open-source tool designed to make QR code creation
              effortless. Whether you need QR codes for business cards, marketing materials,
              or personal use — we've got you covered.
            </p>
            <p className="about__text">
              Built with modern web technologies, our generator runs entirely in your browser.
              No data is sent to any server — your privacy is guaranteed.
            </p>

            <div className="about__stats">
              <div className="about__stat">
                <span className="about__stat-value">4</span>
                <span className="about__stat-label">Content Types</span>
              </div>
              <div className="about__stat">
                <span className="about__stat-value">∞</span>
                <span className="about__stat-label">QR Codes</span>
              </div>
              <div className="about__stat">
                <span className="about__stat-value">0</span>
                <span className="about__stat-label">Data Sent</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
