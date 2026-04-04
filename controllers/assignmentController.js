const Assignment = require('../models/assignmentModel');

// Show page
exports.getAssignments = (req, res) => {
    Assignment.getAll((err, results) => {
        if (err) throw err;
        res.render('assignments', { assignments: results });
    });
};

// Add
exports.addAssignment = (req, res) => {
    const data = req.body;

    // 🔥 IMPORTANT FIX
    data.status = 'Pending';

    Assignment.add(data, (err) => {
        if (err) throw err;
        res.redirect('/assignments');
    });
};
// Delete
exports.deleteAssignment = (req, res) => {
    Assignment.delete(req.params.id, (err) => {
        if (err) throw err;
        res.redirect('/assignments');
    });
};

const db = require('../config/db');

// Show edit page
exports.getEditForm = (req, res) => {
    const id = req.params.id;

    db.query('SELECT * FROM assignments WHERE id=?', [id], (err, result) => {
        if (err) throw err;

        res.render('editAssignment', {
            assignment: result[0]
        });
    });
};

// Update data
exports.updateAssignment = (req, res) => {
    const id = req.params.id;
    const { title, subject, due_date, status, priority } = req.body;

    const query = `
        UPDATE assignments
        SET title=?, subject=?, due_date=?, status=?, priority=?
        WHERE id=?
    `;

    db.query(query, [title, subject, due_date, status, priority, id], (err) => {
        if (err) throw err;

        res.redirect('/assignments');
    });
};