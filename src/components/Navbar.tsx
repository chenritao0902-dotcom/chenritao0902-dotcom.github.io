import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolio';
import { useLanguage } from '../lib/i18n';

interface NavbarProps {
  onToggleAdmin: () => void;
}

export function Navbar({ onToggleAdmin }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, t } = useLanguage();
  const clickCountRef = useRef(0);
  const clickTimerRef = useRef<number | null>(null);

  const handleBrandClick = () => {
    clickCountRef.current += 1;
    if (clickTimerRef.current) window.clearTimeout(clickTimerRef.current);
    if (clickCountRef.current >= 3) {
      clickCountRef.current = 0;
      onToggleAdmin();
      return;
    }
    clickTimerRef.current = window.setTimeout(() => {
      clickCountRef.current = 0;
    }, 600);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <nav className="nav-links" aria-label={t('主导航', 'Main navigation')}>
          <a href="#works" className="nav-link">
            {t('作品', 'Works')}
          </a>
          <a href="#drama" className="nav-link">
            {t('AI 短剧', 'AI Drama')}
          </a>
          <a href="#resume" className="nav-link">
            {t('简历', 'Resume')}
          </a>
          <a href="#about" className="nav-link">
            {t('关于', 'About')}
          </a>
        </nav>

        <a
          href="#top"
          className="nav-link"
          style={{ fontWeight: 600 }}
          onClick={handleBrandClick}
        >
          {PROFILE.name}
          <span className="nav-brand-dot" aria-hidden="true" />
        </a>

        <div className="nav-right">
          <div className="lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              className={`lang-btn ${lang === 'zh' ? 'active' : ''}`}
              onClick={() => setLang('zh')}
            >
              中
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
            >
              EN
            </button>
          </div>
          <a href="#contact" className="btn-pill-dark">
            {t('联系', 'Contact')}
          </a>
        </div>
      </div>
    </header>
  );
}
