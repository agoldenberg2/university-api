// database/seed.js
const sqlite3 = require('sqlite3').verbose();
// Open the database connection
const db = new sqlite3.Database('./database/university.db');
// Insert sample courses into the database
db.serialize(() => {
    const insert = `
        INSERT INTO courses (courseCode, title, credits, description, semester)
        VALUES (?, ?, ?, ?, ?)
    `;
// Sample course data
    const courses = [
        ['CS101', 'Intro Programming', 3, 'Learn Python basics', 'Fall 2024'],
        ['BIO120', 'General Biology', 3, 'Introduction to biological principles', 'Fall 2024'],
        ['MATH150', 'Calculus I', 4, 'Basic calculus', 'Fall 2024'],
        ['ENG101', 'Composition I', 3, 'Academic writing and critical thinking', 'Spring 2025'],
        ['ME210', 'Thermodynamics', 3, 'Principles of thermodynamics and heat transfer', 'Spring 2025'],
        ['CS301', 'Database Systems', 3, 'Design and implementation of database systems', 'Fall 2024'],
        ['PHYS201', 'Physics II', 4, 'Electricity, magnetism, and modern physics', 'Spring 2025'],
        ['CS201', 'Data Structures', 4, 'Study of fundamental data structures and algorithms', 'Spring 2025']
    ];
// Insert each course into the database
    courses.forEach(course => {
        db.run(insert, course);
    });
// Log success message
    console.log('Courses inserted successfully.');
});
// Close the database connection
db.close();