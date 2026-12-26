import { MailAddress } from '../../components/Mail';
import { cvUrls, profile } from '../../content/profile';
import { useLang } from '../../i18n';
import Navigation from './Navigation';

export default function Hero() {
  const { t, tx, lang } = useLang();
  const cvUrl = cvUrls[lang];
  return (
    <header className="hero" id="top">
      <Navigation />
      <div className="info">
        <div className="hello" id="about">
          <h1>
            <span>{t('Xin chào, mình là', 'Hello, I’m')}</span>
            {profile.name}
          </h1>
          <p className="about">{tx(profile.about)}</p>
          {cvUrl && (
            <div className="hero-actions">
              <a className="hero-main" href={cvUrl} target="_blank" rel="noopener noreferrer">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8ZM14 3v5h5M9 13h6M9 17h4" /></svg>
                {t('Xem CV', 'View CV')}
              </a>
              <a className="hero-second" href={cvUrl} download={`CV-VoMinhSang-${lang}.pdf`} aria-label={t('Tải CV về máy', 'Download CV')}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 20h14" /></svg>
                {t('Tải về', 'Download')}
              </a>
            </div>
          )}
          <MailAddress />
        </div>
        <a className="hero-discover" href="#projects">
            {t('Khám phá dự án', 'Explore projects')}
            <svg viewBox="0 0 84 76" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path strokeDasharray="5 6" d="M3 9C75 -4 94 42 48 70"/>
              <path strokeLinejoin="round" d="M50 55 46 71 62 72"/>
            </svg>
        </a>
        <img className="portrait" src={profile.portrait} width="1080" height="1080" alt={profile.name} fetchPriority="high" />
      </div>
    </header>
  );
}
