const express = require('express');
const createMessageController = require('../controllers/messageController');
const Booking = require('../models/Booking');
const { protect } = require('../middleware/auth');

const router = express.Router();
const controller = createMessageController(Booking);

router.post('/', controller.create);
router.get('/', protect, controller.getAll);
router.put('/:id', protect, controller.update);
router.delete('/:id', protect, controller.remove);

module.exports = router;
