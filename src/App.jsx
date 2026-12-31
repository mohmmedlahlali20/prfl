import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { content } from './portfolio/content';
import Header from './portfolio/Header';
import Hero from './portfolio/Hero';
import { Background, Contact, Footer, Projects, Work } from './portfolio/Sections';
import './App.css';

const THEME_KEY = 'portfolio_theme_v2';

function Portfolio() {
  const { language, setLanguage } = useLanguage();
  const t = content[language] || content.en;
  const [dark, setDark] = useState(() => localStorage.getItem(THEME_KEY) === 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    document.title = `Mohammed Lahlali, ${t.pageTitle}`;
  }, [t.pageTitle]);

  return (
    <div className="site">
      <Header
        t={t}
        language={language}
        onLanguage={() => setLanguage(language === 'en' ? 'fr' : 'en')}
        dark={dark}
        onTheme={() => setDark(!dark)}
      />
      <main>
        <Hero t={t} />
        <Work t={t} />
        <Projects t={t} />
        <Background t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Portfolio />
      </MotionConfig>
    </LanguageProvider>
  );
}
