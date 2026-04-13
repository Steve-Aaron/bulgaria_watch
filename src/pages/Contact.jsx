import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faTriangleExclamation } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useForm, ValidationError } from '@formspree/react';
import './Contact.css';

const Contact = () => {
  const { t } = useLanguage();
  const [state, handleSubmit] = useForm("xojyqjwz");

  return (
    <div className="contact page-container">
      <div className="container">
        <div className="page-header text-center">
          <h1>{t('contact.header.title')} <span className="text-highlight">{t('contact.header.title_highlight')}</span></h1>
          <p className="subtitle">{t('contact.header.subtitle')}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h2>{t('contact.info.title')}</h2>
            <div className="warning-banner" style={{ display: 'flex', gap: '1rem', padding: '1rem', backgroundColor: 'rgba(255, 51, 68, 0.1)', borderLeft: '3px solid var(--accent-red)', marginBottom: '2rem' }}>
              <FontAwesomeIcon icon={faTriangleExclamation} style={{ color: 'var(--accent-red)', fontSize: '1.5rem' }} />
              <div>
                <strong style={{ display: 'block', marginBottom: '0.2rem', color: 'var(--accent-red)' }}>{t('contact.info.warning_title')}</strong>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>{t('contact.info.warning_desc')} <a href="/report" className="text-highlight" style={{textDecoration: 'underline'}}>{t('contact.info.warning_link')}</a> portal.</p>
              </div>
            </div>

            <p>
              {t('contact.info.desc')}
            </p>

            <div className="secure-channels mt-2">
              <div className="channel-box">
                <FontAwesomeIcon icon={faEnvelope} className="channel-icon" />
                <div>
                  <strong>{t('contact.info.email')}</strong>
                  <p>press@bulgariawatch.org</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card form-card">
            <h2>{t('contact.form.title')}</h2>
            {state.succeeded ? (
              <div className="success-message text-center" style={{ padding: '2rem' }}>
                <p className="text-highlight" style={{ fontSize: '1.2rem' }}>✓ {t('footer.rights').includes('права') ? 'Вашето съобщение беше изпратено!' : 'Your message has been sent!'}</p>
                <p>{t('footer.rights').includes('права') ? 'Ще се свържем с вас скоро.' : 'We will get back to you soon.'}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">{t('contact.form.name')}</label>
                  <input type="text" name="name" className="form-control" placeholder={t('contact.form.name_placeholder')} required />
                </div>
                <div className="form-group">
                  <label className="form-label">{t('contact.form.email')}</label>
                  <input type="email" name="email" className="form-control" placeholder={t('contact.form.email_placeholder')} required />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>
                <div className="form-group">
                  <label className="form-label">{t('contact.form.subject')}</label>
                  <input type="text" name="subject" className="form-control" placeholder={t('contact.form.subject_placeholder')} required />
                </div>
                <div className="form-group">
                  <label className="form-label">{t('contact.form.message')}</label>
                  <textarea name="message" className="form-control" rows="6" placeholder={t('contact.form.message_placeholder')} required></textarea>
                  <ValidationError prefix="Message" field="message" errors={state.errors} />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={state.submitting}>
                  {state.submitting ? '...' : t('contact.form.submit')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
