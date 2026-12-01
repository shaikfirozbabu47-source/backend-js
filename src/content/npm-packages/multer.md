---
title: "Multer"
slug: "npm-packages/multer"
category: "npm Packages"
description: "Middleware for handling multipart/form-data, primarily for uploading files."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Multer

| Section | Details |
|---|---|
| **What it does** | Middleware for handling `multipart/form-data`, primarily for uploading files. |
| **Why needed** | Enables users to upload avatars, documents, images, etc., to the server. |
| **Installation** | ```bash\nnpm i multer\n```<br>*(1.4.4‑alpha as of 2026, MIT)* |
| **Configuration** | Basic disk storage:\n```js\nimport multer from 'multer';\nconst storage = multer.diskStorage({\n  destination: (req, file, cb) => cb(null, 'uploads/'),\n  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)\n});\nconst upload = multer({ storage });\n```\nUsage in a route:\n```js\napp.post('/avatar', upload.single('avatar'), (req, res) => {\n  res.json({ path: req.file.path });\n});\n```\n**Memory storage** alternative: `multer.memoryStorage()`. |
| **Working example** | ```js\nimport multer from 'multer';\nimport express from 'express';\nconst app = express();\nconst upload = multer({ dest: 'uploads/' });\n\napp.post('/upload', upload.single('file'), (req, res) => {\n  console.log('File received:', req.file);\n  res.json({ filename: req.file.filename });\n});\n\napp.listen(3000, () => console.log('Running on 3000'));\n``` |
| **Common use cases** | - User profile picture upload.\n - Document/CSV import APIs.\n - Resume or attachment upload for job applications.\n - Integration with cloud storage (AWS S3) via `multer-s3` wrapper. |
| **Common errors** | - `LIMIT_FILE_SIZE exceeded` – set `limits: { fileSize: 5 * 1024 * 1024 }` (5 MB default).\n - `Unexpected end of multipart form data` – client sends wrong `Content-Type` or network interruption.\n - `ENOENT` when trying to access `req.file.path` if using memory storage (file is in `req.file.buffer`).\n - Forgetting `enctype='multipart/form-data'` on the HTML `<form>`. |
| **Security considerations** | - **Validate file type** (mime extension, magic number) – do not trust `req.file.mimetype`.\n - Set **file size limits** to prevent DoS.\n - Store uploaded files **outside the web root** or serve them through a route that validates ownership.\n - Run a virus scan or use a service like ClamAV for uploaded content.\n - Use `multer` with `cloudinary` or `s3` storage for off‑loading storage; never trust user‑supplied filenames. |
