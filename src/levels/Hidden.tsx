import { useMemo, useState } from 'react';
import { asset, Button } from '../components/Shared';

type Figure = {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  hint: string;
};

const figures: Figure[] = [
  { id: 'heart', name: 'Катя с сердечком', x: 13.60, y: 12.70, width: 6.00, height: 17.58, hint: 'Посмотри на верхнюю полку слева.' },
  { id: 'teapot', name: 'Катя в чайнике', x: 10.80, y: 23.53, width: 6.00, height: 9.41, hint: 'Кто-то прячется среди чайного сервиза слева.' },
  { id: 'sleep', name: 'Спящая Катя', x: 14.35, y: 41.56, width: 7.10, height: 9.95, hint: 'На левой полке кто-то сладко уснул на книгах.' },
  { id: 'cup', name: 'Катя с чашечкой', x: 12.85, y: 58.97, width: 6.50, height: 16.70, hint: 'Проверь нижнюю левую полочку возле игрушек.' },
  { id: 'macaron', name: 'Катя с макарунами', x: 39.90, y: 75.31, width: 8.00, height: 14.92, hint: 'Она обнимает сладости на столе.' },
  { id: 'mirror', name: 'Катя в зеркале', x: 37.70, y: 38.81, width: 6.00, height: 12.97, hint: 'Загляни в золотое зеркало ближе к центру.' },
  { id: 'cake', name: 'Катя за тортом', x: 55.40, y: 49.47, width: 6.40, height: 10.83, hint: 'За клубничным тортом спряталась хитрая Катя.' },
  { id: 'window', name: 'Катя с книжкой', x: 64.20, y: 35.35, width: 7.00, height: 15.99, hint: 'Кто-то читает у окна рядом с котиком.' },
  { id: 'flowers', name: 'Катя в цветах', x: 92.10, y: 40.94, width: 7.20, height: 12.26, hint: 'Справа среди пышных розовых цветов есть улыбка.' },
  { id: 'birdcage', name: 'Катя в клетке', x: 90.40, y: 19.72, width: 6.00, height: 13.85, hint: 'Под потолком справа висит золотая клетка.' },
  { id: 'books', name: 'Катя на книгах', x: 77.40, y: 61.90, width: 6.60, height: 13.68, hint: 'Осмотри стопку книг справа от стола.' },
  { id: 'dome', name: 'Катя у колбы', x: 92.70, y: 82.15, width: 6.60, height: 17.94, hint: 'В самом низу справа есть сияющая колба с секретом.' },
];

export default function Hidden({ onComplete }: { onComplete: () => void }) {
  const [found, setFound] = useState<string[]>([]);
  const [hintMode, setHintMode] = useState(false);
  const complete = found.length === figures.length;
  const nextFigure = useMemo(() => figures.find(item => !found.includes(item.id)), [found]);

  function collect(id: string) {
    setFound(prev => (prev.includes(id) ? prev : [...prev, id]));
  }

  return (
    <div className="hidden-game">
      <h2>Где же Катя?</h2>
      <p className="muted">
        В волшебной чайной спрятались 12 мини-Кать разного размера. Найди их всех.
      </p>

      <div className="game-meta">
        <span>НАЙДЕНО: {found.length}/{figures.length}</span>
        <span>{complete ? 'Все мини-Кати спасены!' : 'Нажимай на спрятанные фигурки'}</span>
      </div>

      <div className="object-list katya-list">
        {figures.map(item => (
          <span key={item.id} className={found.includes(item.id) ? 'found' : ''}>
            {found.includes(item.id) ? '✓' : '○'} {item.name}
          </span>
        ))}
      </div>

      <div className="hidden-scene katya-scene" style={{ backgroundImage: `url("${asset('images/tea-katya-hidden.png')}")`, aspectRatio: "1672 / 941" }}>
        {figures.map(item => {
          const isFound = found.includes(item.id);
          const isHint = hintMode && nextFigure?.id === item.id && !isFound;
          return (
            <button
              key={item.id}
              type="button"
              className={`hidden-object katya-object ${isFound ? 'collected' : ''} ${isHint ? 'hint-target' : ''}`}
              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
                width: `${item.width}%`,
                height: `${item.height}%`,
                padding: 0,
              }}
              disabled={isFound}
              onClick={() => collect(item.id)}
              aria-label={item.name}
              title={item.name}
            >
              {isFound ? '✓' : ''}
            </button>
          );
        })}
      </div>

      <div className="feedback" aria-live="polite">
        {complete
          ? 'Ты нашла всех мини-Кать! Волшебная чайная вручает тебе ключ счастья.'
          : hintMode && nextFigure
            ? `Подсказка: ${nextFigure.hint}`
            : 'Если будет сложно, включи подсказку — я покажу, где искать следующую Катю.'}
      </div>

      <div className="hero-actions">
        {!complete && (
          <Button secondary onClick={() => setHintMode(value => !value)}>
            {hintMode ? 'Скрыть подсказку' : 'Нужна подсказка?'}
          </Button>
        )}
        {complete && <Button onClick={onComplete}>Забрать ключ счастья</Button>}
      </div>
    </div>
  );
}
