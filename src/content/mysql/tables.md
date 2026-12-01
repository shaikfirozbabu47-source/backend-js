---
title: "Tables"
slug: "mysql/tables"
category: "MySQL & Node.js"
description: "Creating tables with columns, data types, and basic constraints."
difficulty: "beginner"
prerequisites:
  - "Databases"
relatedTopics:
  - "mysql/fundamentals"
  - "mysql/keys"
previousTopic: "mysql/databases"
nextTopic: "mysql/keys"
---

# Tables

## Create a table

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Describe a table

```sql
DESCRIBE users;
```

## Drop a table

```sql
DROP TABLE users;
```

### Continue

- [Keys & Constraints](/tutorials/mysql/keys)
