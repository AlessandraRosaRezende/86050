const express = require('express');
const { checkNotAuth, showLogin, showCurrent, showRegister } = require('../controllers/views.controller');
// const passport = require('passport');
const { passportCall } = require('../utils/auth');

const router = express.Router();

router.get('/login', checkNotAuth, showLogin);
router.get('/register', checkNotAuth, showRegister);
// router.get('/current', passport.authenticate('jwt', { session: false, failureRedirect: '/users/login' }), showCurrent);
router.get('/current', passportCall('jwt'), showCurrent)

module.exports = router;
