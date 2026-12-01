---
title: "SQL Fundamentals"
slug: "mysql/fundamentals"
category: "MySQL & Node.js"
description: "Basic SQL concepts: SELECT, INSERT, UPDATE, DELETE, WHERE, ORDER BY, LIMIT."
difficulty: "beginner"
prerequisites:
  - "Node.js installed"
relatedTopics:
  - "mysql/databases"
  - "mysql/tables"
previousTopic: null
nextTopic: "mysql/databases"
---

# SQL Fundamentals

## SELECT

```sql
SELECT id, name, email FROM users WHERE active = 1 ORDER BY created_at LIMIT 10;
```

## INSERT

```sql
INSERT INTO users (name, email, password) VALUES ('Alice', 'alice@example.com', '$2b$12$K...');
```

## UPDATE

```sql
UPDATE users SET email = 'new@example.com' WHERE id = 1;
```

## DELETE

```sql
DELETE FROM users WHERE id = 123;
```

### Continue

- [Databases](/tutorials/mysql/databases)
- [Tables](/tutorials/mysql/tables)
