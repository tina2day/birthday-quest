import { useState } from 'react';
import { personal } from '../data/personal';
import { shuffleTiles, swapTiles, isSolved } from '../lib/game';
import { asset, Button } from '../components/Shared';

export default function Puzzle({ onComplete }: { onComplete: () => void }) {
  const [tiles, setTiles] = useState(() => shuffleTiles());
  const [selected, setSelected] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [hint, setHint] = useState(false);
  const solved = isSolved(tiles);
  function choose(index: number) { if (solved) return; if (selected === null) setSelected(index); else { if (selected !== index) { setTiles(swapTiles(tiles, selected, index)); setMoves(moves + 1); } setSelected(null); } }
  function reset() { setTiles(shuffleTiles()); setSelected(null); setMoves(0); }
  const image = `url("${asset(personal.puzzleImage)}")`;
  return <div className="puzzle-layout">
    <div><h2>Собери воспоминание</h2><p className="muted">Нажми на две плитки, чтобы поменять их местами. Собери картинку целиком.</p>
      <div className="game-meta"><span>ХОДЫ: {moves}</span><span>{tiles.filter((t, i) => t === i).length}/9 на месте</span></div>
      <div className="puzzle-grid">{tiles.map((tile, i) => <button type="button" key={i} disabled={solved} aria-label={`Позиция ${i + 1}, фрагмент ${tile + 1}`} aria-pressed={selected === i} className={`puzzle-tile ${selected === i ? 'selected' : ''}`} onClick={() => choose(i)} style={{ backgroundImage: image, backgroundPosition: `${(tile % 3) * 50}% ${Math.floor(tile / 3) * 50}%` }}/>)}</div>
    </div>
    <aside className="puzzle-aside"><p className="eyebrow">ПОДСКАЗКА</p>{hint || solved ? <img className="puzzle-preview" src={asset(personal.puzzleImage)} alt="Собранная картинка"/> : <div className="preview-placeholder">♡<small>Открой образец</small></div>}
      <Button secondary onClick={() => setHint(!hint)}>{hint ? 'Скрыть образец' : 'Посмотреть образец'}</Button>
      {!solved && <Button secondary onClick={reset}>Перемешать заново</Button>}
      {solved && <><p className="feedback">{personal.puzzleCaption}</p><Button onClick={onComplete}>Забрать жемчужину</Button></>}
    </aside>
  </div>;
}
