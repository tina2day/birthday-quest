import { useState } from 'react';
import { questions } from '../data/personal';
import { Button } from '../components/Shared';

export default function Quiz({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const question = questions[index];
  if (!question) return <div className="center"><p>Сад готов подарить тебе розу!</p><Button onClick={onComplete}>Забрать розу</Button></div>;
  const correct = choice === question.correct;
  function next() { if (!correct) return; if (index === questions.length - 1) onComplete(); else { setIndex(index + 1); setChoice(null); } }
  return <div className="quiz">
    <div className="game-meta"><span>ВОПРОС {index + 1} / {questions.length}</span><span>{'❀ '.repeat(index + 1)}</span></div>
    <div className="progress"><span style={{ width: `${index / questions.length * 100}%` }}/></div>
    <h2>{question.text}</h2>
    <div className="answers">{question.options.map((option, i) => <button key={i} disabled={correct} className={`answer ${choice === i ? (correct ? 'correct' : 'incorrect') : ''}`} onClick={() => setChoice(i)}><span className="answer-letter">{String.fromCharCode(65 + i)}</span>{option}<span className="answer-mark">{choice === i ? (correct ? '✓' : '↻') : ''}</span></button>)}</div>
    <div className="feedback" aria-live="polite">{choice !== null ? (correct ? `✦ ${question.explanation}` : 'Почти! У тебя есть ещё попытка ♡') : 'Выбери один вариант ответа. Ошибаться можно!'}</div>
    <Button disabled={!correct} onClick={next}>{index === questions.length - 1 ? 'Забрать розу дружбы' : 'Следующий вопрос →'}</Button>
  </div>;
}
