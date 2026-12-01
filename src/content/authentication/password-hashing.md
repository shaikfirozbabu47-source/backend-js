---
title: "Password Hashing"
slug: "authentication/password-hashing"
category: "Authentication & Authorization"
description: "Securely hash passwords before storing them in the database."
difficulty: "beginner"
prerequisites:
  - "Node.js installed"
relatedTopics:
  - "authentication/bcrypt"
  - "authentication/jwt"
previousTopic: null
nextTopic: "authentication/bcrypt"
---

# Password Hashing

## Why hash passwords?

- Never store plaintext passwords.
- Hashing is one‑way; you can verify a password later but cannot recover the original.

## Using bcrypt

```bash
npm i bcrypt   # or bcryptjs for easier Windows compatibility
```

```js
import bcrypt from 'bcrypt';

// Hash a new password
const saltRounds = 12;
bcrypt.hash(plainPassword, saltRounds, (err, hash) => {
  if (err) throw err;
  // Store `hash` in the database
});

// Verify later
bcrypt.compare(candidatePassword, storedHash, (err, match) => {
  console.log(match); // true / false
});
```

### Continue

- [Bcrypt deep dive](/tutorials/authentication/bcrypt)
