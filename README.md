# University Course API

This project is an Express.js REST API integrated with a SQLite database.

## Features

- SQLite database (university.db)
- Courses table with realistic data
- Full CRUD operations
- RESTful API structure

## Endpoints

GET /api/courses  
GET /api/courses/:id  
POST /api/courses  
PUT /api/courses/:id  
DELETE /api/courses/:id  

## How to Run

1. npm install
2. node database/setup.js
3. node database/seed.js
4. node server.js

Server runs on:
http://localhost:3000