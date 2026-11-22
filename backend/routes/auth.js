const router = require('express').Router();
const actions = require('../controllers/authController');
const { auth } = require('../middleware/auth');

router.post('/signup', actions.register);
router.post('/signin', actions.login);
router.get('/signout', actions.logout);
router.get('/me', auth, actions.currentUser);

module.exports = router;
