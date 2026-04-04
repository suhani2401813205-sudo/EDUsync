const db = require('../config/db');

// 🔹 Get all assignments
exports.getAll = (callback) => {
    db.query("SELECT * FROM assignments ORDER BY due_date ASC", callback);
};

// 🔹 Add assignment
exports.add = (data, callback) => {
    const sql = `
        INSERT INTO assignments (title, subject, due_date, status, priority)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [
        data.title,
        data.subject,
        data.due_date,
        data.status || 'Pending',   // ✅ fix
        data.priority
    ], callback);
};

// 🔹 Delete assignment
exports.delete = (id, callback) => {
    db.query("DELETE FROM assignments WHERE id = ?", [id], callback);
};

// 🔹 Get one assignment (for edit)
exports.getById = (id, callback) => {
    db.query("SELECT * FROM assignments WHERE id = ?", [id], callback);
};

// 🔹 Update assignment
exports.update = (id, data, callback) => {
    const sql = `
        UPDATE assignments
        SET title=?, subject=?, due_date=?, status=?, priority=?
        WHERE id=?
    `;

    db.query(sql, [
        data.title,
        data.subject,
        data.due_date,
        data.status,
        data.priority,
        id
    ], callback);
};


// 🔥 ANALYTICS (FIXED)

// Status Analytics (with overdue logic)
exports.getStatusAnalytics = () => {
    return db.promise().query(`
        SELECT 
            CASE 
                WHEN due_date < CURDATE() AND status != 'Completed' THEN 'Overdue'
                ELSE status
            END AS status,
            COUNT(*) as count
        FROM assignments
        GROUP BY 
            CASE 
                WHEN due_date < CURDATE() AND status != 'Completed' THEN 'Overdue'
                ELSE status
            END
    `);
};
// Subject Performance (REMOVE if not needed)
exports.getSubjectAnalytics = () => {
    return db.promise().query(`
        SELECT subject, COUNT(*) as total
        FROM assignments
        GROUP BY subject
    `);
};