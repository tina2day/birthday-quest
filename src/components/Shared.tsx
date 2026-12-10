import type { ReactNode } from 'react';
import { locations, type LevelId } from '../data/locations';

export function asset(path: string) { return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`; }

export function Button({ children, onClick, disabled = false, secondary = false }: { children: ReactNode; onClick: () => void; disabled?: boolean; secondary?: boolean }) {
  return <button type="button" className={`button ${secondary ? 'secondary' : ''}`} onClick={onClick} disabled={disabled}>{children}</button>;
}

export function Ornament() { return <div className="ornament" aria-hidden="true"><span/>✧<b>✦</b>✧<span/></div>; }

export function Inventory({ completed }: { completed: LevelId[] }) {
  return <section className="inventory" aria-label="Инвентарь">
    <div><p className="eyebrow">ТВОИ СОКРОВИЩА</p><p className="inventory-count">{completed.length} из {locations.length} собрано</p></div>
    <div className="inventory-items">{locations.map(l => <span key={l.id} title={completed.includes(l.id) ? l.reward : 'Пока закрыто'} aria-label={completed.includes(l.id) ? l.reward : 'Не получено'} className={`inventory-gem ${completed.includes(l.id) ? 'earned' : ''}`}>{completed.includes(l.id) ? l.gem : '◇'}</span>)}</div>
  </section>;
}

export function LevelFrame({ id, onBack, children }: { id: LevelId; onBack: () => void; children: ReactNode }) {
  const location = locations.find(l => l.id === id)!;
  return <main className="page level-page">
    <button className="back-link" onClick={onBack}>← На карту</button>
    <div className={`level-header ${location.color}`}><span className="level-emblem" aria-hidden="true">{location.icon}</span><div><p className="eyebrow">ИСПЫТАНИЕ {locations.indexOf(location) + 1} / {locations.length}</p><h1>{location.name}</h1><p>{location.subtitle}</p></div></div>
    <section className="game-panel">{children}</section>
  </main>;
}
