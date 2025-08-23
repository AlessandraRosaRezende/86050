const express = require('express');
const { showRegister, showLogin, showCurrent, checkAuth, checkNotAuth } = require('../controllers/view.controller')
const router = express.Router();

router.get('/register', showRegister);
router.get('/login', checkNotAuth, showLogin);
router.get('/current', checkAuth, showCurrent)

module.exports = router;