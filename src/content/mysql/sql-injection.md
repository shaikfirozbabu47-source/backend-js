---
title: "SQL Injection Prevention"
slug: "mysql/sql-injection"
category: "MySQL & Node.js"
description: "Best practices and common pitfalls to avoid SQL injection in Node.js applications."
difficulty: "intermediate"
prerequisites:
  - "Prepared Statements"
relatedTopics:
  - "mysql/prepared-statements"
previousTopic: "mysql/prepared-statements"
nextTopic: null
---

# SQL Injection Prevention

## Never concatenate user input into SQL strings

❌ **Bad**

```js
const sql = `SELECT * FROM users WHERE id = ${userId}`; // vulnerable
```

✅ **Good** – use parameterized queries (prepared statements) as shown in the **Prepared Statements** topic.

## Additional defense layers

- Use an ORM or query builder that abstracts parameter binding (e.g., Sequelize, Prisma).
- Validate and whitelist input (e.g., ensure `id` is a positive integer).
- Apply the principle of least privilege: database user should have only necessary permissions (no `DROP`, `ALTER`, etc.).
- Enable database-level protections (e.g., MySQL's `sql_safe_updates`, limit `SHOW` commands).
- Log suspicious queries for monitoring.

## Example of a safe login query

```js
async function login(email, password) {
  const [rows] = await pool.execute(
    'SELECT id, password_hash FROM users WHERE email = ?',
    [email]
  );
  // compare password hash...
}
```

### 📌 Checklist

- [ ] All user‑derived values use `?` placeholders or named parameters.
- [ ] No string interpolation (`${}`) inside SQL templates.
- [ ] Database user has minimal privileges.
- [ ] Input validation/whitelisting where appropriate.
