---
title: "Dotenv"
slug: "npm-packages/dotenv"
category: "npm Packages"
description: "Loads environment variables from a .env file into process.env."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Dotenv

| Section | Details |
|---|---|
| **What it does** | Loads environment variables from a `.env` file into `process.env`. |
| **Why needed** | Keeps configuration (DB URLs, secrets, ports) out of source code, enabling 12‑factor app practices. |
| **Installation** | ```bash\nnpm i dotenv\n```<br>*(v16.4.5 as of 2026, MIT)* |
| **Configuration** | Create a `.env` file at project root:<br>`PORT=3000`<br>`DB_URI=mysql://user:pass@localhost:3306/mydb`<br>`JWT_SECRET=supersecret`<br>Then, early in your entry point:<br>`import 'dotenv/config';` (or `require('dotenv').config()` for CommonJS). |
| **Working example** | ```js\nimport 'dotenv/config';\nimport express from 'express';\nconst app = express();\nconst PORT = process.env.PORT || 3000;\napp.get('/', (req, res) => res.send(`Var PORT = ${process.env.PORT}`));\napp.listen(PORT, () => console.log(`Listening on ${PORT}`));\n``` |
| **Common use cases** | - Storing DB credentials, JWT secrets, API keys.<br>- Different `.env` files for dev/staging/prod (`\.env.development`, `\.env.production`). |
| **Common errors** | - `dotenv not found` – ensure import order is at the very top of the file.<br>- Variables not available – missing `.env` file, typo in variable name, or running in production without the file.\n- `Cannot find module 'dotenv/config'` – install both `dotenv` and types if using TS. |
| **Security considerations** | - **Never commit `.env`** to version control; add it to `.gitignore`.<br>- Use `.env.example` to document required variables without exposing values.\n- Limit exposure: give production environment only the variables it needs.<br>- Rotate secrets regularly; do not hard‑code them. |
