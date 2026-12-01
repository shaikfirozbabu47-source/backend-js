---
title: "Bcrypt"
slug: "npm-packages/bcrypt"
category: "npm Packages"
description: "Adaptive password hashing library for safely storing user credentials."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Bcrypt

| Section | Details |
|---|---|
| **What it does** | Library to hash and verify passwords using the bcrypt adaptive hash function. |
| **Why needed** | Securely stores user passwords; includes salt generation and work factor (cost) control to resist brute‑force attacks. |
| **Installation** | ```bash\nnpm i bcrypt\n```<br>*(v5.3.0 as of 2026, MIT)*<br>**Note:** On Windows you may need to install Visual Build Tools; consider using `bcryptjs` for easier Windows compatibility. |
| **Configuration** | Choose a **cost** (work factor) – typical 10‑12.<br>```js\nimport bcrypt from 'bcrypt';\nconst saltRounds = 12;\n``` |
| **Working example** | ```js\nimport bcrypt from 'bcrypt';\n\n// Hash password\nconst plain = 'mySuperSecretPassword';\nbcrypt.hash(plain, saltRounds, (err, hash) => {\n  if (err) throw err;\n  console.log('hashed:', hash);\n});\n\n// Verify later\nbcrypt.compare('plainPassword', hash, (err, result) => {\n  console.log('match:', result); // true/false\n});\n``` |
| **Common use cases** | - Registering users: hash password before saving to DB.\n- Login: compare submitted password with stored hash.\n- Password reset flows. |
| **Common errors** | - `ERR_BUFFER_TOO_SMALL` – usually means the hash string is too short (ensure you store the full `$2b$` string).\n- `BcryptError: password too long` – bcrypt limits input to ~72 bytes; truncate or hash in steps if needed.\n- High CPU usage with high cost; keep cost reasonable (10–12) for production. |
| **Security considerations** | - Use a **salt rounds** value of at least 10; higher cost = more security but more CPU.\n- Never roll your own password hashing; bcrypt is well‑audited.\n- Store only the hash, never the plain password.\n- Consider using `argon2` for newer projects, but bcrypt remains a solid choice.\n- Keep `bcrypt` library updated to benefit from security patches. |
