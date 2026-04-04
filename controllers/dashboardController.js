const Dashboard = require('../models/dashboardModel');

exports.getDashboard = async (req, res) => {
    try {
        const [summaryRows] = await Dashboard.getSummary();
        const [statsRows] = await Dashboard.getStats(); // ✅ ADD THIS

        const summary = summaryRows[0];
        const stats = statsRows[0];

        res.render('dashboard', {
            summary,
            stats   // ✅ SEND stats
        });

    } catch (err) {
        console.error(err);
        res.send("Error loading dashboard");
    }
};