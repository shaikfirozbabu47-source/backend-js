---
title: "Keys & Constraints"
slug: "mysql/keys"
category: "MySQL & Node.js"
description: "Primary keys, foreign keys, unique constraints, check constraints, and default values."
difficulty: "beginner"
prerequisites:
  - "Tables"
relatedTopics:
  - "mysql/tables"
  - "mysql/joins"
previousTopic: "mysql/tables"
nextTopic: "mysql/joins"
---

# Keys & Constraints

## Primary Key

```sql
id INT AUTO_INCREMENT PRIMARY KEY,
```

## Foreign Key (referencing another table)

```sql
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

## Unique Constraint

```sql
email VARCHAR(150) UNIQUE,
```

## Check Constraint (MySQL 8.0.16+)

```sql
score INT CHECK (score BETWEEN 0 AND 100),
```

## Default Value

```sql
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
```

### Continue

- [Joins](/tutorials/mysql/joins)
