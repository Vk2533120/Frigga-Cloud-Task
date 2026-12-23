const router = require('express').Router();
const c = require('../controllers/puzzleController');
const requireAuth = require('../middleware/requireAuth');


router.post('/:id/check', requireAuth, c.checkPuzzle);
router.get('/', c.getPuzzles);
router.get('/:id', c.getPuzzleById);
// router.post('/:id/check', c.checkPuzzle);


module.exports = router;