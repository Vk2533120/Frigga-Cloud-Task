const router = require('express').Router();
const c = require('../controllers/puzzleController');

router.get('/', c.getPuzzles);
router.get('/:id', c.getPuzzleById);
router.post('/:id/check', c.checkPuzzle);

module.exports = router;