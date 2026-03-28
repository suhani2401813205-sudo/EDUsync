// Dashboard Controller

exports.getDashboard = (req, res) => {

    const stats = {
        total: 10,
        completed: 4,
        pending: 5,
        overdue: 1
    };

    const summary = {
        dueToday: 2,
        overdue: 1,
        highPriority: 2,
        dueTomorrow: 1
    };

    res.render('dashboard', {
        stats,
        summary
    });
};