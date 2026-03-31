const express = require('express');
const router = express.Router();
const controller = require('../controllers/gameController');

router.get('/', controller.gamePage);
router.post('/click', controller.click);
router.post('/upgrade', controller.buyUpgrade);

module.exports = router;