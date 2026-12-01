---
title: "Nodemon"
slug: "npm-packages/nodemon"
category: "npm Packages"
description: "Development utility that watches for file changes and automatically restarts the server."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Nodemon

| Section | Details |
|---|---|
| **What it does** | Development utility that watches for file changes and automatically restarts the server. |
| **Why needed** | Speeds up development by eliminating manual restarts after every code change. |
| **Installation** | ```bash\nnpm i -D nodemon\n```<br>*(v3.0.1 as of 2026, MIT)* |
| **Configuration** | Add a `start` script to `package.json`:```json\n\"scripts\": {\n  \"dev\": \"nodemon index.js\",\n  \"start\": \"node index.js\"\n}\n```<br>Or create a `nodemon.json` for custom ignored paths / settings. |
| **Working example** | ```bash\nnpm run dev\n```<br>Server restarts automatically when any `.js` or `.json` file changes. |
| **Common use cases** | - Hot‑reloading during API development.<br>- Watching multiple directories with `nodemon --watch lib --watch routes \"server.js\"`. |
| **Common errors** | - `nodemon not recognized` – ensure it's in `devDependencies` and you use `npm run dev` (or global install).<br>- Changes not triggering – check `ignore` patterns or use `--legacy-watch` flag on Windows. |
| **Security considerations** | - Nodemon itself is benign, but avoid committing `node_modules` or `.env` files that may contain secrets; use `.gitignore`.<br>- Do not run nodemon in production; use a process manager (PM2, systemd) instead. |
