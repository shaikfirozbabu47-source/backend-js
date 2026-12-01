---
title: "Databases"
slug: "mysql/databases"
category: "MySQL & Node.js"
description: "Creating and managing databases with CREATE DATABASE, DROP DATABASE, and SHOW statements."
difficulty: "beginner"
prerequisites:
  - "SQL Fundamentals"
relatedTopics:
  - "mysql/fundamentals"
  - "mysql/tables"
previousTopic: "mysql/fundamentals"
nextTopic: "mysql/tables"
---

# Databases

## Create a database

```sql
CREATE DATABASE IF NOT EXISTS mydb;
USE mydb;
```

## Drop a database

```sql
DROP DATABASE mydb;
```

## Show databases

```sql
SHOW DATABASES;
```

### Continue

- [Tables](/tutorials/mysql/tables)
