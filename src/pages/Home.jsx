import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faShieldHalved, faFileContract, faScaleBalanced, 
  faArrowRight, faDatabase, faNewspaper, faTimes, faExternalLinkAlt
} from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import { useForm, ValidationError } from '@formspree/react';
import heroImg from '../assets/hero.png';
import './Home.css';

const Home = () => {
  const [activeModal, setActiveModal] = useState(null);
  const { t } = useLanguage();
  const [newsletterState, handleNewsletterSubmit] = useForm("xojyqjwz");

  const modalData = {
    procurement: {
      title: t('home.modals.procurement.title'),
      icon: faFileContract,
      description: t('home.modals.procurement.description'),
      stories: [
        {
          title: t('home.stories.hemus.title'),
          source: "Novinite / BNR",
          summary: t('home.stories.hemus.summary'),
          link: "https://www.novinite.com/search.php?q=Hemus+motorway"
        },
        {
          title: t('home.stories.eppo.title'),
          source: "Novinite",
          summary: t('home.stories.eppo.summary'),
          link: "https://www.novinite.com/search.php?q=EPPO+railway"
        },
        {
          title: t('home.stories.kapitan.title'),
          source: "News.bg",
          summary: t('home.stories.kapitan.summary'),
          link: "https://news.bg/search?q=Капитан+Андреево+граничен+контрол"
        }
      ]
    },
    judicial: {
      title: t('home.modals.judicial.title'),
      icon: faScaleBalanced,
      description: t('home.modals.judicial.description'),
      stories: [
        {
          title: t('home.stories.notary.title'),
          source: "News.bg",
          summary: t('home.stories.notary.summary'),
          link: "https://news.bg/search?q=Мартин+Божанов+Нотариуса"
        },
        {
          title: t('home.stories.geshev.title'),
          source: "Novinite",
          summary: t('home.stories.geshev.summary'),
          link: "https://www.novinite.com/search.php?q=Ivan+Geshev"
        },
        {
          title: t('home.stories.dwarfs.title'),
          source: "Novinite",
          summary: t('home.stories.dwarfs.summary'),
          link: "https://www.novinite.com/search.php?q=Eight+Dwarfs"
        }
      ]
    },
    political: {
      title: t('home.modals.political.title'),
      icon: faShieldHalved,
      description: t('home.modals.political.description'),
      stories: [
        {
          title: t('home.stories.magnitsky.title'),
          source: "Novinite",
          summary: t('home.stories.magnitsky.summary'),
          link: "https://www.novinite.com/search.php?q=Magnitsky"
        },
        {
          title: t('home.stories.commission.title'),
          source: "News.bg",
          summary: t('home.stories.commission.summary'),
          link: "https://news.bg/search?q=КПКОНПИ+закриване"
        },
        {
          title: t('home.stories.funding.title'),
          source: "News.bg",
          summary: t('home.stories.funding.summary'),
          link: "https://news.bg/search?q=политически+спонсори+корупция"
        }
      ]
    }
  };

  const currentModal = activeModal ? modalData[activeModal] : null;

  return (
    <div className="home">
      {/* Interstitial Modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModal(null)}
          >
            <motion.div 
              className="modal-content card"
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setActiveModal(null)}>
                <FontAwesomeIcon icon={faTimes} />
              </button>
              
              <div className="modal-header">
                <FontAwesomeIcon icon={currentModal.icon} className="modal-icon" />
                <h2>{currentModal.title}</h2>
              </div>
              
              <p className="modal-description">{currentModal.description}</p>
              
              <div className="modal-body">
                <h3 className="modal-sub-header">{t(`home.modals.${activeModal}.sub_header`)}</h3>
                <div className="modal-stories">
                  {currentModal.stories.map((story, i) => (
                    <div className="modal-story-card" key={i}>
                      <h4>{story.title}</h4>
                      <p>{story.summary}</p>
                      <a href={story.link} target="_blank" rel="noreferrer" className="story-link">
                        {t(`home.modals.${activeModal}.read_coverage`)} {story.source} <FontAwesomeIcon icon={faExternalLinkAlt} />
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Hero Section */}
      <section className="hero tech-bg">
        <div className="container hero-container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="status-badge">
              <span className="live-indicator"></span> {t('home.hero.status')}
            </div>
            <h1 className="hero-title">{t('home.hero.title')} <span className="text-highlight">{t('home.hero.title_highlight')}</span></h1>
            <p className="hero-subtitle">
              {t('home.hero.subtitle')}
            </p>
            <div className="hero-actions">
              <Link to="/report" className="btn btn-primary">{t('home.hero.report_btn')} <FontAwesomeIcon icon={faArrowRight} /></Link>
              <Link to="/about" className="btn btn-outline">{t('home.hero.method_btn')}</Link>
            </div>
          </motion.div>
          <motion.div 
            className="hero-image-wrapper"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="image-scanline"></div>
            <img src={heroImg} alt="Abstract monitoring eye" className="hero-img" />
          </motion.div>
        </div>
      </section>

      {/* 2. Areas of Investigation (Now Clickable) */}
      <section className="section bg-tertiary">
        <div className="container">
          <div className="section-header text-center">
            <h2>{t('home.investigation.title')} <span className="text-highlight">{t('home.investigation.title_highlight')}</span></h2>
            <p dangerouslySetInnerHTML={{ __html: t('home.investigation.subtitle') }}></p>
          </div>
          
          <div className="grid-3">
            <motion.div className="card feature-card clickable-card" whileHover={{ y: -10, borderColor: 'var(--accent-red)' }} onClick={() => setActiveModal('procurement')}>
              <div className="card-icon"><FontAwesomeIcon icon={faFileContract} /></div>
              <h3>{t('home.investigation.procurement.title')}</h3>
              <p>{t('home.investigation.procurement.desc')}</p>
              <span className="view-more">{t('home.investigation.procurement.view_more')} <FontAwesomeIcon icon={faArrowRight} /></span>
            </motion.div>
            
            <motion.div className="card feature-card clickable-card" whileHover={{ y: -10, borderColor: 'var(--accent-red)' }} onClick={() => setActiveModal('judicial')}>
              <div className="card-icon"><FontAwesomeIcon icon={faScaleBalanced} /></div>
              <h3>{t('home.investigation.judicial.title')}</h3>
              <p>{t('home.investigation.judicial.desc')}</p>
              <span className="view-more">{t('home.investigation.judicial.view_more')} <FontAwesomeIcon icon={faArrowRight} /></span>
            </motion.div>

            <motion.div className="card feature-card clickable-card" whileHover={{ y: -10, borderColor: 'var(--accent-red)' }} onClick={() => setActiveModal('political')}>
              <div className="card-icon"><FontAwesomeIcon icon={faShieldHalved} /></div>
              <h3>{t('home.investigation.political.title')}</h3>
              <p>{t('home.investigation.political.desc')}</p>
              <span className="view-more">{t('home.investigation.political.view_more')} <FontAwesomeIcon icon={faArrowRight} /></span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Major 2026 Press Impact */}
      <section className="section border-y">
        <div className="container">
          <div className="section-header text-center">
            <h2>{t('home.transparency.title')} <span className="text-highlight">{t('home.transparency.title_highlight')}</span></h2>
            <p>{t('home.transparency.subtitle')}</p>
          </div>
          
          <div className="press-grid">
            {t('home.press').map((press, i) => (
              <div className="press-item" key={i}>
                <FontAwesomeIcon icon={faNewspaper} className="press-icon" />
                <p className="press-quote">{press.quote}</p>
                <div className="press-source">{press.source}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "How We Work" Teaser */}
      <section className="section section-dark text-center border-y">
        <div className="container max-w-800">
          <h2><FontAwesomeIcon icon={faDatabase} /> {t('home.method_teaser.title')} <span className="text-highlight">{t('home.method_teaser.title_highlight')}</span></h2>
          <p className="mt-2 text-lg">
            {t('home.method_teaser.desc')}
          </p>
          <Link to="/about" className="btn btn-outline mt-2">{t('home.method_teaser.btn')}</Link>
        </div>
      </section>

      {/* 5. Newsletter Subscription */}
      <section className="section bg-tertiary">
        <div className="container">
          <div className="newsletter-box card">
            <div className="nl-text">
              <h2>{t('home.newsletter.title')} <span className="text-highlight">{t('home.newsletter.title_highlight')}</span></h2>
              <p>{t('home.newsletter.desc')}</p>
            </div>
            {newsletterState.succeeded ? (
              <div className="success-message">
                <p className="text-highlight">✓ {t('footer.rights').includes('права') ? 'Благодарим ви за абонамента!' : 'Thanks for joining!'}</p>
              </div>
            ) : (
              <form className="nl-form" onSubmit={handleNewsletterSubmit}>
                <input 
                  type="email" 
                  name="email"
                  placeholder={t('home.newsletter.placeholder')} 
                  className="form-control" 
                  required
                />
                <button type="submit" disabled={newsletterState.submitting} className="btn btn-primary">
                  {newsletterState.submitting ? '...' : t('home.newsletter.btn')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. Secure Call to Action (Report) */}
      <section className="section cta-section border-t">
        <div className="container text-center">
          <h2>{t('home.cta.title')} <span className="text-highlight">{t('home.cta.title_highlight')}</span></h2>
          <p>{t('home.cta.desc')}</p>
          <Link to="/report" className="btn btn-primary btn-lg mt-2">{t('home.cta.btn')}</Link>
        </div>
      </section>
      
    </div>
  );
};

export default Home;
