const assignmentModel = require('../models/assignmentModel');
const quizModel = require('../models/quizModel');

exports.getAnalytics = async (req, res) => {
    try {
        // Assignments analytics
        const [assignmentStatus] = await assignmentModel.getStatusAnalytics();
        const [assignmentSubjects] = await assignmentModel.getSubjectAnalytics();

        // Quizzes analytics
        const [quizStatus] = await quizModel.getStatusAnalytics();
        const [quizSubjects] = await quizModel.getSubjectAnalytics();

        // Render page
        res.render('analytics', {
            assignmentStatus,
            assignmentSubjects,
            quizStatus,
            quizSubjects
        });
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
};