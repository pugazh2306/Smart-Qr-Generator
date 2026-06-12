import { HiSun, HiMoon } from 'react-icons/hi';
import './Header.css';

/**
 * Top navigation bar with logo, nav links, and dark mode toggle.
 */
export default function Header({ isDark, toggleTheme }) {
  return (
    <header className="header" id="header">
      <div className="header__inner container">
        {/* Logo */}
        <a href="#" className="header__logo" id="header-logo">
          <span className="header__logo-icon">⬡</span>
          <span className="header__logo-text">
            Smart<span className="header__logo-accent">QR</span>
          </span>
        </a>

        {/* Navigation */}
        <nav className="header__nav" id="header-nav" aria-label="Main navigation">
          <a href="#generator" className="header__link">Generator</a>
          <a href="#features" className="header__link">Features</a>
          <a href="#about" className="header__link">About</a>
        </nav>

        {/* Theme Toggle */}
        <button
          className="header__theme-toggle"
          id="theme-toggle"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          <span className="header__theme-icon">
            {isDark ? <HiSun size={20} /> : <HiMoon size={20} />}
          </span>
        </button>
      </div>
    </header>
  );
}
