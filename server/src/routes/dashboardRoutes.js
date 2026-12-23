const router = require('express').Router();
const { getDashboard } = require('../controllers/dashboardController');
const requireAuth = require('../middleware/requireAuth');

router.get('/', requireAuth, getDashboard);

module.exports = router;