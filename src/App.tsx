import { useEffect, useState } from 'react';
import { Button, Inventory, LevelFrame, Ornament, asset } from './components/Shared';
import { locations, levelIds, type LevelId } from './data/locations';
import { personal, wishes } from './data/personal';
import { completeLevel, isUnlocked, sanitizeProgress, STORAGE_KEY } from './lib/game';
import DanceGift from './components/DanceGift';
import Quiz from './levels/Quiz';
import Puzzle from './levels/Puzzle';
import Stars from './levels/Stars';
import Hidden from './levels/Hidden';

type Screen = 'start' | 'letter' | 'map' | 'final' | LevelId;
function readProgress(): LevelId[] { try { return sanitizeProgress(levelIds, JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')); } catch { return []; } }
const levelComponents = { quiz: Quiz, puzzle: Puzzle, stars: Stars, hidden: Hidden };

export default function App() {
  const [completed, setCompleted] = useState<LevelId[]>(readProgress);
  const [screen, setScreen] = useState<Screen>('start');
  const [reward, setReward] = useState<LevelId | null>(null);
  const [wish, setWish] = useState<number | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const allDone = completed.length === locations.length;
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(completed)); } catch { /* game still works without storage */ } }, [completed]);
  useEffect(() => { window.scrollTo(0, 0); }, [screen]);
  function go(next: Screen) { setScreen(next); setReward(null); setConfirmReset(false); }
  function finish(id: LevelId) { setCompleted(prev => completeLevel(levelIds, prev, id)); setReward(id); }
  function restart() { setCompleted([]); setWish(null); go('start'); }
  const rewardLocation = locations.find(l => l.id === reward);
  return <div className="app-shell">
    <header className="topbar"><button className="brand" onClick={() => go('start')}><span>✦</span> birthday quest<span className="brand-dot">.</span></button><span className="top-note">A LITTLE WORLD FOR YOU <span>♡</span></span></header>
    {screen === 'start' && <main className="page hero-page" key="start">
      <div className="hero-copy"><span className="tag"><span>✦</span> ТОЛЬКО ДЛЯ ТЕБЯ</span><h1>Твой особенный<br/><em>день.</em></h1><Ornament/><p>{personal.name}, добро пожаловать в маленькую вселенную, где главная героиня — ты.</p><div className="hero-actions"><Button onClick={() => go(completed.length ? 'map' : 'letter')}>{completed.length ? 'Продолжить приключение' : 'Начать приключение'} <span>↗</span></Button>{completed.length > 0 && <Button secondary onClick={() => go('letter')}>Прочитать письмо</Button>}</div><div className="hero-note">Четыре сокровища · Один секретный подарок</div></div>
      <div className="hero-art"><img src={asset('images/hero.svg')} alt="Волшебный розовый замок среди цветов, луны и облаков"/><div className="art-stamp"><span>✧</span> BIRTHDAY<br/>EDITION</div></div>
    </main>}
    {screen === 'letter' && <main className="page letter-page"><button className="back-link" onClick={() => go('start')}>← На главную</button><article className="letter"><div className="letter-seal">♡</div><p className="eyebrow">ПИСЬМО ИЗ ВОЛШЕБНОГО МИРА</p><h1>Дорогая <em>{personal.name}!</em></h1><Ornament/>{personal.intro.map((p,i) => <p key={i}>{p}</p>)}<p className="signature">С любовью,<br/>{personal.from} ♡</p><Button onClick={() => go('map')}>Открыть карту →</Button></article></main>}
    {screen === 'map' && <main className="page map-page"><div className="map-title"><div><p className="eyebrow">ГЛАВА 01 · ПУТЕШЕСТВИЕ</p><h1>Карта <em>чудес</em></h1><p className="muted">Открывай локации по порядку и собирай сокровища.</p></div><Inventory completed={completed}/></div>
      <div className="map-grid">{locations.map((l,i) => {const done = completed.includes(l.id), unlocked = isUnlocked(levelIds, completed, l.id); return <button key={l.id} className={`location-card ${l.color} ${!unlocked ? 'locked' : ''}`} onClick={() => go(l.id)} disabled={!unlocked}><span className="location-number">0{i+1}</span><span className="location-status">{done ? '✓ ПРОЙДЕНО' : unlocked ? '✦ ОТКРЫТО' : '◇ ЗАКРЫТО'}</span><img src={asset(`images/${l.id}.svg`)} alt=""/><div className="location-text"><span className="location-icon">{l.icon}</span><h2>{l.name}</h2><p>{l.subtitle}</p><span className="location-action">{done ? 'Сыграть снова' : unlocked ? 'Войти в локацию' : 'Сначала пройди предыдущую'} {unlocked && '→'}</span></div></button>;})}</div>
      <div className={`final-gate ${allDone ? 'open' : ''}`}><span className="gate-icon">{allDone ? '♕' : '◇'}</span><div><p className="eyebrow">СЕКРЕТНОЕ МЕСТО</p><h2>Дворец желаний</h2><p>{allDone ? 'Все сокровища собраны. Твой подарок ждёт тебя!' : `До открытия осталось сокровищ: ${locations.length - completed.length}`}</p></div><Button disabled={!allDone} onClick={() => go('final')}>Открыть подарок ✧</Button></div>
    </main>}
    {levelIds.includes(screen as LevelId) && (() => { const id = screen as LevelId; const Level = levelComponents[id]; return <LevelFrame id={id} onBack={() => go('map')} key={id}><Level onComplete={() => finish(id)}/></LevelFrame>; })()}
    {screen === 'final' && allDone && <main className="page finale"><div className="confetti" aria-hidden="true">{Array.from({length: 28},(_,i) => <i key={i} style={{left:`${i*37%100}%`,animationDelay:`${i%7*.23}s`,background:['#e8a1b3','#eac77b','#a795c8','#a6c8ba'][i%4]}}/>)}</div><p className="eyebrow">ВСЕ СОКРОВИЩА СОБРАНЫ</p><div className="final-crown">♕</div><h1>{personal.finalTitle}</h1><Ornament/><article className="final-letter">{personal.finalLetter.map((p,i) => <p key={i}>{p}</p>)}<p className="signature">{personal.from} ♡</p></article>{personal.photos.length > 0 && <div className="photo-gallery">{personal.photos.map((p,i) => <figure key={i}><img src={asset(p.src)} alt={p.caption}/><figcaption>{p.caption}</figcaption></figure>)}</div>}<div className="wish-card"><p className="eyebrow">МАЛЕНЬКОЕ ПРЕДСКАЗАНИЕ</p><p aria-live="polite">{wish === null ? 'Загадай желание и доверься волшебству.' : wishes[wish]}</p><Button onClick={() => setWish(w => w === null ? Math.floor(Math.random()*wishes.length) : (w+1)%wishes.length)}>{wish === null ? 'Получить пожелание ✦' : 'Ещё пожелание'}</Button></div><Button secondary onClick={() => go('map')}>← Вернуться на карту</Button><DanceGift /></main>}
    {rewardLocation && <div className="modal-backdrop"><section className="reward-modal" role="dialog" aria-modal="true" aria-labelledby="reward-title"><p className="eyebrow">НОВОЕ СОКРОВИЩЕ</p><div className="reward-gem">{rewardLocation.gem}</div><h2 id="reward-title">{rewardLocation.reward}</h2><p>Ты справилась! Это маленькое напоминание о том, какая ты удивительная.</p><Ornament/><Button onClick={() => go('map')}>Продолжить путешествие →</Button></section></div>}
    <footer><span>MADE WITH LOVE <span>♡</span></span>{completed.length > 0 && (confirmReset ? <div className="reset-confirm"><span>Удалить прогресс?</span><button onClick={restart}>Да</button><button onClick={() => setConfirmReset(false)}>Нет</button></div> : <button onClick={() => setConfirmReset(true)}>Начать заново</button>)}</footer>
  </div>;
}
