const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/courses.controller');
const validateCourse = require('../middlewares/validateCourse');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', validateCourse, ctrl.create);
router.put('/:id', validateCourse, ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
