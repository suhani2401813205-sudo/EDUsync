const express = require('express');
const router = express.Router();
const controller = require('../controllers/quizController');

router.get('/', controller.getQuizzes);
router.post('/add', controller.addQuiz);
router.get('/delete/:id', controller.deleteQuiz);

module.exports = router;