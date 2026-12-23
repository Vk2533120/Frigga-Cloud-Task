import { useState } from 'react';
import PuzzleList from './components/PuzzleList';
import PuzzlePage from './components/PuzzlePage';

export default function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Seating Arrangement Puzzles</h1>
        <p>Read the clues, drag each person into a seat, then submit.</p>
      </header>
      <main>
        {selectedId ? (
          <PuzzlePage id={selectedId} onBack={() => setSelectedId(null)} />
        ) : (
          <PuzzleList onSelect={setSelectedId} />
        )}
      </main>
    </div>
  );
}