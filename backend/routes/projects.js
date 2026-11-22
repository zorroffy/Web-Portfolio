const router = require('express').Router();
const Project = require('../models/Project');
const actions = require('../controllers/crud')(Project, 'Project');
const { auth, adminOnly } = require('../middleware/auth');

router.get('/', auth, actions.listAll);
router.get('/:id', auth, actions.get);
router.post('/', auth, adminOnly, actions.create);
router.put('/:id', auth, adminOnly, actions.update);
router.delete('/:id', auth, adminOnly, actions.rmv);

module.exports = router;
