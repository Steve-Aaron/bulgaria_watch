import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faInstagram, faTiktok } from '@fortawesome/free-brands-svg-icons';
import { faEye } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <FontAwesomeIcon icon={faEye} /> {t('nav.logo_text')} <span className="text-highlight">{t('nav.logo_highlight')}</span>
            </Link>
            <p className="footer-desc">
              {t('footer.desc')}
            </p>
            <div className="social-links">
              <a href="https://www.facebook.com/bulgariawatch/" className="social-link" aria-label="Facebook" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faFacebook} /></a>
              <a href="https://www.instagram.com/bulgaria_watch/" className="social-link" aria-label="Instagram" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faInstagram} /></a>
              <a href="http://tiktok.com/@bulgariawatch" className="social-link" aria-label="TikTok" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faTiktok} /></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">{t('footer.platform')}</h4>
            <ul className="footer-links">
              <li><Link to="/">{t('footer.home')}</Link></li>
              <li><Link to="/about">{t('footer.about')}</Link></li>
              <li><Link to="/team">{t('footer.team')}</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">{t('footer.action')}</h4>
            <ul className="footer-links">
              <li><Link to="/report" className="text-highlight">{t('footer.report')}</Link></li>
              <li><Link to="/contact">{t('footer.contact')}</Link></li>
              <li><Link to="/privacy">{t('footer.privacy')}</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {t('nav.logo_text')} {t('nav.logo_highlight')}. {t('footer.rights')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
