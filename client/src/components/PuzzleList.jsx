import { useEffect, useState } from 'react';
import { getPuzzles } from '../api/puzzleApi';

export default function PuzzleList({ onSelect }) {
  const [puzzles, setPuzzles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    getPuzzles()
      .then((data) => !cancelled && setPuzzles(data))
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, []);

  if (loading) return <p className="status">Loading puzzles...</p>;
  if (error) return <p className="status error">{error}</p>;
  if (puzzles.length === 0) return <p className="status">No puzzles found. Run the seed script.</p>;

  return (
    <div className="card-grid">
      {puzzles.map((p) => (
        <div className="card" key={p._id}>
          <h2>{p.title}</h2>
          <span className={`badge ${p.difficulty}`}>{p.difficulty}</span>
          <p>{p.seatCount} people in a row</p>
          <button className="btn primary" onClick={() => onSelect(p._id)}>Play</button>
        </div>
      ))}
    </div>
  );
}