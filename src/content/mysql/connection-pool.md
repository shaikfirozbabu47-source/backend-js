---
title: "Connection Pools"
slug: "mysql/connection-pool"
category: "MySQL & Node.js"
description: "Using mysql2's createPool and createPoolCluster to manage connections efficiently."
difficulty: "intermediate"
prerequisites:
  - "Relationships"
relatedTopics:
  - "mysql/relationships"
  - "mysql/prepared-statements"
previousTopic: "mysql/relationships"
nextTopic: "mysql/prepared-statements"
---

# Connection Pools

## Creating a pool

```js
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  maxIdle: 5,
  idleTimeout: 30000, // 30 seconds
  queueLimit: 0,
});
```

## Acquiring a connection

```js
async function getUserById(id) {
  const connection = await pool.getConnection();
  try {
    const [rows] = await connection.execute('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0];
  } finally {
    connection.release(); // always release back to pool
  }
}
```

## Pool events

```js
pool.on('acquire', () => console.log('Connection acquired'));
pool.on('release', () => console.log('Connection released'));
pool.on('error', (err) => console.error('Pool error', err));
```

### Continue

- [Prepared Statements](/tutorials/mysql/prepared-statements)
