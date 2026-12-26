import { MAIN, shown } from '../../content/projects';
import { useLang } from '../../i18n';
import FeaturedProject from './FeaturedProject';

export default function FeaturedProjects() {
  const { t } = useLang();
  const featured = shown(MAIN);
  return (
    <section id="projects">
      <h2 className="wrap">{t('Dự án tiêu biểu', 'Selected projects')}</h2>
      {featured.map((p) => <FeaturedProject key={p.id} p={p} />)}
    </section>
  );
}
