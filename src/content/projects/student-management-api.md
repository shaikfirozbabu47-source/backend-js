---
title: "Student Management API"
slug: "projects/student-management-api"
category: "Projects"
description: "A REST API for managing students with MySQL persistence."
difficulty: "intermediate"
prerequisites:
  - "Express.js"
  - "MySQL"
relatedTopics:
  - "mysql/connection-pool"
previousTopic: "projects/crud-rest-api"
nextTopic: "projects/authentication-api"
---

# Project 3: Student Management API

## 1. Problem Statement

Build a REST API to manage student records stored in MySQL, supporting CRUD operations with validation and connection pooling.

## 2. Requirements

- `GET /students` — list all students.
- `GET /students/:id` — get one student.
- `POST /students` — create student (name, email required; email unique).
- `PUT /students/:id` — update student.
- `DELETE /students/:id` — delete student.
- Use prepared statements to prevent SQL injection.

## 3. Technologies Used

- Node.js, Express
- MySQL via `mysql2/promise`
- dotenv for configuration

## 4. Folder Structure

```
student-management-api/
├── server.js
├── db.js
├── routes/students.js
├── .env
├── package.json
```

## 5. Installation Instructions

```bash
mkdir student-management-api && cd student-management-api
npm init -y
npm i express mysql2 dotenv
```

Create database and table:

```sql
CREATE DATABASE school;
USE school;
CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## 6. Implementation Steps

1. Configure `.env` with DB credentials.
2. Create connection pool in `db.js`.
3. Implement routes with prepared statements.
4. Mount routes and start server.

## 7. Complete Source Code

```js
// .env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=secret
DB_NAME=school
PORT=3000
```

```js
// db.js
const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
});

module.exports = pool;
```

```js
// routes/students.js
const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM students');
  res.json(rows);
});

router.get('/:id', async (req, res) => {
  const [rows] = await pool.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
  res.json(rows[0]);
});

router.post('/', async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'name and email required' });
  try {
    const [result] = await pool.execute(
      'INSERT INTO students (name, email) VALUES (?, ?)',
      [name, email],
    );
    res.status(201).json({ id: result.insertId, name, email });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Email already exists' });
    res.status(500).json({ error: 'Database error' });
  }
});

router.put('/:id', async (req, res) => {
  const { name, email } = req.body;
  const [result] = await pool.execute(
    'UPDATE students SET name = COALESCE(?, name), email = COALESCE(?, email) WHERE id = ?',
    [name, email, req.params.id],
  );
  if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
  res.json({ id: Number(req.params.id), name, email });
});

router.delete('/:id', async (req, res) => {
  const [result] = await pool.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
  if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});

module.exports = router;
```

```js
// server.js
const express = require('express');
require('dotenv').config();
const studentRoutes = require('./routes/students');

const app = express();
app.use(express.json());
app.use('/students', studentRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server on http://localhost:${process.env.PORT || 3000}`);
});
```

## 8. Explanation of Important Files

- `db.js`: Creates a connection pool for efficient DB access.
- `routes/students.js`: CRUD handlers using prepared statements.
- `server.js`: Wires middleware and routes.

## 9. API Testing Instructions

```bash
curl http://localhost:3000/students
curl -X POST http://localhost:3000/students -H 'Content-Type: application/json' -d '{"name":"Alice","email":"alice@example.com"}'
curl http://localhost:3000/students/1
curl -X PUT http://localhost:3000/students/1 -H 'Content-Type: application/json' -d '{"name":"Alice Smith"}'
curl -X DELETE http://localhost:3000/students/1
```

## 10. Expected Results

- Students persisted in MySQL.
- Duplicate email returns 409.
- Missing student returns 404.

## 11. Common Errors

- `ECONNREFUSED`: MySQL not running or wrong host.
- `ER_ACCESS_DENIED`: wrong credentials.
- `ER_NO_SUCH_TABLE`: run the CREATE TABLE script.