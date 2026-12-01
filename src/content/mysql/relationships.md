---
title: "Relationships"
slug: "mysql/relationships"
category: "MySQL & Node.js"
description: "One‑to‑one, one‑to‑many, and many‑to‑many relationships using foreign keys and pivot tables."
difficulty: "intermediate"
prerequisites:
  - "Indexes"
relatedTopics:
  - "mysql/indexes"
  - "mysql/connection-pool"
previousTopic: "mysql/indexes"
nextTopic: "mysql/connection-pool"
---

# Relationships

## One‑to‑Many

A user can have many orders; the foreign key lives on the "many" side.

```sql
-- users table (already exists)
-- orders table
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  total DECIMAL(10,2),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## Many‑to‑Many (using a pivot table)

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100)
);

CREATE TABLE user_products (
  user_id INT,
  product_id INT,
  PRIMARY KEY (user_id, product_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);
```

## One‑to‑One

Store the related data in a separate table with a unique foreign key.

```sql
CREATE TABLE profiles (
  user_id INT UNIQUE,
  biography TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### Continue

- [Connection Pools](/tutorials/mysql/connection-pool)
