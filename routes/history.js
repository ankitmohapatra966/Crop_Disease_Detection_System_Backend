const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { listHistory, addHistory } = require('../controllers/historyController');

router.get('/', auth(true), listHistory);
router.post('/', auth(true), addHistory);

module.exports = router;


