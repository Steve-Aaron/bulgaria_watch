import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLock, faUserSecret } from '@fortawesome/free-solid-svg-icons';
import './Report.css';

const Report = () => {
  return (
    <div className="report page-container">
      <div className="container">
        <div className="page-header text-center">
          <h1><FontAwesomeIcon icon={faLock} className="text-highlight"/> Secure <span className="text-highlight">Report</span></h1>
          <p className="subtitle">Submit evidence of corruption safely and anonymously.</p>
        </div>

        <div className="report-grid">
          <div className="report-info">
            <motion.div className="card tech-card" whileHover={{ scale: 1.02 }}>
              <h3><FontAwesomeIcon icon={faUserSecret} /> Operational Security Guide</h3>
              <p>We take your safety seriously. Follow these instructions carefully to submit evidence without compromising your identity:</p>
              
              <div className="step-block mt-2">
                <div className="step-number">1</div>
                <div>
                  <h4>Install the Tor Browser</h4>
                  <p>Never use your everyday browser or a work internet connection. Download the <strong>Tor Browser</strong>. This routes your traffic through multiple encrypted nodes, masking your IP address entirely.</p>
                </div>
              </div>

              <div className="step-block">
                <div className="step-number">2</div>
                <div>
                  <h4>Create an Anonymous Email</h4>
                  <p>Using the Tor Browser, navigate to <strong>proton.me</strong> and create a free, burner email account. Do not use your real name, birth date, or a familiar username. Do not link it to a recovery phone number or alternate email.</p>
                </div>
              </div>

              <div className="step-block">
                <div className="step-number">3</div>
                <div>
                  <h4>Strip Metadata from Files</h4>
                  <p>Before uploading documents or images, you must remove EXIF metadata that records the device used, GPS location, and author. Use tools like <em>ExifCleaner</em>.</p>
                </div>
              </div>

              <div className="step-block">
                <div className="step-number">4</div>
                <div>
                  <h4>Submit the Report</h4>
                  <p>Ensure you are continuing to use the Tor Browser. Fill out the form provided here, using your anonymous ProtonMail address if you wish to allow two-way communication.</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="report-form-wrapper card">
            <h2>Secure Submission Portal</h2>
            <form className="report-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label className="form-label">Anonymous Email (Optional for replies)</label>
                <input type="text" className="form-control" placeholder="e.g. secure_alias@proton.me" />
              </div>

              <div className="form-group">
                <label className="form-label">Title / Subject</label>
                <input type="text" className="form-control" placeholder="Brief description of the leak" />
              </div>
              
              <div className="form-group">
                <label className="form-label">Sector</label>
                <select className="form-control">
                  <option>Public Procurement</option>
                  <option>Judiciary</option>
                  <option>Energy Sector</option>
                  <option>Healthcare</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Message / Details</label>
                <textarea className="form-control" rows="8" placeholder="Write details here..."></textarea>
              </div>

              <div className="form-group">
                <label className="form-label">Evidence Upload</label>
                <input type="file" className="form-control" style={{ paddingTop: '0.8rem' }} multiple />
                <small style={{ color: 'var(--text-muted)' }}>* Ensure metadata is stripped before uploading files.</small>
              </div>

              <button type="submit" className="btn btn-primary upload-btn"><FontAwesomeIcon icon={faLock} /> Transmit Securely</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
