---
title: "Built-in Modules & the Path Module"
slug: "nodejs/built-in-modules-path"
category: "Node.js"
description: "Explore Node.js's built-in standard library using the modern node: prefix and learn how node:path builds safe, cross-platform file paths across Windows and Linux."
difficulty: "beginner"
prerequisites:
  - "npm, npx & package.json"
relatedTopics:
  - "nodejs/fs-streams"
  - "nodejs/events"
  - "nodejs/http-module"
previousTopic: "nodejs/npm-and-package-json"
nextTopic: "nodejs/fs-streams"
---

## Node.js Built-in Modules

Before reaching for npm, check what Node.js already ships out of the box. Node's **built-in core modules** provide fast, zero-dependency tools for backend development:

| Module | Purpose |
| --- | --- |
| `node:fs/promises` | Asynchronous reading, writing, and managing files and directories |
| `node:path` | Cross-platform file path joining, resolving, and parsing |
| `node:http` / `node:https` | Creating HTTP servers and low-level network handling |
| `node:events` | `EventEmitter` class for event-driven communication |
| `node:stream` | Processing large files or network payloads in chunks |
| `node:crypto` | Hashing, random tokens (`randomUUID`, `randomBytes`), HMAC, encryption |
| `node:os` | CPU count, memory stats, hostname, and platform info |

### Always Use the `node:` Prefix

Modern Node.js supports importing built-ins with the explicit **`node:`** scheme:

```js
import os from 'node:os'
import crypto from 'node:crypto'

console.log('Platform:', os.platform())
console.log('CPU cores:', os.availableParallelism())
console.log('Request ID:', crypto.randomUUID())
```

Expected output:

```text
Platform: linux
CPU cores: 8
Request ID: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d
```

> [!TIP]
> Using `import fs from 'node:fs/promises'` instead of `'fs/promises'` makes it immediately obvious which imports are Node.js core modules and prevents accidental shadowing by a malicious third-party npm package with a similar name.

## Why `node:path` Matters

File systems differ across operating systems:

- **Linux / macOS**: Uses forward slashes (`/home/app/uploads/avatar.png`).
- **Windows**: Uses backslashes (`C:\app\uploads\avatar.png`).

Concatenating paths manually like `dir + '/' + filename` causes bugs when `dir` already has a trailing slash or when running across Windows and Linux servers. **`node:path`** normalizes separators automatically for the current OS.

## Essential `node:path` Methods

```js
import path from 'node:path'

// 1. path.join(): Combines segments cleanly using the OS separator
const logFile = path.join(import.meta.dirname, 'logs', 'app.log')

// 2. path.resolve(): Produces an absolute path from right to left
const envPath = path.resolve('.env')

// 3. Inspecting parts of a path
const sample = '/var/www/uploads/invoice-42.pdf'
console.log('join:', logFile)
console.log('resolve:', envPath)
console.log('dirname:', path.dirname(sample))   // /var/www/uploads
console.log('basename:', path.basename(sample)) // invoice-42.pdf
console.log('extname:', path.extname(sample))   // .pdf
console.log('parse:', path.parse(sample))
```

Expected output:

```text
join: /home/dev/project/logs/app.log
resolve: /home/dev/project/.env
dirname: /var/www/uploads
basename: invoice-42.pdf
extname: .pdf
parse: {
  root: '/',
  dir: '/var/www/uploads',
  base: 'invoice-42.pdf',
  ext: '.pdf',
  name: 'invoice-42'
}
```

### `path.join()` vs `path.resolve()`

- **`path.join('a', 'b', '../c')`**: Joins segments relative to each other (`a/c`). Does **not** prepend the current working directory unless the first segment is already absolute (such as `import.meta.dirname`).
- **`path.resolve('uploads', 'photo.png')`**: Resolves from `process.cwd()` (the directory where `node` was launched) to always return an **absolute** path. If a later argument starts with `/`, `path.resolve` treats it as a new root!

## Preventing Path Traversal Attacks

If an endpoint accepts a filename like `GET /files?name=...`, a malicious user could send `?name=../../etc/passwd` to escape your uploads directory. Use `path.basename()` or check `resolved.startsWith(baseDir + path.sep)`:

```js
import path from 'node:path'

const UPLOADS_DIR = path.resolve(import.meta.dirname, 'uploads')

function resolveSafeUploadPath(userFilename) {
  const safePath = path.resolve(UPLOADS_DIR, userFilename)

  if (!safePath.startsWith(UPLOADS_DIR + path.sep)) {
    throw new Error('Invalid file path: directory traversal blocked')
  }

  return safePath
}

console.log(resolveSafeUploadPath('report.pdf'))
// resolveSafeUploadPath('../../etc/passwd') -> throws Error!
```

> [!WARNING]
> Never pass user-supplied filenames straight into `path.join(UPLOADS_DIR, req.query.file)` without verifying that the resolved path still stays inside `UPLOADS_DIR`.

## Common Mistakes

- **Using `process.cwd()` vs `import.meta.dirname` interchangeably**: `path.resolve('data.json')` depends on which folder you ran `node` from, whereas `path.join(import.meta.dirname, 'data.json')` is always relative to the script file itself.
- **Building URL paths with `node:path`**: On Windows, `path.join('api', 'users')` outputs `'api\\users'`. Only use `node:path` for **filesystem paths**—use `new URL(...)` or `/` for HTTP URLs!

## Summary

Node.js's built-in standard library covers OS, crypto, files, networking, and paths via the `node:` prefix. Using `node:path` (`join`, `resolve`, `basename`, `extname`) keeps file paths portable across Windows and Linux while helping prevent directory traversal bugs.
