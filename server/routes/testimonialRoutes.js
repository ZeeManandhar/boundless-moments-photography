const express = require('express');
const createCrudController = require('../controllers/crudController');
const Testimonial = require('../models/Testimonial');
const { protect } = require('../middleware/auth');

const router = express.Router();
const controller = createCrudController(Testimonial);

router.get('/', controller.getAll);
router.post('/', protect, controller.create);
router.put('/:id', protect, controller.update);
router.delete('/:id', protect, controller.remove);

module.exports = router;
