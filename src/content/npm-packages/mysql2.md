---
title: "Mysql2"
slug: "npm-packages/mysql2"
category: "npm Packages"
description: "Fast MySQL client for Node.js with Promise support and prepared statements."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Mysql2

| Section | Details |
|---|---|
| **What it does** | Fast, native MySQL client for Node.js; supports promises, async/await, and prepared statements. |
| **Why needed** | Provides reliable database connectivity for relational data; `mysql2` is the actively maintained fork of the classic `mysql` package with better performance and Promise support. |
| **Installation** | ```bash\nnpm i mysql2\n```<br>*(v3.11.0 as of 2026, MIT)* |
| **Configuration** | Create a connection pool:<br>`import mysql from 'mysql2/promise';`<br>`const pool = mysql.createPool({ host: process.env.DB_HOST, user: process.env.DB_USER, password: process.env.DB_DB, database: process.env.DB_NAME });\n`\n(Use `promise()` API for async/await.) |
| **Working example** | ```js\nimport 'dotenv/config';\nimport mysql from 'mysql2/promise';\nimport express from 'express';\n\nconst app = express();\napp.use(express.json());\n\napp.get('/users', async (req, res) => {\n  try {\n    const [rows] = await pool.execute('SELECT id, name FROM users');\n    res.json(rows);\n  } catch (err) {\n    console.error(err);\n    res.status(500).json({ error: 'DB error' });\n  }\n});\n\napp.listen(3000, () => console.log('Listening on 3000'));\n``` |
| **Common use cases** | - Simple CRUD operations.<br>- Connection pooling for high concurrency.\n- Executing parameterized queries to prevent SQL injection. |
| **Common errors** | - `ECONNREFUSED` – check host, port, and that MySQL is running.\n- `ER_ACCESS_DENIED error` – wrong username/password.\n- `Too many connections` – increase pool size or handle connections properly (always `release`).\n- `Query timeout exceeded` – optimize query or increase timeout. |
| **Security considerations** | - **Always use parameterized queries** (via `?` placeholders); never concatenate user input into SQL strings.\n- Store DB credentials in `.env`, never hard‑code.\n- Restrict database user privileges (e.g., read‑only for API endpoints that only fetch data).\n- Enable SSL/TLS when connecting to remote RDS instances.\n- Log queries at DEBUG level only; never log full queries with bound data in production. |
