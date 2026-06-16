const express = require('express');
const createMessageController = require('../controllers/messageController');
const ContactMessage = require('../models/ContactMessage');
const { protect } = require('../middleware/auth');

const router = express.Router();
const controller = createMessageController(ContactMessage);

router.post('/', controller.create);
router.get('/', protect, controller.getAll);
router.put('/:id', protect, controller.update);
router.delete('/:id', protect, controller.remove);

module.exports = router;
