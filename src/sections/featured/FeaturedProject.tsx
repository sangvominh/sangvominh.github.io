import { useEffect, useRef } from 'react';
import { trackProject } from '../../analytics';
import { shotsOf, type MainProject } from '../../content/projects';
import { useLang } from '../../i18n';
import { SourceLink } from '../../components/Links';
import { TechLabel } from '../../components/TechLabel';
import ProjectGallery from './ProjectGallery';

/** Một dự án: hình bên trái đứng yên, phần thuyết minh bên phải trôi theo trang. */
export default function FeaturedProject({ p }: { p: MainProject }) {
  const { t, tx } = useLang();
  const name = tx(p.name);
  const box = useRef<HTMLElement>(null);
  useEffect(() => trackProject(box.current!, p.id), [p.id]);
  return (
    <article className="show wrap" id={p.id} ref={box}>
      <div className="left">
        <ProjectGallery shots={shotsOf(p)} name={name} />
      </div>
      <div className="tell">
        <div>
          <div className="featured-name">
            <h3>{p.live ? <a href={p.live} target="_blank" rel="noopener noreferrer" title={t('Xem bản demo', 'View demo')}>{name}</a> : name}</h3>
            {p.repo && <SourceLink repo={p.repo} name={name} />}
          </div>
          <p className="what">{tx(p.what)}</p>
        </div>
        <ul aria-label={t('Điểm nổi bật', 'Highlights')}>
          {p.points.map((point, i) => <li key={i}>{tx(point)}</li>)}
        </ul>
        <dl aria-label={t('Thông tin dự án', 'Project details')}>
          {p.facts.map((f, i) => <div key={i}><dt className="sr">{tx(f.label)}</dt><dd>{tx(f.value)}</dd></div>)}
          <div className="tech-stack">
            <dt className="sr">{t('Công nghệ sử dụng', 'Technology stack')}</dt>
            <dd>{p.stack.map(name => <TechLabel key={name} name={name} />)}</dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
