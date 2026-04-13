import { useLanguage } from '../context/LanguageContext';

const Privacy = () => {
  const { t } = useLanguage();

  return (
    <div className="page-container">
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="page-header text-center">
          <h1>{t('privacy.header.title')} <span className="text-highlight">{t('privacy.header.title_highlight')}</span></h1>
          <p className="subtitle">{t('privacy.header.subtitle')}</p>
        </div>

        <div className="card" style={{ padding: '3rem' }}>
          <h2>{t('privacy.section1.title')}</h2>
          <p>
            {t('privacy.section1.desc')}
          </p>

          <h2>{t('privacy.section2.title')}</h2>
          <p>
            {t('privacy.section2.desc')}
          </p>

          <h2>{t('privacy.section3.title')}</h2>
          <p>
            {t('privacy.section3.desc')}
          </p>

          <h2>{t('privacy.section4.title')}</h2>
          <p>
            {t('privacy.section4.desc')}
          </p>

          <p style={{ marginTop: '3rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {t('privacy.updated')}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
