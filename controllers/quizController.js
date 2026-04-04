const quizModel = require('../models/quizModel');
const db = require('../config/db');

// Show all quizzes
exports.getQuizzes = (req, res) => {
    quizModel.getAllQuizzes((err, results) => {
        if (err) throw err;
        res.render('quizzes', { quizzes: results });
    });
};

// Add new quiz
exports.addQuiz = (req, res) => {
    const data = req.body;

    // 🔥 MUST ADD THIS
    data.status = 'Pending';

    Quiz.add(data, (err) => {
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



// 🟢 Show Edit Form
exports.getEditQuiz = (req, res) => {
    const id = req.params.id;

    db.query('SELECT * FROM quizzes WHERE id=?', [id], (err, result) => {
        if (err) throw err;

        res.render('editQuiz', {
            quiz: result[0]
        });
    });
};

// 🟢 Update Quiz
exports.updateQuiz = (req, res) => {
    const id = req.params.id;
    const { subject, topic, due_date, status, marks } = req.body;

    const query = `
        UPDATE quizzes
        SET subject=?, topic=?, due_date=?, status=?, marks=?
        WHERE id=?
    `;

    db.query(query, [subject, topic, due_date, status, marks, id], (err) => {
        if (err) throw err;

        res.redirect('/quizzes');
    });
};