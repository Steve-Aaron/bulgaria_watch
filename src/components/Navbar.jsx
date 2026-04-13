import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faEye, faGlobe } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const isActive = (path) => {
    const currentPath = window.location.pathname;
    // Handle both /about and /about/ formats
    if (path === '/') return currentPath === '/' || currentPath === '/index.html' ? 'active' : '';
    return currentPath.includes(path) ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="nav-left">
          <button className="lang-toggle-btn" onClick={toggleLanguage} aria-label="Toggle Language">
            <FontAwesomeIcon icon={faGlobe} />
            <span className="lang-code">{language === 'bg' ? 'EN' : 'BG'}</span>
          </button>
          
          <a href="/" className="nav-logo" onClick={closeMenu}>
            <FontAwesomeIcon icon={faEye} className="logo-icon" />
            <span className="logo-text">{t('nav.logo_text')} <span className="text-highlight">{t('nav.logo_highlight')}</span></span>
            <span className="live-indicator-wrapper"><span className="live-indicator"></span></span>
          </a>
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
        </div>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="/about/" className={`nav-links ${isActive('/about')}`} onClick={closeMenu}>
              {t('nav.about')}
            </a>
          </li>
          <li className="nav-item">
            <a href="/team/" className={`nav-links ${isActive('/team')}`} onClick={closeMenu}>
              {t('nav.team')}
            </a>
          </li>
          <li className="nav-item">
            <a href="/contact/" className={`nav-links ${isActive('/contact')}`} onClick={closeMenu}>
              {t('nav.contact')}
            </a>
          </li>
          <li className="nav-item nav-btn-item">
            <a href="/report/" className="btn btn-primary" onClick={closeMenu}>
              {t('nav.report')}
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
