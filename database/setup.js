// database/setup.js
const sqlite3 = require('sqlite3').verbose();
// Create a new database (or open it if it already exists)
const db = new sqlite3.Database('./database/university.db', (err) => {
    if (err) {
        console.error(err.message);
    }
    console.log('Connected to university database.');
});
// Create the courses table
db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS courses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            courseCode TEXT NOT NULL,
            title TEXT NOT NULL,
            credits INTEGER NOT NULL,
            description TEXT,
            semester TEXT NOT NULL
        )
    `);
});
// Close the database connection
db.close(() => {
    console.log('Database created successfully.');
});