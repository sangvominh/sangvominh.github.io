import { TechLabel } from '../../components/TechLabel';
import { useRef, useState } from 'react';
import { MORE, shown, type MoreProject } from '../../content/projects';
import { useLang } from '../../i18n';
import { code, SourceLink } from '../../components/Links';

const groups = MORE.map(g => ({ ...g, items: shown(g.items) })).filter(g => g.items.length);

function Item({ p }: { p: MoreProject }) {
  const { t, tx } = useLang();
  const name = tx(p.name);
  const repo = code(p.repo);
  const source = t('Mã nguồn trên GitHub', 'Source on GitHub') + ' · ' + name;
  return (
    <li>
      {p.shot && (
        <a className="pic" href={p.live ?? repo} target="_blank" rel="noopener noreferrer" aria-label={p.live ? name : source}>
          <img src={'./shots/' + p.shot} alt="" width="1440" height="900" loading="lazy" decoding="async" />
        </a>
      )}
      <div className="project-label">
        <h3>{!p.shot && p.live ? <a href={p.live} target="_blank" rel="noopener noreferrer">{name} ↗</a> : name}</h3>
        {p.repo && <SourceLink repo={p.repo} name={name} />}
      </div>
      <p>{tx(p.what)}</p>
      {p.tags && <p className="tags">{p.tags.map(tag => <TechLabel key={tx(tag)} name={tx(tag)} />)}</p>}
    </li>
  );
}

export default function ProjectCatalog() {
  const { t, tx } = useLang();
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const selectTab = (index: number, tab: HTMLButtonElement) => {
    const container = section.current;
    if (container && index !== active) {
      // Keep the viewport filled when a shorter panel replaces the last section.
      const top = Math.floor(container.getBoundingClientRect().top);
      container.style.minHeight = 'calc(100dvh - ' + top + 'px)';
      setActive(index);
    }

    const strip = tab.parentElement!;
    const bounds = strip.getBoundingClientRect();
    const item = tab.getBoundingClientRect();
    if (item.left < bounds.left) strip.scrollLeft += item.left - bounds.left;
    else if (item.right > bounds.right) strip.scrollLeft += item.right - bounds.right;
  };
  const heading = t('Danh mục dự án', 'Project collection');
  return (
    <section ref={section} id="more" className="more" aria-labelledby="collection-title">
      <h2 className="wrap" id="collection-title">{heading}</h2>
      <div className="project-tabs wrap" role="tablist" aria-label={heading}>
        {groups.map((g, i) => (
          <button key={i} id={'tab-' + i} role="tab" aria-controls={'panel-' + i}
            aria-selected={active === i} tabIndex={active === i ? 0 : -1}
            onClick={e => selectTab(i, e.currentTarget)}
            onKeyDown={e => {
              const n = groups.length;
              const next = ({ ArrowLeft: (i+n-1)%n, ArrowRight: (i+1)%n, Home: 0, End: n-1 } as Record<string, number>)[e.key];
              if (next === undefined) return;
              e.preventDefault();
              const tab = document.getElementById('tab-' + next);
              if (tab instanceof HTMLButtonElement) {
                tab.focus({ preventScroll: true });
                selectTab(next, tab);
              }
            }}>{tx(g.name)}</button>
        ))}
      </div>
      {groups.map((g, i) => (
        <div key={i} id={'panel-' + i} className="wrap" role="tabpanel" aria-labelledby={'tab-' + i} hidden={active !== i}>
          {active === i && <ul className={'collection-grid ' + g.look}>
            {g.items.map(p => <Item key={p.id} p={p} />)}
          </ul>}
          {active === i && g.note && <p className="project-note">“{tx(g.note)}”</p>}
        </div>
      ))}
    </section>
  );
}
