const router = require('express').Router();
const Education = require('../models/Education');
const actions = require('../controllers/crud')(Education, 'Education');
const { auth, adminOnly } = require('../middleware/auth');

// anyone logged in can view this, but only the admin can make changes
router.get('/', auth, actions.listAll);
router.get('/:id', auth, actions.get);
router.post('/', auth, adminOnly, actions.create);
router.put('/:id', auth, adminOnly, actions.update);
router.delete('/:id', auth, adminOnly, actions.rmv);

module.exports = router;
