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
            <a href="/" className="footer-logo">
              <FontAwesomeIcon icon={faEye} /> {t('nav.logo_text')} <span className="text-highlight">{t('nav.logo_highlight')}</span>
            </a>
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
              <li><a href="/">{t('footer.home')}</a></li>
              <li><a href="/about/">{t('footer.about')}</a></li>
              <li><a href="/team/">{t('footer.team')}</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">{t('footer.action')}</h4>
            <ul className="footer-links">
              <li><a href="/report/" className="text-highlight">{t('footer.report')}</a></li>
              <li><a href="/contact/">{t('footer.contact')}</a></li>
              <li><a href="/privacy/">{t('footer.privacy')}</a></li>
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
