const express = require('express');
const router = express.Router();

const controller = require('../controllers/assignmentController');

router.get('/', controller.getAssignments);
router.post('/add', controller.addAssignment);
router.get('/delete/:id', controller.deleteAssignment);

module.exports = router;