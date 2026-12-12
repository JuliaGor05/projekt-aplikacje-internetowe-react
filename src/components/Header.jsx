import { useState } from 'react';

export default function Header({ isDark, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-container">
        <a href="#hero" className="logo">
          Alt<span>FCztery</span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li><a href="#hero" className="nav-link" onClick={handleLinkClick}>Start</a></li>
            <li><a href="#games" className="nav-link" onClick={handleLinkClick}>Gry</a></li>
            <li><a href="#gallery" className="nav-link" onClick={handleLinkClick}>Galeria</a></li>
            <li><a href="#faq" className="nav-link" onClick={handleLinkClick}>FAQ</a></li>
            <li><a href="#contact" className="nav-link" onClick={handleLinkClick}>Kontakt</a></li>
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn-icon"
            onClick={onToggleTheme}
            aria-label="Przełącz motyw"
            title="Zmień motyw"
          >
            {isDark ? '☀️' : '🌙'}
          </button>

          <button
            type="button"
            className="btn-hamburger"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Otwórz menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
}