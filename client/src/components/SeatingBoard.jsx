import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { checkArrangement } from '../api/puzzleApi';
import ClueList from './ClueList';


export default function SeatingBoard({ puzzle, onBack, onLogin }) {
  const { user } = useAuth();
  const [seats, setSeats] = useState(Array(puzzle.seatCount).fill(null));
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // People not sitting anywhere are worked out from the seats, not stored separately
  const pool = puzzle.people.filter((name) => !seats.includes(name));

  const startDrag = (e, name, fromSeat) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ name, fromSeat }));
  };

  const readDrag = (e) => {
    try {
      return JSON.parse(e.dataTransfer.getData('text/plain'));
    } catch {
      return null;
    }
  };

  const dropOnSeat = (e, toSeat) => {
    e.preventDefault();
    const drag = readDrag(e);
    if (!drag) return;
    setSeats((prev) => {
      const next = [...prev];
      if (drag.fromSeat !== null) next[drag.fromSeat] = next[toSeat]; // swap with whoever was there
      next[toSeat] = drag.name;
      return next;
    });
    setResult(null);
    setMessage('');
  };

  const dropOnPool = (e) => {
    e.preventDefault();
    const drag = readDrag(e);
    if (!drag || drag.fromSeat === null) return;
    setSeats((prev) => prev.map((name, i) => (i === drag.fromSeat ? null : name)));
    setResult(null);
    setMessage('');
  };

  const handleSubmit = async () => {
    if (!user) {
      setMessage('Please log in to submit your answer.');
      return;
    }
    if (seats.includes(null)) {
      setMessage('Please seat everyone before submitting.');
      return;
    }
    setSubmitting(true);
    setMessage('');
    try {
      setResult(await checkArrangement(puzzle._id, seats));
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetry = () => {
    setSeats(Array(puzzle.seatCount).fill(null));
    setResult(null);
    setMessage('');
  };

  return (
    <div>
      <button className="btn" onClick={onBack}>&larr; Back to puzzles</button>
      <h2 className="puzzle-title">{puzzle.title}</h2>
        {!user && (
        <div className="notice">
          You are not logged in.{' '}
          <button className="link-btn" onClick={onLogin}>Log in</button> to submit answers and track your progress.
        </div>
      )}

      <ClueList clues={puzzle.clues} failedClues={result?.failedClues} />

      <section className="panel">
        <h3>People</h3>
        <div className="pool" onDragOver={(e) => e.preventDefault()} onDrop={dropOnPool}>
          {pool.length === 0 && <span className="hint">Everyone is seated. Drag back here to unseat.</span>}
          {pool.map((name) => (
            <div key={name} className="person" draggable onDragStart={(e) => startDrag(e, name, null)}>
              {name}
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <h3>Seats (left to right)</h3>
        <div className="row">
          {seats.map((name, i) => (
            <div key={i} className="seat" onDragOver={(e) => e.preventDefault()} onDrop={(e) => dropOnSeat(e, i)}>
              <span className="seat-number">Seat {i + 1}</span>
              {name ? (
                <div className="person" draggable onDragStart={(e) => startDrag(e, name, i)}>
                  {name}
                </div>
              ) : (
                <span className="hint">empty</span>
              )}
            </div>
          ))}
        </div>
      </section>

      {message && <p className="status error">{message}</p>}

      {result && (
        <div className={`result ${result.correct ? 'ok' : 'bad'}`}>
          {result.correct
            ? 'Correct! All clues are satisfied.'
            : `Not quite. ${result.failedClues.length} clue(s) not satisfied (highlighted above).`}
        </div>
      )}

      <div className="actions">
        {!result?.correct && (
          <button className="btn primary" onClick={handleSubmit} disabled={submitting}>
            {submitting ? 'Checking...' : 'Submit'}
          </button>
        )}
        {result && !result.correct && (
          <button className="btn" onClick={handleRetry}>Retry</button>
        )}
        {result?.correct && (
          <button className="btn primary" onClick={onBack}>Choose another puzzle</button>
        )}
      </div>
    </div>
  );
}