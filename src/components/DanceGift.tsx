import { useState } from 'react';
import { asset, Button } from './Shared';
import './DanceGift.css';

export default function DanceGift() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function openGift() {
    setOpened(true);
  }

  return (
    <section className="dance-gift" aria-label="Секретный подарок для Кати">
      <p className="eyebrow">✦ ПОСЛЕДНИЙ СЮРПРИЗ ✦</p>
      {!opened ? (
        <>
          <h2>Подожди, это ещё не всё!</h2>
          <p>Один маленький подарок от меня. Откроешь?</p>
          <button type="button" className="dance-present" onClick={openGift} aria-label="Открыть секретный подарок">
            <span className="dance-present-lid" aria-hidden="true" />
            <span className="dance-present-body" aria-hidden="true" />
            <span className="dance-present-ribbon" aria-hidden="true" />
            <span className="dance-present-bow" aria-hidden="true">୨୧</span>
            <span className="dance-present-heart" aria-hidden="true">♡</span>
          </button>
          <Button onClick={openGift}>Открыть сюрприз ♡</Button>
        </>
      ) : (
        <div className="dance-reveal">
          <div className="dance-sparkles" aria-hidden="true">
            {Array.from({ length: 20 }, (_, i) => <span key={i} style={{ left: `${(i * 37 + 4) % 100}%`, animationDelay: `${(i % 5) * 0.15}s` }}>{['✦', '♡', '✧'][i % 3]}</span>)}
          </div>
          <h2>Катя, с днём рождения!</h2>
          <img className="dance-animation" src={asset(playing ? 'images/birthday-dance.gif' : 'images/birthday-dance-still.webp')} alt="Две чиби-подруги танцуют на праздничной сцене" />
          <p className="dance-caption">Пусть у нас впереди будет ещё столько поводов танцевать, смеяться и создавать новые воспоминания вместе. ♡</p>
          <div className="dance-actions">
            <Button secondary onClick={() => setPlaying(p => !p)}>{playing ? 'Пауза' : 'Продолжить танец'}</Button>
            <Button secondary onClick={() => setOpened(false)}>Закрыть подарок</Button>
          </div>
        </div>
      )}
    </section>
  );
}
