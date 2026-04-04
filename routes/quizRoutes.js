const express = require('express');
const router = express.Router();
const controller = require('../controllers/quizController');

router.get('/', controller.getQuizzes);
router.post('/add', controller.addQuiz);
router.get('/delete/:id', controller.deleteQuiz);
router.get('/edit/:id', controller.getEditQuiz);     // open form
router.post('/edit/:id', controller.updateQuiz);    // save changes


module.exports = router;