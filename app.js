const express = require('express');
const path = require('path');

const app = express();

// Routes
const dashboardRoutes = require('./routes/dashboardRoutes');
const assignmentRoutes = require('./routes/assignmentRoutes');
const quizRoutes = require('./routes/quizRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static
app.use(express.static(path.join(__dirname, 'public')));

// View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Route Use
app.use('/', dashboardRoutes);
app.use('/assignments', assignmentRoutes);
app.use('/quizzes', quizRoutes);
app.use('/analytics', analyticsRoutes);

// Server
app.listen(3000, () => {
    console.log(" Server running on http://localhost:3000");
});