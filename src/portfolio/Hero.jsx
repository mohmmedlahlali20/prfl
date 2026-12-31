import { motion } from 'framer-motion';
import { BriefcaseBusiness, Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import portrait from '../assets/portrait.webp';
import { links } from './content';

const ease = [0.22, 1, 0.36, 1];
const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
const word = {
  hidden: { y: '105%' },
  show: { y: 0, transition: { duration: 0.8, ease } },
};

export default function Hero({ t }) {
  return (
    <section id="top" className="hero">
      <div className="hero-grid wrap">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09 } } }}
        >
          <h1 aria-label="Mohammed Lahlali">
            {['Mohammed', 'Lahlali'].map((part) => (
              <span key={part} className="word-mask" aria-hidden="true">
                <motion.span variants={word}>{part}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="hero-role" variants={rise}>{t.role}</motion.p>
          <motion.p className="hero-intro" variants={rise}>{t.intro}</motion.p>
          <motion.div className="hero-actions" variants={rise}>
            <a className="button button-solid" href={`mailto:${links.email}`}>
              <Mail size={18} aria-hidden="true" />
              {t.emailMe}
            </a>
            <a className="icon-link" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GithubIcon size={20} aria-hidden="true" />
            </a>
            <a className="icon-link" href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={19} aria-hidden="true" />
            </a>
          </motion.div>
          <motion.ul className="hero-facts" variants={rise}>
            <li><MapPin size={16} aria-hidden="true" />{t.location}</li>
            <li><BriefcaseBusiness size={16} aria-hidden="true" />{t.open}</li>
          </motion.ul>
        </motion.div>

        <motion.div
          className="hero-photo"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease }}
        >
          <img src={portrait} width="792" height="800" alt={t.photoAlt} />
        </motion.div>
      </div>
    </section>
  );
}
