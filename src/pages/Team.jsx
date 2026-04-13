import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faKey } from '@fortawesome/free-solid-svg-icons';
import './Team.css';

const teamMembers = [
  {
    id: 1,
    name: "Elena M.",
    role: "Lead Investigator",
    expertise: "Public Procurement & Offshore Structures",
    bio: "Elena leads our investigation unit. With over 15 years as an investigative journalist focusing on Eastern European corruption networks, she specializes in tracing public funds routed through complex offshore shell companies back to holding entities linked to political figures."
  },
  {
    id: 2,
    name: "Dimitar K.",
    role: "Data Analyst & OSINT Specialist",
    expertise: "Network Analysis & Open Source Intelligence",
    bio: "Dimitar heads the data desk. Using advanced scraping, network analysis, and machine learning models, he maps out the undisclosed relationships between state actors and corporate entities. His background in open-source intelligence allows him to connect dots that traditional reporting often misses."
  },
  {
    id: 3,
    name: "Ivan P.",
    role: "Legal Counsel & Whistleblower Advocate",
    expertise: "Judicial Monitoring & Whistleblower Protection",
    bio: "Ivan is a human rights lawyer specializing in media freedom and whistleblower protection. He monitors judicial appointments for signs of political capture and ensures that our sources are legally protected. He provides the legal framework to ensure our reporting meets the highest standards and defends against SLAPP suits."
  }
];

const Team = () => {
  return (
    <div className="team page-container">
      <div className="container">
        <div className="page-header text-center">
          <h1>The <span className="text-highlight">Team</span></h1>
          <p className="subtitle">Experts in data, law, and journalism working to map the networks of corruption.</p>
        </div>

        <div className="team-container-exp">
          {teamMembers.map((member, index) => (
            <motion.div 
              className="card team-card-exp" 
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="team-card-header">
                <div className="avatar-placeholder-exp">{member.name.charAt(0)}</div>
                <div className="team-card-titles">
                  <h3>{member.name}</h3>
                  <p className="role text-highlight">{member.role}</p>
                </div>
              </div>

              <div className="team-card-body">
                <div className="expertise-badge">
                  <strong>Focus:</strong> {member.expertise}
                </div>
                <p className="bio-text">{member.bio}</p>
              </div>

              <div className="team-card-footer">
                <div className="member-contact-row">
                  <button className="btn btn-outline btn-sm"><FontAwesomeIcon icon={faEnvelope} /> Contact via Signal</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
