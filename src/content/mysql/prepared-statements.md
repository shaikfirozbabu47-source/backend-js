---
title: "Prepared Statements"
slug: "mysql/prepared-statements"
category: "MySQL & Node.js"
description: "Parameterized queries using mysql2's execute(sql, params) to prevent SQL injection."
difficulty: "intermediate"
prerequisites:
  - "Connection Pools"
relatedTopics:
  - "mysql/connection-pool"
  - "mysql/sql-injection"
previousTopic: "mysql/connection-pool"
nextTopic: "mysql/sql-injection"
---

# Prepared Statements

## Safe query example

```js
const [rows] = await pool.execute(
  'SELECT * FROM users WHERE email = ? AND active = ?',
  [emailValue, activeFlag]
);
```

## Named parameters (mysql2 v3+)

```js
const [rows] = await pool.execute(
  'SELECT * FROM users WHERE email = :email',
  { email: emailValue }
);
```

## Why prepared statements prevent injection

- The SQL code is sent to MySQL once, with placeholders.
- Values are sent later and properly escaped by the driver.
- No string concatenation of user input occurs.

### Continue

- [SQL Injection Prevention](/tutorials/mysql/sql-injection)
