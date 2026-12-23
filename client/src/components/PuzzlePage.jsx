import { useEffect, useState } from 'react';
import { getPuzzle } from '../api/puzzleApi';
import SeatingBoard from './SeatingBoard';

export default function PuzzlePage({ id, onBack, onLogin }) {
  const [puzzle, setPuzzle] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    getPuzzle(id)
      .then((data) => !cancelled && setPuzzle(data))
      .catch((err) => !cancelled && setError(err.message));
    return () => { cancelled = true; };
  }, [id]);

  if (error) {
    return (
      <>
        <p className="status error">{error}</p>
        <button className="btn" onClick={onBack}>Back to puzzles</button>
      </>
    );
  }
  if (!puzzle) return <p className="status">Loading puzzle...</p>;

  return <SeatingBoard puzzle={puzzle} onBack={onBack} onLogin={onLogin} />;
}