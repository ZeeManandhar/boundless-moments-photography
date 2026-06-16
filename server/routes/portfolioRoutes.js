const express = require('express');
const createCrudController = require('../controllers/crudController');
const PortfolioItem = require('../models/PortfolioItem');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();
const controller = createCrudController(PortfolioItem);

router.get('/', controller.getAll);
router.post('/', protect, upload.single('image'), controller.create);
router.put('/:id', protect, upload.single('image'), controller.update);
router.delete('/:id', protect, controller.remove);

module.exports = router;
