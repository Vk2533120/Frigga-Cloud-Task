function validateArrangement(arrangement, puzzle) {
  if (!Array.isArray(arrangement)) return 'arrangement must be an array of names';
  if (arrangement.length !== puzzle.seatCount)
    return `arrangement must fill exactly ${puzzle.seatCount} seats`;
  if (new Set(arrangement).size !== arrangement.length) return 'a person is used more than once';
  if (!arrangement.every((name) => puzzle.people.includes(name)))
    return 'arrangement contains an unknown person';
  return null;
}

function checkClue(clue, seatOf, seatCount) {
  const posA = seatOf[clue.a];
  const posB = seatOf[clue.b];
  switch (clue.kind) {
    case 'adjacent':          return Math.abs(posA - posB) === 1;
    case 'immediatelyLeftOf': return posA + 1 === posB;
    case 'leftOf':            return posA < posB;
    case 'endSeat':           return posA === 1 || posA === seatCount;
    case 'atSeat':            return posA === clue.seat;
    default:                  return false;
  }
}

function checkArrangement(puzzle, arrangement) {
  const seatOf = {};
  arrangement.forEach((name, i) => { seatOf[name] = i + 1; });
  const failedClues = puzzle.clues
    .filter((c) => !checkClue(c, seatOf, puzzle.seatCount))
    .map((c) => c.text);
  return { correct: failedClues.length === 0, failedClues };
}

module.exports = { validateArrangement, checkArrangement };