import { useEffect, useState } from 'react';
import { Button } from '../components/Shared';

const GOAL = 8;
const positions = [[13,23],[70,18],[42,48],[81,59],[23,72],[56,25],[12,48],[68,76],[40,14],[84,34],[37,75],[56,58]];
export default function Stars({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [position, setPosition] = useState(0);
  const [running, setRunning] = useState(false);
  const [slow, setSlow] = useState(false);
  const finished = count >= GOAL;
  useEffect(() => {
    if (!running || finished) return;
    const timer = window.setInterval(() => setPosition(p => (p + 1) % positions.length), slow ? 3000 : 1400);
    return () => window.clearInterval(timer);
  }, [running, finished, slow]);
  function catchStar() { if (!running || finished) return; setCount(c => Math.min(GOAL, c + 1)); setPosition(p => (p + 3) % positions.length); }
  return <div className="stars-game">
    <h2>Поймай звёзды для своей мечты</h2><p className="muted">Нажимай на сияющую звезду. Собери {GOAL} — времени достаточно, проиграть нельзя.</p>
    <div className="game-meta"><span>СОБРАНО {count} / {GOAL}</span><span>{'✦'.repeat(count)}{'◇'.repeat(GOAL - count)}</span></div>
    <div className="star-field" aria-label="Звёздное небо">
      <div className="moon" aria-hidden="true"/>{Array.from({ length: 28 }, (_, i) => <i className="sky-dot" key={i} style={{ left: `${(i * 37 + 7) % 97}%`, top: `${(i * 23 + 13) % 94}%`, opacity: .25 + (i % 5) * .14 }} />)}
      {!running && <div className="sky-message"><span>☾</span><p>Загадай желание...</p><Button onClick={() => setRunning(true)}>Начать ловить звёзды</Button></div>}
      {running && !finished && <button className="catch-star" style={{ left: `${positions[position][0]}%`, top: `${positions[position][1]}%` }} onClick={catchStar} aria-label="Поймать звезду">✦</button>}
      {finished && <div className="sky-message"><span>✦</span><p>Твоё желание принято Вселенной!</p><Button onClick={onComplete}>Забрать звезду мечты</Button></div>}
    </div>
    <label className="slow-option"><input type="checkbox" checked={slow} onChange={e => setSlow(e.target.checked)}/> Медленнее перемещать звезду</label>
  </div>;
}
