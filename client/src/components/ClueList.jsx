export default function ClueList({ clues, failedClues = [] }) {
  return (
    <section className="panel">
      <h3>Clues</h3>
      <ol className="clues">
        {clues.map((clue) => (
          <li key={clue.text} className={failedClues.includes(clue.text) ? 'failed' : ''}>
            {clue.text}
          </li>
        ))}
      </ol>
    </section>
  );
}