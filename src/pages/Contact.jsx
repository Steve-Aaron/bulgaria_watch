import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact page-container">
      <div className="container">
        <div className="page-header text-center">
          <h1>General <span className="text-highlight">Contact</span></h1>
          <p className="subtitle">For press inquiries, partnerships, and general messages.</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <div className="warning-banner" style={{ display: 'flex', gap: '1rem', padding: '1rem', backgroundColor: 'rgba(255, 51, 68, 0.1)', borderLeft: '3px solid var(--accent-red)', marginBottom: '2rem' }}>
              <FontAwesomeIcon icon={faTriangleExclamation} style={{ color: 'var(--accent-red)', fontSize: '1.5rem' }} />
              <div>
                <strong style={{ display: 'block', marginBottom: '0.2rem', color: 'var(--accent-red)' }}>Warning: Security Notice</strong>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>Do not use this form to submit sensitive tips or documents. For secure reporting, please use our dedicated <a href="/report" className="text-highlight" style={{textDecoration: 'underline'}}>Secure Report</a> portal.</p>
              </div>
            </div>

            <p>
              This channel is for public relations, media requests, and general questions about our methodology or funding. 
            </p>

            <div className="secure-channels mt-2">
              <div className="channel-box">
                <FontAwesomeIcon icon={faEnvelope} className="channel-icon" />
                <div>
                  <strong>Direct Email</strong>
                  <p>press@bulgariawatch.org</p>
                </div>
              </div>
              <div className="channel-box">
                <FontAwesomeIcon icon={faPhone} className="channel-icon" />
                <div>
                  <strong>Signal / WhatsApp</strong>
                  <p>+359 XX XXX XXXX</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card form-card">
            <h2>Send a Message</h2>
            <form onSubmit={e => e.preventDefault()}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" placeholder="Your name (or organization)" />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="Your email address" />
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input type="text" className="form-control" placeholder="Inquiry subject" />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="6" placeholder="How can we help you?"></textarea>
              </div>
              <button className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
