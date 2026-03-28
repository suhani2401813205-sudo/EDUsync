const db = require('../config/db');

// Get all quizzes
exports.getAllQuizzes = (callback) => {
    db.query("SELECT * FROM quizzes ORDER BY due_date ASC", callback);
};

// Add quiz
exports.addQuiz = (data, callback) => {
    const sql = `INSERT INTO quizzes (subject, topic, due_date, marks, status)
                 VALUES (?, ?, ?, ?, ?)`;
    const status = "Pending";
    const marks = data.marks || 0;
    db.query(sql, [data.subject, data.topic, data.due_date, marks, status], callback);
};

// Delete quiz
exports.deleteQuiz = (id, callback) => {
    db.query("DELETE FROM quizzes WHERE id = ?", [id], callback);
};

// Analytics methods
exports.getStatusAnalytics = () => {
    return db.promise().query(`
        SELECT status, COUNT(*) as count
        FROM quizzes
        GROUP BY status
    `);
};

exports.getSubjectAnalytics = () => {
    return db.promise().query(`
        SELECT subject, AVG(marks) as avgMarks
        FROM quizzes
        GROUP BY subject
    `);
};