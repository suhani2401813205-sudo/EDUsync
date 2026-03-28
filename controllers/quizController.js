const quizModel = require('../models/quizModel');

// Show all quizzes
exports.getQuizzes = (req, res) => {
    quizModel.getAllQuizzes((err, results) => {
        if (err) throw err;
        res.render('quizzes', { quizzes: results });
    });
};

// Add new quiz
exports.addQuiz = (req, res) => {
    quizModel.addQuiz(req.body, (err, result) => {
        if (err) throw err;
        res.redirect('/quizzes');
    });
};

// Delete a quiz
exports.deleteQuiz = (req, res) => {
    const id = req.params.id;
    quizModel.deleteQuiz(id, (err, result) => {
        if (err) throw err;
        res.redirect('/quizzes');
    });
};