import { MailAddress, useMail } from '../../components/Mail';
import { profile } from '../../content/profile';
import { useLang } from '../../i18n';
import Navigation from './Navigation';

export default function Hero() {
  const { t, tx } = useLang();
  const mailLink = useMail();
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
          <div className="hero-reach">
            <a className="hero-contact" {...mailLink}>{t('Liên hệ với mình', 'Contact me')}</a>
            <MailAddress />
          </div>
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
