import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { links } from './content';

const sections = ['work', 'projects', 'skills', 'contact'];

function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      // A thin band across the middle of the screen decides which section is current.
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ['top', ...sections].forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function Header({ t, language, onLanguage, dark, onTheme }) {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  return (
    <header className="header">
      <div className="header-row wrap">
        <a className="wordmark" href="#top">Mohammed Lahlali</a>

        <nav className="nav">
          {sections.map((id) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : undefined}>
              {t.nav[id]}
              {active === id && <motion.span layoutId="nav-line" className="nav-line" />}
            </a>
          ))}
        </nav>

        <div className="tools">
          <button type="button" className="tool" onClick={onLanguage} aria-label={t.switchLang}>
            <Languages size={18} aria-hidden="true" />
            <span>{language === 'en' ? 'FR' : 'EN'}</span>
          </button>
          <button type="button" className="tool" onClick={onTheme} aria-label={t.theme}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? 'sun' : 'moon'}
                className="tool-icon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                {dark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a className="button button-outline header-cv" href={links.cv} download>
            <Download size={16} aria-hidden="true" />
            {t.cv}
          </a>
          <button type="button" className="tool menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t.menu}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div className="wrap">
              {sections.map((id) => (
                <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t.nav[id]}</a>
              ))}
              <a href={links.cv} download onClick={() => setOpen(false)}>{t.cv}</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.div className="progress" style={{ scaleX: progress }} />
    </header>
  );
}
