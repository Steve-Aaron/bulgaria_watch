import { motion } from "framer-motion";
import aboutImg from "../assets/about.png";
import "./About.css";

const About = () => {
  return (
    <div className="about page-container">
      <div className="container">
        <motion.div
          className="page-header text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>
            About Bulgaria <span className="text-highlight">Watch</span>
          </h1>
          <p className="subtitle">
            We exist to drag systemic corruption into the light.
          </p>
        </motion.div>

        <div className="about-intro-section">
          <div className="about-image parallax">
            <div className="card img-card-clean">
              <img src={aboutImg} alt="Data analysis representation" />
            </div>
          </div>
          <div className="about-text-lead">
            <h2>Our Mission</h2>
            <p>
              Bulgaria Watch was founded on the principle that daylight is the
              best disinfectant. In a landscape often clouded by oligarchic
              interests, suppressed journalism, and political impunity, we serve
              as an independent watchdog committed to transparency and
              accountability.
            </p>
            <p>
              By combining vast datasets, leaked documents, and rigorous
              on-the-ground reporting, we bypass traditional media gatekeepers.
            </p>
          </div>
        </div>

        <div className="about-grid-sections mt-4">
          <div className="card text-card">
            <h2>Our History</h2>
            <p>
              Formed in late 2023 by a coalition of investigative reporters,
              data scientists, and legal experts, Bulgaria Watch was born out of
              frustration. Traditional media outlets were increasingly subjected
              to SLAPP lawsuits and political pressure, resulting in a chilling
              effect on deep-dive corporate and government accountability
              reporting.
            </p>
            <p>
              We realized that to combat networked corruption, we needed a
              networked solution. We built parallel infrastructure to solicit
              secure tips and rapidly analyze large datasets ranging from
              property registries to public procurement databases.
            </p>
          </div>

          <div className="card text-card">
            <h2>Independence & Funding</h2>
            <p>
              Our complete editorial independence is strictly maintained through
              our funding model. We do not accept money from:
            </p>
            <ul className="funding-list">
              <li>Bulgarian political parties or affiliated foundations</li>
              <li>State subsidies or government grants</li>
              <li>Corporations actively bidding on state contracts</li>
            </ul>
            <p className="mt-1">
              We rely entirely on micro-donations from the public and
              unrestricted grants from international press freedom organizations
              (such as the IJF and open-source intelligence coalitions). This
              allows us to investigate any entity without conflict of interest.
            </p>
          </div>
        </div>

        <div className="methodology-section mt-4 mb-4 text-center">
          <h2>Methodology</h2>
          <div className="methodology-grid pt-2">
            <div className="method-box">
              <span className="step-num">01.</span>
              <h4>Data Aggregation</h4>
              <p>
                We scrape, index, and analyze publicly available state
                contracts, property registers, and corporate filings.
              </p>
            </div>
            <div className="method-box">
              <span className="step-num">02.</span>
              <h4>Secure Crowdsourcing</h4>
              <p>
                Utilizing end-to-end encrypted drops to receive anomalous tips
                from within state apparatuses.
              </p>
            </div>
            <div className="method-box">
              <span className="step-num">03.</span>
              <h4>Cross-Referencing</h4>
              <p>
                Deploying network analysis to find undisclosed connections
                between politicians and winning bidders.
              </p>
            </div>
            <div className="method-box">
              <span className="step-num">04.</span>
              <h4>Publication</h4>
              <p>
                Releasing immutable reports to the public, local, and
                international press.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
