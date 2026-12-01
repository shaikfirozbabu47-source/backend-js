---
title: "Indexes"
slug: "mysql/indexes"
category: "MySQL & Node.js"
description: "Creating indexes, understanding BTREE vs HASH, and when to add/remove indexes for performance."
difficulty: "intermediate"
prerequisites:
  - "Joins"
relatedTopics:
  - "mysql/joins"
  - "mysql/relationships"
previousTopic: "mysql/joins"
nextTopic: "mysql/relationships"
---

# Indexes

## Create a simple index

```sql
CREATE INDEX idx_email ON users(email);
```

## Composite index

```sql
CREATE INDEX idx_name_email ON users(name, email);
```

## View existing indexes

```sql
SHOW INDEX FROM users;
```

## When to avoid indexes

- Very small tables.
- Columns with high NULL ratio.
- Frequently updated columns where index maintenance outweighs read benefit.

### Continue

- [Relationships](/tutorials/mysql/relationships)
