import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { useLanguage } from '../context/LanguageContext';
import './Team.css';

const Team = () => {
  const { t } = useLanguage();

  const teamMembers = [
    {
      id: 1,
      name: "Elena M.",
      role: t('team.members.elena.role'),
      expertise: t('team.members.elena.expertise'),
      bio: t('team.members.elena.bio'),
      key: 'elena'
    },
    {
      id: 2,
      name: "Dimitar K.",
      role: t('team.members.dimitar.role'),
      expertise: t('team.members.dimitar.expertise'),
      bio: t('team.members.dimitar.bio'),
      key: 'dimitar'
    },
    {
      id: 3,
      name: "Ivan P.",
      role: t('team.members.ivan.role'),
      expertise: t('team.members.ivan.expertise'),
      bio: t('team.members.ivan.bio'),
      key: 'ivan'
    }
  ];

  return (
    <div className="team page-container">
      <div className="container">
        <div className="page-header text-center">
          <h1>{t('nav.logo_text')} <span className="text-highlight">{t('team.header.title')}</span></h1>
          <p className="subtitle">{t('team.header.subtitle')}</p>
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
                  <strong>{t('team.focus')}</strong> {member.expertise}
                </div>
                <p className="bio-text">{member.bio}</p>
              </div>

              <div className="team-card-footer">
                <div className="member-contact-row">
                  <button className="btn btn-outline btn-sm"><FontAwesomeIcon icon={faEnvelope} /> {t('team.contact')}</button>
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
