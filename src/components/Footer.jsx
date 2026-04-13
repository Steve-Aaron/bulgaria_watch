import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { faEye } from '@fortawesome/free-solid-svg-icons';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo">
              <FontAwesomeIcon icon={faEye} /> Bulgaria <span className="text-highlight">Watch</span>
            </Link>
            <p className="footer-desc">
              Independent. Investigative. Watching the watchers. We monitor and expose corruption to bring transparency to Bulgaria.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Twitter"><FontAwesomeIcon icon={faTwitter} /></a>
              <a href="#" className="social-link" aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedin} /></a>
              <a href="#" className="social-link" aria-label="GitHub"><FontAwesomeIcon icon={faGithub} /></a>
            </div>
          </div>
          
          <div className="footer-col">
            <h4 className="footer-title">Platform</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/team">Our Team</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Action</h4>
            <ul className="footer-links">
              <li><Link to="/report" className="text-highlight">Report Corruption</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy">Privacy & Cookies</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Bulgaria Watch. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
