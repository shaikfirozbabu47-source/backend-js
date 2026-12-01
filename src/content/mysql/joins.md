---
title: "Joins"
slug: "mysql/joins"
category: "MySQL & Node.js"
description: "INNER JOIN, LEFT JOIN, RIGHT JOIN, and CROSS JOIN with ON and USING clauses."
difficulty: "beginner"
prerequisites:
  - "Keys & Constraints"
relatedTopics:
  - "mysql/keys"
  - "mysql/indexes"
previousTopic: "mysql/keys"
nextTopic: "mysql/indexes"
---

# Joins

## INNER JOIN

```sql
SELECT u.name, o.order_id, o.total
FROM users u
INNER JOIN orders o ON u.id = o.user_id;
```

## LEFT JOIN (keep all rows from left table)

```sql
SELECT u.name, o.order_id
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;
```

## RIGHT JOIN

```sql
SELECT u.name, o.order_id
FROM users u
RIGHT JOIN orders o ON u.id = o.user_id;
```

## CROSS JOIN (cartesian product)

```sql
SELECT u.name, o.product
FROM users u
CROSS JOIN products o;
```

### Continue

- [Indexes](/tutorials/mysql/indexes)
