import { useEffect, useRef, useState } from 'react';
import { socialIcons } from '../../components/Links';
import { useMail } from '../../components/Mail';
import { ZaloButton } from '../../components/Zalo';
import { cvUrls, mail, profile } from '../../content/profile';
import { useLang } from '../../i18n';

function LangButton() {
  const { lang, setLang, t } = useLang();
  return (
    <button onClick={() => setLang(lang === 'vi' ? 'en' : 'vi')} aria-label={t('Switch to English', 'Chuyển sang tiếng Việt')}>
      <span className={lang === 'vi' ? 'selected' : ''}>VI</span> / <span className={lang === 'en' ? 'selected' : ''}>EN</span>
    </button>
  );
}




function ThemeButton() {
  const { t } = useLang();
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const manual = useRef(false);
  const label = dark ? t('Chuyển sang chế độ sáng', 'Switch to light mode') : t('Chuyển sang chế độ tối', 'Switch to dark mode');

  useEffect(() => {
    const system = matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      if (manual.current) return;
      let saved: string | null = null;
      try { saved = localStorage.getItem('theme'); } catch {}
      setDark(saved === 'dark' || (saved !== 'light' && system.matches));
    };
    system.addEventListener('change', sync);
    sync();
    return () => system.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--paper').trim());
  }, [dark]);

  const toggleTheme = () => {
    manual.current = true;
    try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch {}
    setDark(!dark);
  };

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </> : <path d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z" />}
      </svg>
    </button>
  );
}

export default function Navigation() {
  const { t, lang } = useLang();
  const mailLink = useMail();
  const cvUrl = cvUrls[lang];
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const cvLabel = cvUrl ? t('Xem CV', 'View CV') : t('Yêu cầu CV qua email', 'Request CV by email');
  const cv = cvUrl ?? (mail ? mail + '?subject=' + encodeURIComponent(t(`Xin CV của ${profile.name}`, `CV request for ${profile.name}`)) : '#top');

  useEffect(() => {
    if (!open) return;
    const ctrl = new AbortController();
    document.addEventListener('pointerdown', e => {
      if (!nav.current?.contains(e.target as Node)) setOpen(false);
    }, { signal: ctrl.signal });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    }, { signal: ctrl.signal });
    return () => ctrl.abort();
  }, [open]);

  return (
    <nav className="hero-nav" ref={nav} aria-label={t('Điều hướng chính', 'Main navigation')}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className="hero-social">
        {Object.entries(socialIcons).map(([name, icon]) => {
          const href = profile.contacts[name as keyof typeof profile.contacts];
          return href && <a key={name} {...(name === 'Email' ? mailLink : { href, target: '_blank', rel: 'noopener noreferrer' })} aria-label={name} title={name}>
            <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icon}</svg>
          </a>;
        })}
        <ZaloButton />
      </div>
      <ThemeButton />
      <button className="hero-menu" ref={toggle} aria-expanded={open} aria-controls="hero-links"
        aria-label={t('Danh mục', 'Menu')} onClick={() => setOpen(!open)}>
        <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d={open ? 'M5 5l14 14M19 5 5 19' : 'M2 5h20M2 12h20M2 19h20'} />
        </svg>
      </button>
      <div id="hero-links" className={open ? 'expanded' : ''} onClick={e => { if ((e.target as Element).closest('a')) setOpen(false); }}>
        <a href="#top">{t('Trang chủ', 'Home')}</a>
        <a href="#projects">{t('Dự án', 'Projects')}</a>
        <a href="#about">{t('Giới thiệu', 'About')}</a>
        <a {...mailLink}>{t('Liên hệ', 'Contact')}</a>
        <a className="hero-cv" href={cv} target={cvUrl ? "_blank" : undefined} rel="noopener noreferrer" title={cvLabel} aria-label={cvLabel}>CV</a>
        <LangButton />
      </div>
    </nav>
  );
}
