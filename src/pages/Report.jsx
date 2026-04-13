import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLock, faUserSecret } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useForm, ValidationError } from '@formspree/react';
import './Report.css';

const Report = () => {
  const { t } = useLanguage();
  const [state, handleSubmit] = useForm("xojyqjwz");

  return (
    <div className="report page-container">
      <div className="container">
        <div className="page-header text-center">
          <h1><FontAwesomeIcon icon={faLock} className="text-highlight"/> {t('report.header.title')} <span className="text-highlight">{t('report.header.title_highlight')}</span></h1>
          <p className="subtitle">{t('report.header.subtitle')}</p>
        </div>

        <div className="report-grid">
          <div className="report-info">
            <motion.div className="card tech-card" whileHover={{ scale: 1.02 }}>
              <h3><FontAwesomeIcon icon={faUserSecret} /> {t('report.security_guide.title')}</h3>
              <p>{t('report.security_guide.desc')}</p>
              
              <div className="step-block mt-2">
                <div className="step-number">1</div>
                <div>
                  <h4>{t('report.security_guide.step1.title')}</h4>
                  <p>{t('report.security_guide.step1.desc')}</p>
                </div>
              </div>

              <div className="step-block">
                <div className="step-number">2</div>
                <div>
                  <h4>{t('report.security_guide.step2.title')}</h4>
                  <p>{t('report.security_guide.step2.desc')}</p>
                </div>
              </div>

              <div className="step-block">
                <div className="step-number">3</div>
                <div>
                  <h4>{t('report.security_guide.step3.title')}</h4>
                  <p>{t('report.security_guide.step3.desc')}</p>
                </div>
              </div>

              <div className="step-block">
                <div className="step-number">4</div>
                <div>
                  <h4>{t('report.security_guide.step4.title')}</h4>
                  <p>{t('report.security_guide.step4.desc')}</p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="report-form-wrapper card">
            <h2>{t('report.form.title')}</h2>
            {state.succeeded ? (
              <div className="success-message text-center" style={{ padding: '3rem' }}>
                <FontAwesomeIcon icon={faLock} className="text-highlight" style={{ fontSize: '3rem', marginBottom: '1.5rem' }} />
                <p className="text-highlight" style={{ fontSize: '1.2rem' }}>{t('footer.rights').includes('права') ? 'Вашият доклад е предаден защитено!' : 'Your report has been transmitted securely!'}</p>
                <p>{t('footer.rights').includes('права') ? 'Екипът ни ще прегледа предоставената информация.' : 'Our team will review the information provided.'}</p>
              </div>
            ) : (
              <form className="report-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">{t('report.form.email')}</label>
                  <input type="text" name="email" className="form-control" placeholder={t('report.form.email_placeholder')} />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>

                <div className="form-group">
                  <label className="form-label">{t('report.form.subject')}</label>
                  <input type="text" name="subject" className="form-control" placeholder={t('report.form.subject_placeholder')} required />
                </div>
                
                <div className="form-group">
                  <label className="form-label">{t('report.form.sector')}</label>
                  <select name="sector" className="form-control">
                    <option value="procurement">{t('report.form.sectors.procurement')}</option>
                    <option value="judiciary">{t('report.form.sectors.judiciary')}</option>
                    <option value="energy">{t('report.form.sectors.energy')}</option>
                    <option value="healthcare">{t('report.form.sectors.healthcare')}</option>
                    <option value="other">{t('report.form.sectors.other')}</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">{t('report.form.message')}</label>
                  <textarea name="message" className="form-control" rows="8" placeholder={t('report.form.message_placeholder')} required></textarea>
                  <ValidationError prefix="Message" field="message" errors={state.errors} />
                </div>

                <div className="form-group">
                  <label className="form-label">{t('report.form.upload')}</label>
                  <input type="file" className="form-control" style={{ paddingTop: '0.8rem' }} multiple />
                  <small style={{ color: 'var(--text-muted)' }}>{t('report.form.metadata_note')}</small>
                </div>

                <button type="submit" className="btn btn-primary upload-btn" disabled={state.submitting}>
                  <FontAwesomeIcon icon={faLock} /> {state.submitting ? '...' : t('report.form.submit')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
