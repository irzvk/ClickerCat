const express = require('express');
const router = express.Router();
const controller = require('../controllers/authController');

router.get('/register', (req, res) => res.render('pages/register'));
router.post('/register', controller.register);

router.get('/login', (req, res) => res.render('pages/login'));
router.post('/login', controller.login);

router.get('/logout', controller.logout);

module.exports = router;