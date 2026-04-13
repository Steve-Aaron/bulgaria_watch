import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faEye } from '@fortawesome/free-solid-svg-icons';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <Link to="/" className="nav-logo" onClick={closeMenu}>
          <FontAwesomeIcon icon={faEye} className="logo-icon" />
          <span className="logo-text">Bulgaria <span className="text-highlight">Watch</span></span>
          <span className="live-indicator-wrapper"><span className="live-indicator"></span></span>
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
        </div>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/about" className={`nav-links ${isActive('/about')}`} onClick={closeMenu}>
              About
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/team" className={`nav-links ${isActive('/team')}`} onClick={closeMenu}>
              Team
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className={`nav-links ${isActive('/contact')}`} onClick={closeMenu}>
              Contact
            </Link>
          </li>
          <li className="nav-item nav-btn-item">
            <Link to="/report" className="btn btn-primary" onClick={closeMenu}>
              Report Corruption
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
