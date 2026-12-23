const mongoose = require('mongoose');
const Puzzle = require('../models/Puzzle');
const Attempt = require('../models/Attempt');
const { validateArrangement, checkArrangement } = require('../utils/checkClues');

// Sends the error response itself and returns null if the puzzle can't be used
async function loadPuzzle(id, res) {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ message: 'Invalid puzzle id' });
    return null;
  }
  const puzzle = await Puzzle.findById(id);
  if (!puzzle) {
    res.status(404).json({ message: 'Puzzle not found' });
    return null;
  }
  return puzzle;
}

exports.getPuzzles = async (req, res, next) => {
  try {
    res.json(await Puzzle.find().sort('order').select('title difficulty seatCount'));
  } catch (err) { next(err); }
};

exports.getPuzzleById = async (req, res, next) => {
  try {
    const puzzle = await loadPuzzle(req.params.id, res);
    if (puzzle) res.json(puzzle);
  } catch (err) { next(err); }
};

exports.checkPuzzle = async (req, res, next) => {
  try {
    const puzzle = await loadPuzzle(req.params.id, res);
    if (!puzzle) return;

    const { arrangement } = req.body;
    const problem = validateArrangement(arrangement, puzzle);
    if (problem) return res.status(400).json({ message: problem });

    const result = checkArrangement(puzzle, arrangement);
    await Attempt.create({ puzzle: puzzle._id, user: req.user._id, arrangement, correct: result.correct });
    res.json(result);
  } catch (err) { next(err); }
};