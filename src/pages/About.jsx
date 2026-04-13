import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import aboutImg from "../assets/about.png";
import "./About.css";

const About = () => {
  const { t } = useLanguage();

  return (
    <div className="about page-container">
      <div className="container">
        <motion.div
          className="page-header text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>
            {t('about.header.title')} <span className="text-highlight">{t('about.header.title_highlight')}</span>
          </h1>
          <p className="subtitle">
            {t('about.header.subtitle')}
          </p>
        </motion.div>

        <div className="about-intro-section">
          <div className="about-image parallax">
            <div className="card img-card-clean">
              <img src={aboutImg} alt="Data analysis representation" />
            </div>
          </div>
          <div className="about-text-lead">
            <h2>{t('about.mission.title')}</h2>
            <p>
              {t('about.mission.p1')}
            </p>
            <p>
              {t('about.mission.p2')}
            </p>
          </div>
        </div>

        <div className="about-grid-sections mt-4">
          <div className="card text-card">
            <h2>{t('about.history.title')}</h2>
            <p>
              {t('about.history.p1')}
            </p>
            <p>
              {t('about.history.p2')}
            </p>
          </div>

          <div className="card text-card">
            <h2>{t('about.funding.title')}</h2>
            <p>
              {t('about.funding.p1')}
            </p>
            <ul className="funding-list">
              <li>{t('about.funding.l1')}</li>
              <li>{t('about.funding.l2')}</li>
              <li>{t('about.funding.l3')}</li>
            </ul>
            <p className="mt-1">
              {t('about.funding.p2')}
            </p>
          </div>
        </div>

        <div className="methodology-section mt-4 mb-4 text-center">
          <h2>{t('about.methodology.title')}</h2>
          <div className="methodology-grid pt-2">
            <div className="method-box">
              <span className="step-num">01.</span>
              <h4>{t('about.methodology.step1.title')}</h4>
              <p>
                {t('about.methodology.step1.desc')}
              </p>
            </div>
            <div className="method-box">
              <span className="step-num">02.</span>
              <h4>{t('about.methodology.step2.title')}</h4>
              <p>
                {t('about.methodology.step2.desc')}
              </p>
            </div>
            <div className="method-box">
              <span className="step-num">03.</span>
              <h4>{t('about.methodology.step3.title')}</h4>
              <p>
                {t('about.methodology.step3.desc')}
              </p>
            </div>
            <div className="method-box">
              <span className="step-num">04.</span>
              <h4>{t('about.methodology.step4.title')}</h4>
              <p>
                {t('about.methodology.step4.desc')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
