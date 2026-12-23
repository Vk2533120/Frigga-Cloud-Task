require('dotenv').config();
const mongoose = require('mongoose');
const Puzzle = require('../models/Puzzle');
const { checkArrangement } = require('../utils/checkClues');
const puzzles = require('./puzzleData');

// Tries every possible seating and counts how many satisfy all the clues
function countSolutions(puzzle) {
  let count = 0;
  const arrangement = [];
  const used = new Set();

  const place = () => {
    if (arrangement.length === puzzle.seatCount) {
      if (checkArrangement(puzzle, arrangement).correct) count++;
      return;
    }
    for (const name of puzzle.people) {
      if (used.has(name)) continue;
      used.add(name);
      arrangement.push(name);
      place();
      arrangement.pop();
      used.delete(name);
    }
  };

  place();
  return count;
}

function verifyAll() {
  const titles = new Set();
  for (const p of puzzles) {
    if (titles.has(p.title)) throw new Error(`Duplicate title: ${p.title}`);
    titles.add(p.title);

    for (const c of p.clues) {
      if (![c.a, c.b].filter(Boolean).every((n) => p.people.includes(n)))
        throw new Error(`"${p.title}" has a clue with an unknown name: ${c.text}`);
    }
    const solutions = countSolutions(p);
    if (solutions !== 1)
      throw new Error(`"${p.title}" has ${solutions} solutions (it must have exactly 1)`);
  }
}

(async () => {
  try {
    verifyAll();
    console.log(`All ${puzzles.length} puzzles have exactly one solution`);

    await mongoose.connect(process.env.MONGO_URI);
    // Upsert by title so existing puzzles keep their ids (and your saved attempts stay linked)
    await Puzzle.bulkWrite(
      puzzles.map((p) => ({
        updateOne: { filter: { title: p.title }, update: { $set: p }, upsert: true },
      }))
    );
    await Puzzle.deleteMany({ title: { $nin: puzzles.map((p) => p.title) } });
    console.log(`Seeded ${puzzles.length} puzzles`);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();