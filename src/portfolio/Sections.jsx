import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  Check,
  Copy,
  Database,
  FlaskConical,
  GraduationCap,
  MonitorSmartphone,
  Radio,
  Server,
  Users,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { certificates, links } from './content';
import Pipeline from './Pipeline';
import optimaEditor from '../assets/optimacv-editor.webp';

const skillIcons = [Server, Database, Radio, MonitorSmartphone, FlaskConical];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

export function Work({ t }) {
  return (
    <section id="work" className="work">
      <div className="wrap">
        <motion.h2 {...reveal}>{t.workTitle}</motion.h2>
        {t.cases.map((item) => (
          <article className="case" key={item.role}>
            <motion.div className="case-intro" {...reveal}>
              <h3>{item.name}</h3>
              <p className="case-role">{item.role}</p>
              <p className="case-dates">{item.dates}</p>
              <p>{item.text}</p>
            </motion.div>
            <div className="case-flows">
              {item.flows.map((flow) => <Pipeline key={flow.title} {...flow} />)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Projects({ t }) {
  return (
    <section id="projects" className="projects wrap">
      <motion.h2 {...reveal}>{t.projectsTitle}</motion.h2>
      <motion.article className="featured" {...reveal}>
        <div className="featured-copy">
          <h3>{t.featured.name}</h3>
          <p className="featured-team"><Users size={16} aria-hidden="true" />{t.featured.team}</p>
          <p>{t.featured.text}</p>
          <ul>
            {t.featured.points.map((point) => (
              <li key={point}><Check size={17} aria-hidden="true" />{point}</li>
            ))}
          </ul>
          <span className="chips">
            {t.featured.stack.map((tool) => <span key={tool}>{tool}</span>)}
          </span>
        </div>
        <div className="featured-shot">
          <img src={optimaEditor} width="1440" height="960" loading="lazy" alt={t.featured.imageAlt} />
        </div>
      </motion.article>
      <ul className="project-list">
        {t.projects.map(([name, text, stack]) => (
          <motion.li key={name} {...reveal}>
            <a className="project" href={links.github} target="_blank" rel="noreferrer">
              <h3>{name}</h3>
              <p>{text}</p>
              <span className="chips">
                {stack.map((tool) => <span key={tool}>{tool}</span>)}
              </span>
              <span className="project-arrow"><ArrowUpRight size={22} aria-hidden="true" /></span>
            </a>
          </motion.li>
        ))}
      </ul>
      <a className="text-link" href={links.github} target="_blank" rel="noreferrer">
        <GithubIcon size={16} aria-hidden="true" />
        {t.code}
      </a>
    </section>
  );
}

export function Background({ t }) {
  return (
    <section id="skills" className="background wrap">
      <motion.div {...reveal}>
        <h2>{t.skillsTitle}</h2>
        <dl className="skills">
          {t.skills.map(([name, tools], index) => {
            const Icon = skillIcons[index];
            return (
              <div key={name}>
                <dt><Icon size={18} aria-hidden="true" />{name}</dt>
                <dd>{tools}</dd>
              </div>
            );
          })}
        </dl>
      </motion.div>

      <motion.div {...reveal}>
        <h2>{t.educationTitle}</h2>
        <ul className="education">
          {t.education.map(([degree, place]) => (
            <li key={degree}>
              <GraduationCap size={20} aria-hidden="true" />
              <div><b>{degree}</b><span>{place}</span></div>
            </li>
          ))}
        </ul>
        <h3>{t.certTitle}</h3>
        <ul className="certificates">
          {certificates.map(([name, file]) => (
            <li key={file}>
              <a href={`/certificates/${file}`} target="_blank" rel="noreferrer">
                <BadgeCheck size={17} aria-hidden="true" />
                <span>{name}</span>
                <ArrowUpRight size={15} className="certificate-arrow" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}

export function Contact({ t }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () => navigator.clipboard.writeText(links.email).then(() => setCopied(true), () => {});

  return (
    <section id="contact" className="contact">
      <motion.div className="wrap" {...reveal}>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactText}</p>
        <a className="contact-email" href={`mailto:${links.email}`}>{links.email}</a>
        <div className="contact-actions">
          <button type="button" className="button button-ghost" onClick={copy}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={copied ? 'done' : 'copy'}
                className="button-label"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15 }}
              >
                {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                {copied ? t.copied : t.copy}
              </motion.span>
            </AnimatePresence>
          </button>
          <a className="button button-ghost" href={links.linkedin} target="_blank" rel="noreferrer">
            <LinkedinIcon size={16} aria-hidden="true" />LinkedIn
          </a>
          <a className="button button-ghost" href={links.github} target="_blank" rel="noreferrer">
            <GithubIcon size={17} aria-hidden="true" />GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export function Footer({ t }) {
  const [contributions, setContributions] = useState(null);

  useEffect(() => {
    // The line is simply left out when the statistics API is unavailable.
    fetch('/api/github-stats')
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => setContributions(data.contributions.last12Months))
      .catch(() => {});
  }, []);

  return (
    <footer className="footer wrap">
      <span>© {new Date().getFullYear()} Mohammed Lahlali</span>
      {contributions !== null && <span>{t.contributions(contributions)}</span>}
    </footer>
  );
}
