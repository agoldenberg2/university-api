// server.js
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
// Create an Express application
const app = express();
app.use(express.json());
// Connect to the SQLite database
const db = new sqlite3.Database('./database/university.db');

// GET all courses
app.get('/api/courses', (req, res) => {
    db.all("SELECT * FROM courses", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

// GET course by ID
app.get('/api/courses/:id', (req, res) => {
    db.get("SELECT * FROM courses WHERE id = ?", [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(row);
        }
    });
});

// POST new course
app.post('/api/courses', (req, res) => {
    const { courseCode, title, credits, description, semester } = req.body;
// Validate input
    db.run(
        `INSERT INTO courses (courseCode, title, credits, description, semester)
         VALUES (?, ?, ?, ?, ?)`,
        [courseCode, title, credits, description, semester],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.status(201).json({ id: this.lastID });
            }
        }
    );
});

// PUT update course
app.put('/api/courses/:id', (req, res) => {
    const { courseCode, title, credits, description, semester } = req.body;
// Validate input
    db.run(
        `UPDATE courses
         SET courseCode=?, title=?, credits=?, description=?, semester=?
         WHERE id=?`,
        [courseCode, title, credits, description, semester, req.params.id],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ updated: this.changes });
            }
        }
    );
});

// DELETE course
app.delete('/api/courses/:id', (req, res) => {
    db.run(
        `DELETE FROM courses WHERE id=?`,
        [req.params.id],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ deleted: this.changes });
            }
        }
    );
});
// Start the server
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});