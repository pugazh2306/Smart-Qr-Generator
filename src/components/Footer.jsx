import { HiOutlineHeart } from 'react-icons/hi';
import './Footer.css';

/**
 * Application footer with links and copyright.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer__glow" aria-hidden="true" />

      <div className="container">
        <div className="footer__inner">
          {/* Brand */}
          <div className="footer__brand">
            <a href="#" className="footer__logo">
              <span className="footer__logo-icon">⬡</span>
              <span className="footer__logo-text">
                Smart<span className="footer__logo-accent">QR</span>
              </span>
            </a>
            <p className="footer__tagline">
              Create beautiful QR codes instantly — free and open source.
            </p>
          </div>

          {/* Links */}
          <div className="footer__links">
            <div className="footer__link-group">
              <h4 className="footer__link-title">Navigate</h4>
              <a href="#hero" className="footer__link">Home</a>
              <a href="#generator" className="footer__link">Generator</a>
              <a href="#features" className="footer__link">Features</a>
              <a href="#about" className="footer__link">About</a>
            </div>

            <div className="footer__link-group">
              <h4 className="footer__link-title">Content Types</h4>
              <span className="footer__link">Website URL</span>
              <span className="footer__link">Plain Text</span>
              <span className="footer__link">Phone Number</span>
              <span className="footer__link">Email Address</span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {currentYear} Smart QR Generator. All rights reserved.
          </p>
          <p className="footer__made-with">
            Made with <HiOutlineHeart size={14} className="footer__heart" /> using React
          </p>
        </div>
      </div>
    </footer>
  );
}
