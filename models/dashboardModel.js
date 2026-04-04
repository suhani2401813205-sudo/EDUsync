const db = require('../config/db');

// 🔹 Combined Stats
// 🔹 Combined Stats
exports.getStats = () => {
    return db.promise().query(`
        SELECT 
            (SELECT COUNT(*) FROM assignments) + 
            (SELECT COUNT(*) FROM quizzes) AS total,

            (SELECT COUNT(*) FROM assignments WHERE status='Completed') +
            (SELECT COUNT(*) FROM quizzes WHERE status='Completed') AS completed,

            (SELECT COUNT(*) FROM assignments WHERE status='Pending') +
            (SELECT COUNT(*) FROM quizzes WHERE status='Pending') AS pending,

            (SELECT COUNT(*) FROM assignments 
                WHERE due_date < CURDATE() AND status != 'Completed') +
            (SELECT COUNT(*) FROM quizzes 
                WHERE due_date < CURDATE() AND status != 'Completed') AS overdue
    `);
};

// 🔹 Combined Summary
exports.getSummary = () => {
    return db.promise().query(`
        SELECT 
            COUNT(CASE WHEN due_date = CURDATE() THEN 1 END) AS dueToday,

            COUNT(CASE WHEN due_date = CURDATE() + INTERVAL 1 DAY THEN 1 END) AS dueTomorrow,

            COUNT(CASE 
                WHEN due_date < CURDATE() AND status != 'Completed' 
                THEN 1 
            END) AS overdue,

            COUNT(CASE WHEN priority = 'High' THEN 1 END) AS highPriority

        FROM (
            -- Assignments
            SELECT due_date, status, priority FROM assignments

            UNION ALL

            -- Quizzes (no priority → default Low)
            SELECT due_date, status, 'Low' as priority FROM quizzes

        ) AS all_tasks
    `);
};