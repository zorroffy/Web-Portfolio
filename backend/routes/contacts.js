const router = require('express').Router();
const Contact = require('../models/Contact');
const actions = require('../controllers/crud')(Contact, 'Contact');
const { auth, adminOnly } = require('../middleware/auth');

// anyone can send a message from the contact form
router.post('/', actions.create);

// only the admin can view and manage the messages
router.get('/', auth, adminOnly, actions.listAll);
router.get('/:id', auth, adminOnly, actions.get);
router.put('/:id', auth, adminOnly, actions.update);
router.delete('/:id', auth, adminOnly, actions.rmv);

module.exports = router;
