const db = require('../config/db');

// Get all assignments
exports.getAll = (callback) => {
    db.query("SELECT * FROM assignments ORDER BY due_date ASC", callback);
};

// Add assignment
exports.add = (data, callback) => {
    const sql = `INSERT INTO assignments (title, subject, due_date, status, priority, marks)
                 VALUES (?, ?, ?, ?, ?, ?)`;
    const marks = data.marks || 0;
    db.query(sql, [data.title, data.subject, data.due_date, data.status, data.priority, marks], callback);
};

// Delete assignment
exports.delete = (id, callback) => {
    db.query("DELETE FROM assignments WHERE id = ?", [id], callback);
};

// Analytics methods
exports.getStatusAnalytics = () => {
    return db.promise().query(`
        SELECT status, COUNT(*) as count
        FROM assignments
        GROUP BY status
    `);
};

exports.getSubjectAnalytics = () => {
    return db.promise().query(`
        SELECT subject, AVG(marks) as avgMarks
        FROM assignments
        GROUP BY subject
    `);
};