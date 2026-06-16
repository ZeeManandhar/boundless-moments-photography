const express = require('express');
const createCrudController = require('../controllers/crudController');
const TeamMember = require('../models/TeamMember');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();
const controller = createCrudController(TeamMember);

router.get('/', controller.getAll);
router.post('/', protect, upload.single('image'), controller.create);
router.put('/:id', protect, upload.single('image'), controller.update);
router.delete('/:id', protect, controller.remove);

module.exports = router;
