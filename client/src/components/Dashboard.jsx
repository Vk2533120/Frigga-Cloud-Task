import { useEffect, useState } from 'react';
import { getDashboard } from '../api/puzzleApi';

function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Dashboard({ onPlay }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    getDashboard()
      .then((d) => !cancelled && setData(d))
      .catch((err) => !cancelled && setError(err.message));
    return () => { cancelled = true; };
  }, []);

  if (error) return <p className="status error">{error}</p>;
  if (!data) return <p className="status">Loading your progress...</p>;

  const percent = data.totalPuzzles ? Math.round((data.solvedCount / data.totalPuzzles) * 100) : 0;

  return (
    <div>
      <h2>Your progress</h2>
      <div className="stats">
        <Stat label="Puzzles solved" value={`${data.solvedCount} / ${data.totalPuzzles}`} />
        <Stat label="Total attempts" value={data.totalAttempts} />
        <Stat label="Accuracy" value={`${data.accuracy}%`} />
      </div>

      <div className="progress"><div className="progress-fill" style={{ width: `${percent}%` }} /></div>

      <section className="panel table-wrap">
        <table>
          <thead>
            <tr>
              <th>Puzzle</th><th>Level</th><th>Attempts</th><th>Status</th><th>Last attempt</th><th></th>
            </tr>
          </thead>
          <tbody>
            {data.puzzles.map((p) => (
              <tr key={p.puzzleId}>
                <td>{p.title}</td>
                <td><span className={`badge ${p.difficulty}`}>{p.difficulty}</span></td>
                <td>{p.attempts}</td>
                <td>{p.solved ? 'Solved' : p.attempts ? 'In progress' : 'Not started'}</td>
                <td>{p.lastAttempt ? new Date(p.lastAttempt).toLocaleString() : '-'}</td>
                <td><button className="btn" onClick={() => onPlay(p.puzzleId)}>{p.solved ? 'Replay' : 'Play'}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}