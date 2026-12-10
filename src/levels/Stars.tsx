import { useEffect, useReducer, useState } from 'react';
import { Button } from '../components/Shared';
import { moonItems, type MoonItem } from '../data/moonItems';
import './Stars.css';

const ROUND_SECONDS = 30;
const TICK = 100;
const goodItems = moonItems.filter(item => item.good);
const badItems = moonItems.filter(item => !item.good);

type FallingItem = { key: number; item: MoonItem; x: number; born: number; duration: number };
type State = {
  phase: 'ready' | 'playing' | 'finished'; elapsed: number; nextSpawn: number;
  sequence: number; items: FallingItem[]; score: number; mistakes: number;
  collected: Record<string, number>; message: string; slow: boolean;
};
type Action = { type: 'start'; slow: boolean } | { type: 'tick'; kind: number; x: number } | { type: 'catch'; key: number } | { type: 'reset' };
const initial: State = { phase: 'ready', elapsed: 0, nextSpawn: 0, sequence: 0, items: [], score: 0, mistakes: 0, collected: {}, message: '', slow: false };

function reducer(state: State, action: Action): State {
  if (action.type === 'reset') return initial;
  if (action.type === 'start') return { ...initial, phase: 'playing', slow: action.slow };
  if (state.phase !== 'playing') return state;
  if (action.type === 'catch') {
    const target = state.items.find(item => item.key === action.key);
    if (!target) return state;
    const { item } = target;
    return {
      ...state, items: state.items.filter(other => other.key !== action.key),
      score: Math.max(0, state.score + (item.good ? 10 : -5)),
      mistakes: state.mistakes + (item.good ? 0 : 1),
      collected: item.good ? { ...state.collected, [item.id]: (state.collected[item.id] ?? 0) + 1 } : state.collected,
      message: item.message,
    };
  }
  const elapsed = state.elapsed + TICK;
  if (elapsed >= ROUND_SECONDS * 1000) return { ...state, elapsed, phase: 'finished', items: [] };
  const items = state.items.filter(item => elapsed - item.born < item.duration);
  if (elapsed < state.nextSpawn) return { ...state, elapsed, items };
  // Два полезных предмета, затем один вредный. Выбор внутри группы случайный.
  const pool = state.sequence % 3 === 2 ? badItems : goodItems;
  const item = pool[Math.floor(action.kind * pool.length)];
  return {
    ...state, elapsed, nextSpawn: elapsed + (state.slow ? 1200 : 700), sequence: state.sequence + 1,
    items: [...items, { key: state.sequence, item, x: action.x, born: elapsed, duration: state.slow ? 5500 : 3300 }],
  };
}

export default function Stars({ onComplete }: { onComplete: () => void }) {
  const [game, dispatch] = useReducer(reducer, initial);
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (game.phase !== 'playing') return;
    const timer = window.setInterval(() => dispatch({ type: 'tick', kind: Math.random(), x: 10 + Math.random() * 80 }), TICK);
    return () => window.clearInterval(timer);
  }, [game.phase]);
  const caught = Object.values(game.collected).reduce((sum, count) => sum + count, 0);
  const predictions = goodItems.filter(item => game.collected[item.id]).sort((a, b) => game.collected[b.id] - game.collected[a.id]).slice(0, 3);
  const seconds = Math.max(0, ROUND_SECONDS - Math.floor(game.elapsed / 1000));
  return <div className="moon-game">
    <h2>Поймай счастье!</h2>
    <p className="muted">За 30 секунд собери всё хорошее, что приготовила для тебя Вселенная. А неприятности пусть пролетают мимо!</p>
    <div className="moon-legend">
      <div><strong>Лови · +10</strong><div>{goodItems.map(item => <span key={item.id} title={item.name}>{item.emoji} {item.name}</span>)}</div></div>
      <div><strong>Избегай · −5</strong><div>{badItems.map(item => <span key={item.id} title={item.name}>{item.emoji} {item.name}</span>)}</div></div>
    </div>
    <div className="moon-stats"><span>Очки <b>{game.score}</b></span><span>Поймано <b>{caught}</b></span><span>Осталось <b>{seconds} с</b></span></div>
    <div className="moon-timer"><div style={{ width: `${seconds / ROUND_SECONDS * 100}%` }}/></div>
    <div className="star-field moon-arena" aria-label="Игровое поле">
      <div className="moon" aria-hidden="true"/>
      {Array.from({ length: 28 }, (_, i) => <i className="sky-dot" key={i} style={{ left: `${(i * 37 + 7) % 97}%`, top: `${(i * 23 + 13) % 94}%`, opacity: .25 + (i % 5) * .14 }} />)}
      {game.phase === 'ready' && <div className="sky-message"><span>☾</span><p>Что приготовил для тебя новый год жизни?</p><Button onClick={() => dispatch({ type: 'start', slow })}>Испытать удачу</Button></div>}
      {game.phase === 'playing' && game.items.map(({ key, item, x, born, duration }) => <button type="button" className={`moon-falling ${item.good ? 'good' : 'bad'}`} key={key} style={{ left: `${x}%`, top: `${8 + 84 * (game.elapsed - born) / duration}%` }} onClick={() => dispatch({ type: 'catch', key })} aria-label={`Поймать: ${item.name}`}><span aria-hidden="true">{item.emoji}</span></button>)}
      {game.phase === 'finished' && <div className="sky-message"><span>✨</span><p>{game.score >= 150 ? 'Любимица Вселенной!' : 'Вселенная на твоей стороне!'}</p><small>Поймано: {caught} · Очки: {game.score}</small></div>}
    </div>
    {game.phase === 'playing' && <p className="moon-feedback" aria-live="polite">{game.message || 'Лови хорошее, а всё лишнее отпускай ♡'}</p>}
    {game.phase === 'ready' && <label className="slow-option"><input type="checkbox" checked={slow} onChange={event => setSlow(event.target.checked)}/> Спокойный режим — предметы падают медленнее</label>}
    {game.phase === 'finished' && <section className="moon-result">
      <p className="eyebrow">ПРЕДСКАЗАНИЕ НА НОВЫЙ ГОД ЖИЗНИ</p>
      <h2>Твоя личная карта желаний</h2>
      {predictions.length ? predictions.map(item => <div className="moon-prediction" key={item.id}><span>{item.emoji}</span><div><strong>{item.name} · ×{game.collected[item.id]}</strong><p>{item.prediction}</p></div></div>) : <p>Пусть всё самое хорошее найдёт тебя само — даже если сегодня звёзды было трудно поймать.</p>}
      <p className="muted">{game.mistakes ? `Неприятностей поймано: ${game.mistakes}. Мы уже отправили их обратно в космос!` : 'Ни одной неприятности! Идеальное начало нового года жизни.'}</p>
      <div className="moon-actions"><Button secondary onClick={() => dispatch({ type: 'reset' })}>Сыграть ещё раз</Button><Button onClick={onComplete}>Забрать звезду мечты</Button></div>
    </section>}
  </div>;
}
