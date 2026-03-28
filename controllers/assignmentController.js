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
    Assignment.add(req.body, (err) => {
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