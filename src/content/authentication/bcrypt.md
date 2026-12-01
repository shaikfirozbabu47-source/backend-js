---
title: "Bcrypt"
slug: "authentication/bcrypt"
category: "Authentication & Authorization"
description: "Details of the bcrypt algorithm, work factor, and best‑practice parameters."
difficulty: "beginner"
prerequisites:
  - "Password Hashing"
relatedTopics:
  - "authentication/password-hashing"
  - "authentication/jwt"
previousTopic: "authentication/password-hashing"
nextTopic: "authentication/jwt"
---

# Bcrypt

## Work factor (cost)

- The `cost` (salt rounds) determines how many iterations the algorithm performs.
- Recommended start: **12** on modern hardware; adjust upward as CPU power increases.
- Typical range: **10‑14**.

## Example with explicit cost

```js
import bcrypt from 'bcrypt';

const cost = 14;
const password = 'mySuperSecret';

bcrypt.hash(password, cost, (err, hash) => {
  if (err) throw err;
  console.log('hashed:', hash);
});
```

## Common pitfalls

- Using a cost that is too low (e.g., 5) makes brute‑force easier.
- Re‑using the same salt for multiple passwords (bcrypt generates a unique salt per hash, so this is fine).
- Not handling the `err` case.

### Continue

- [JWT & Access Tokens](/tutorials/authentication/jwt)
