const Puzzle = require('../models/Puzzle');
const Attempt = require('../models/Attempt');

exports.getDashboard = async (req, res, next) => {
  try {
    const [puzzles, attempts] = await Promise.all([
      Puzzle.find().select('title difficulty'),
      Attempt.find({ user: req.user._id }).sort({ createdAt: -1 }),
    ]);

    const perPuzzle = puzzles.map((p) => {
      const mine = attempts.filter((a) => a.puzzle.equals(p._id));
      return {
        puzzleId: p._id,
        title: p.title,
        difficulty: p.difficulty,
        attempts: mine.length,
        solved: mine.some((a) => a.correct),
        lastAttempt: mine[0] ? mine[0].createdAt : null,
      };
    });

    const totalAttempts = attempts.length;
    const correctAttempts = attempts.filter((a) => a.correct).length;

    res.json({
      totalAttempts,
      correctAttempts,
      accuracy: totalAttempts ? Math.round((correctAttempts / totalAttempts) * 100) : 0,
      solvedCount: perPuzzle.filter((p) => p.solved).length,
      totalPuzzles: puzzles.length,
      puzzles: perPuzzle,
    });
  } catch (err) { next(err); }
};