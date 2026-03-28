const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '9764',  // 👈 put your MySQL password
    database: 'edusync'
});

db.connect((err) => {
    if (err) {
        console.log(" DB Connection Failed:", err);
    } else {
        console.log(" MySQL Connected...");
    }
});

module.exports = db;