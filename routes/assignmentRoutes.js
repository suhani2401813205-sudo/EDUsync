const express = require('express');
const router = express.Router();

const controller = require('../controllers/assignmentController');

router.get('/', controller.getAssignments);
router.post('/add', controller.addAssignment);
router.get('/delete/:id', controller.deleteAssignment);
// Show Edit Form
router.get('/edit/:id', controller.getEditForm);

// Update Assignment
router.post('/edit/:id', controller.updateAssignment);

module.exports = router;