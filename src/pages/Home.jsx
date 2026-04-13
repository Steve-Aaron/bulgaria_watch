import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faShieldHalved, faFileContract, faScaleBalanced, 
  faArrowRight, faDatabase, faNewspaper, faTimes, faExternalLinkAlt
} from '@fortawesome/free-solid-svg-icons';
import heroImg from '../assets/hero.png';
import './Home.css';

const Home = () => {
  const [activeModal, setActiveModal] = useState(null);

  const modalData = {
    procurement: {
      title: "Public Procurement Fraud",
      icon: faFileContract,
      description: "Public procurement remains one of the highest-risk areas for systemic corruption in Bulgaria. Our monitoring focuses on single-bidder contracts, inflated infrastructure costs, and the diversion of EU development funds into shell networks.",
      stories: [
        {
          title: "The Hemus Motorway Scandal",
          source: "Novinite / BNR",
          summary: "Investigations revealed that tens of millions of Leva allocated for the construction of the Hemus highway were siphoned out in cash via intermediary shell companies without actual construction taking place.",
          link: "https://www.novinite.com/search.php?q=Hemus+motorway"
        },
        {
          title: "EPPO Investigations into Railway Infrastructure",
          source: "Novinite",
          summary: "The European Public Prosecutor's Office (EPPO) launched widespread investigations into the National Railway Infrastructure Company regarding the misuse of EU funds in massive rail modernization contracts.",
          link: "https://www.novinite.com/search.php?q=EPPO+railway"
        },
        {
          title: "Kapitan Andreevo Border Control",
          source: "News.bg",
          summary: "Long-running disputes over private companies monopolizing the phytosanitary checks at the Kapitan Andreevo EU border crossing, revealing massive state-revenue diversion.",
          link: "https://news.bg/search?q=Капитан+Андреево+граничен+контрол"
        }
      ]
    },
    judicial: {
      title: "Judicial Overreach & Capture",
      icon: faScaleBalanced,
      description: "A compromised judiciary cannot prosecute state capture. We track cases of judicial racketeering, political interference in high-level appointments, and the deliberate stalling of key anti-corruption investigations.",
      stories: [
        {
          title: "The 'Notary' (Martin Bozhanov) Judicial Racketeering Ring",
          source: "News.bg",
          summary: "The 2024 assassination of Martin Bozhanov exposed a massive, deep-rooted racketeering operation operating straight out of the exclusive 'SS Club', where magistrates and prosecutors were allegedly bribed or blackmailed.",
          link: "https://news.bg/search?q=Мартин+Божанов+Нотариуса"
        },
        {
          title: "Dismissal and Fallout of Chief Prosecutor Ivan Geshev",
          source: "Novinite",
          summary: "The unprecedented dismissal of the Chief Prosecutor following years of civil protests accusing his office of protecting corrupt political networks and weaponizing the prosecution.",
          link: "https://www.novinite.com/search.php?q=Ivan+Geshev"
        },
        {
          title: "The 'Eight Dwarfs' Extortion Scheme",
          source: "Novinite",
          summary: "A sprawling scandal involving former investigators and magistrates allegedly using the state apparatus to seize private businesses from their rightful owners.",
          link: "https://www.novinite.com/search.php?q=Eight+Dwarfs"
        }
      ]
    },
    political: {
      title: "Political Integrity & Illicit Wealth",
      icon: faShieldHalved,
      description: "We map the undeclared wealth of politicians, tracking offshore accounts, proxy ownership of massive media conglomerates, and legislative shifts designed to favor specific oligarchic groups.",
      stories: [
        {
          title: "The Global Magnitsky Act Designations",
          source: "Novinite",
          summary: "The unprecedented U.S. Treasury sanctions against top Bulgarian political figures—including Delyan Peevski, Vladislav Goranov, and Vasil Bozhkov—for their roles in extensive public corruption networks.",
          link: "https://www.novinite.com/search.php?q=Magnitsky"
        },
        {
          title: "Abolition of the Anti-Corruption Commission",
          source: "News.bg",
          summary: "The controversial parliamentary maneuvers leading to the continuous restructuring and eventual closures of specialized anti-corruption and judicial bodies amidst political deadlock.",
          link: "https://news.bg/search?q=КПКОНПИ+закриване"
        },
        {
          title: "Political Proxy Funding",
          source: "News.bg",
          summary: "Ongoing investigations into 'party treasurers' and anonymous donations bypassing standard campaign finance rules ahead of consecutive snap elections.",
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
                <h3 className="modal-sub-header">Tracked Real-World Investigations</h3>
                <div className="modal-stories">
                  {currentModal.stories.map((story, i) => (
                    <div className="modal-story-card" key={i}>
                      <h4>{story.title}</h4>
                      <p>{story.summary}</p>
                      <a href={story.link} target="_blank" rel="noreferrer" className="story-link">
                        Read coverage on {story.source} <FontAwesomeIcon icon={faExternalLinkAlt} />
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
              <span className="live-indicator"></span> System Active: Monitoring
            </div>
            <h1 className="hero-title">Watching The <span className="text-highlight">Watchers.</span></h1>
            <p className="hero-subtitle">
              We investigate, monitor, and crowdsource information to expose corruption across Bulgaria. Transparency is our weapon.
            </p>
            <div className="hero-actions">
              <Link to="/report" className="btn btn-primary">Report Corruption <FontAwesomeIcon icon={faArrowRight} /></Link>
              <Link to="/about" className="btn btn-outline">Our Methodology</Link>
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
            <h2>Core Areas of <span className="text-highlight">Investigation</span></h2>
            <p>We focus on critical sectors where corruption thrives in the shadows. <strong>Click an area to view context and real news coverage.</strong></p>
          </div>
          
          <div className="grid-3">
            <motion.div className="card feature-card clickable-card" whileHover={{ y: -10, borderColor: 'var(--accent-red)' }} onClick={() => setActiveModal('procurement')}>
              <div className="card-icon"><FontAwesomeIcon icon={faFileContract} /></div>
              <h3>Public Procurement</h3>
              <p>Monitoring state contracts, identifying rigged bids, and exposing conflicts of interest.</p>
              <span className="view-more">View Evidence <FontAwesomeIcon icon={faArrowRight} /></span>
            </motion.div>
            
            <motion.div className="card feature-card clickable-card" whileHover={{ y: -10, borderColor: 'var(--accent-red)' }} onClick={() => setActiveModal('judicial')}>
              <div className="card-icon"><FontAwesomeIcon icon={faScaleBalanced} /></div>
              <h3>Judicial Overreach</h3>
              <p>Tracking judicial rulings and exposing political interference in the legal system.</p>
              <span className="view-more">View Evidence <FontAwesomeIcon icon={faArrowRight} /></span>
            </motion.div>

            <motion.div className="card feature-card clickable-card" whileHover={{ y: -10, borderColor: 'var(--accent-red)' }} onClick={() => setActiveModal('political')}>
              <div className="card-icon"><FontAwesomeIcon icon={faShieldHalved} /></div>
              <h3>Political Integrity</h3>
              <p>Cross-referencing declared assets with actual wealth and undocumented lobbying.</p>
              <span className="view-more">View Evidence <FontAwesomeIcon icon={faArrowRight} /></span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Major 2026 Press Impact */}
      <section className="section border-y">
        <div className="container">
          <div className="section-header text-center">
            <h2>The Need for <span className="text-highlight">Transparency</span></h2>
            <p>Recent events highlighting the massive, systemic challenges Bulgaria faces today.</p>
          </div>
          
          <div className="press-grid">
            <div className="press-item">
               <FontAwesomeIcon icon={faNewspaper} className="press-icon" />
               <p className="press-quote">"Coordinated Bulgarian Facebook network amplifies fabricated for-profit political content."</p>
               <div className="press-source"><a href="https://dfrlab.org/2026/03/09/coordinated-bulgarian-facebook-network-amplifies-fabricated-for-profit-political-content/" target="_blank" rel="noreferrer">— DFRLab, March 2026</a></div>
            </div>
            <div className="press-item">
               <FontAwesomeIcon icon={faNewspaper} className="press-icon" />
               <p className="press-quote">"Anti-Corruption Commission abolished: Parliament transfers powers amid political turmoil and mass protests."</p>
               <div className="press-source">— Domestic Transparency Report, January 2026</div>
            </div>
            <div className="press-item">
               <FontAwesomeIcon icon={faNewspaper} className="press-icon" />
               <p className="press-quote">"Bulgaria hits record-low CPI score. The lack of decisive action against kleptocratic networks and institutional instability continues to drag the country down."</p>
               <div className="press-source">— Corruption Perception Index 2025, Transparency Int., Feb 2026</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. "How We Work" Teaser */}
      <section className="section section-dark text-center border-y">
        <div className="container max-w-800">
          <h2><FontAwesomeIcon icon={faDatabase} /> How We <span className="text-highlight">Work</span></h2>
          <p className="mt-2 text-lg">
            We don't rely on press releases. We write custom scrapers to download state records, run network association algorithms, and crowdsource encrypted tips from insiders. It is a systematic, data-driven approach to accountability.
          </p>
          <Link to="/about" className="btn btn-outline mt-2">Read Our Full Methodology</Link>
        </div>
      </section>

      {/* 5. Newsletter Subscription */}
      <section className="section bg-tertiary">
        <div className="container">
          <div className="newsletter-box card">
            <div className="nl-text">
              <h2>Stay <span className="text-highlight">Informed</span></h2>
              <p>Get our investigations directly to your inbox when we publish. We use privacy-respecting delivery—no tracking pixels, no sold data.</p>
            </div>
            <form className="nl-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" className="form-control" />
              <button className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
      </section>

      {/* 6. Secure Call to Action (Report) */}
      <section className="section cta-section border-t">
        <div className="container text-center">
          <h2>Have <span className="text-highlight">Information?</span></h2>
          <p>Your identity will be protected. We use secure channels to process anonymous tips.</p>
          <Link to="/report" className="btn btn-primary btn-lg mt-2">Submit Secure Report</Link>
        </div>
      </section>
      
    </div>
  );
};

export default Home;
