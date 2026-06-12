import { HiOutlineGlobeAlt, HiOutlineDocumentText, HiOutlinePhone, HiOutlineMail } from 'react-icons/hi';
import './HeroSection.css';

/**
 * Gradient hero section with headline, subtext, and animated blobs.
 */
export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      {/* Animated background blobs */}
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />
      <div className="hero__blob hero__blob--3" aria-hidden="true" />

      <div className="hero__content container">
        <span className="hero__badge animate-fade-in">✨ Free & Open Source</span>
        <h1 className="hero__title animate-fade-in">
          Generate <span className="hero__title-gradient">Beautiful QR Codes</span> Instantly
        </h1>
        <p className="hero__subtitle animate-fade-in">
          Create custom QR codes for URLs, text, phone numbers, and emails.
          Download, share, and track — all from your browser.
        </p>

        <div className="hero__features animate-fade-in">
          <div className="hero__feature-chip">
            <HiOutlineGlobeAlt size={18} />
            <span>URLs</span>
          </div>
          <div className="hero__feature-chip">
            <HiOutlineDocumentText size={18} />
            <span>Text</span>
          </div>
          <div className="hero__feature-chip">
            <HiOutlinePhone size={18} />
            <span>Phone</span>
          </div>
          <div className="hero__feature-chip">
            <HiOutlineMail size={18} />
            <span>Email</span>
          </div>
        </div>

        <a href="#generator" className="hero__cta animate-fade-in">
          Start Generating
          <span className="hero__cta-arrow">→</span>
        </a>
      </div>
    </section>
  );
}
