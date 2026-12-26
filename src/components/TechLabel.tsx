import { techIcons } from '../content/techIcons';

export function TechLabel({ name }: { name: string }) {
  const path = techIcons[name];
  const symbol = name === 'IndexedDB' ? (
    <g fill="none" stroke="currentColor" strokeWidth="1.8">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>
    </g>
  ) : name === 'Phaser' ? (
    <path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" d="M7 5h10q3 0 4 5l1 6q0 6-6-1H8q-6 7-6 1l1-6q1-5 4-5ZM6 10h4M8 8v4M15 11h.2M18 9h.2"/>
  ) : path ? <path d={path} /> : null;
  return (
    <span className="tech-label">
      {symbol && <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{symbol}</svg>}
      {name}
    </span>
  );
}
