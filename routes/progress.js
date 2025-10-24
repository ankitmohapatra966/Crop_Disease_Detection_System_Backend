const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { getProgress, upsertProgress } = require('../controllers/progressController');

router.get('/:taskKey', auth(true), getProgress);
router.put('/:taskKey', auth(true), upsertProgress);

module.exports = router;


