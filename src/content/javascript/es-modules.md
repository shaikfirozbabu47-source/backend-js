---
title: "ES Modules & CommonJS"
slug: "javascript/es-modules"
category: "JavaScript"
description: "Learn how to organize backend JavaScript across multiple files using modern ES Modules (import/export) and legacy/interoperable CommonJS (require/module.exports)."
difficulty: "beginner"
prerequisites:
  - "Scope, Closures & Error Handling"
relatedTopics:
  - "javascript/async-js"
  - "nodejs/runtime"
  - "npm-packages/package-management"
previousTopic: "javascript/scope-closures-errors"
nextTopic: "javascript/async-js"
---

## Why Module Systems Exist

A real backend application cannot live inside a single 2,000-line file. Splitting code into focused **modules**—such as `config.js`, `userService.js`, and `userRoutes.js`—keeps variables private to each file and lets you share only the exact functions or constants other files need.

Node.js supports two module systems:

1. **ES Modules (ESM)**: The official JavaScript standard (`import` / `export`), used in modern Node.js, React, and Vite.
2. **CommonJS (CJS)**: Node.js's original module format (`require()` / `module.exports`), still seen in existing codebases and older npm packages.

## ES Modules (`import` / `export`)

To use ES Modules in Node.js, set `"type": "module"` in your `package.json` (or use the `.mjs` file extension).

### Named Exports vs Default Exports

- **Named exports**: Export multiple values by name; importers must match those exact names inside `{ ... }`.
- **Default export**: Export one primary value per file; importers choose any local name when importing.

```js
// mathUtils.js — Named exports
export const TAX_RATE = 0.1

export function calculateTotal(price) {
  return Number((price * (1 + TAX_RATE)).toFixed(2))
}

// logger.js — Default export
export default function logInfo(message) {
  console.log(`[INFO] ${message}`)
}
```

Importing them in `app.js`:

```js
// Always include the .js extension for relative ESM imports in Node.js!
import logInfo from './logger.js'
import { TAX_RATE, calculateTotal } from './mathUtils.js'

logInfo(`Tax rate is ${TAX_RATE * 100}%`)
logInfo(`Total: $${calculateTotal(50)}`)
```

Expected output:

```text
[INFO] Tax rate is 10%
[INFO] Total: $55
```

> [!IMPORTANT]
> Unlike bundlers like Vite, **Node.js ESM requires explicit file extensions** on relative imports (`import { db } from './db.js'`, not `'./db'`).

### Modern File Paths in ESM (`import.meta.dirname`)

Because ESM does not have `__dirname`, Node.js v20.11+ provides `import.meta.dirname` and `import.meta.filename` (or `new URL('./file.json', import.meta.url)`):

```js
import path from 'node:path'

const uploadsDir = path.join(import.meta.dirname, 'uploads')
console.log(uploadsDir)
```

## CommonJS (`require` / `module.exports`)

Before ES Modules existed, Node.js popularized **CommonJS** (`.js` without `"type": "module"`, or `.cjs`). Understanding CommonJS is essential when reading tutorials, legacy servers, or configuration files:

```js
// formatters.cjs — CommonJS exports
function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`
}

module.exports = { formatCurrency }
```

```js
// index.cjs — CommonJS import
const { formatCurrency } = require('./formatters.cjs')
const path = require('node:path')

console.log(formatCurrency(19.5))
console.log(__dirname) // Built-in directory path in CommonJS
```

## ESM vs CommonJS Compared

| Feature | ES Modules (ESM) | CommonJS (CJS) |
| --- | --- | --- |
| **Syntax** | `import` / `export` | `require()` / `module.exports` |
| **Loading model** | Asynchronous, statically analyzed | Synchronous, dynamic at runtime |
| **`package.json` setting** | `"type": "module"` (or `.mjs`) | Default / `"type": "commonjs"` (or `.cjs`) |
| **Top-level `await`** | Supported | Not supported |
| **File path globals** | `import.meta.dirname`, `import.meta.url` | `__dirname`, `__filename` |
| **Recommended for new Node apps** | Yes (modern standard) | Only when maintaining legacy CJS apps |

> [!NOTE]
> Modern Node.js lets ES Modules import CommonJS npm packages seamlessly (`import express from 'express'`). And starting in Node.js 22+, `require()` can even load synchronous ESM modules in most cases.

## Common Mistakes

- **Mixing `require()` inside an ES Module**: Calling `require('dotenv')` in a project with `"type": "module"` throws `ReferenceError: require is not defined in ES module scope`. Use `import 'dotenv/config'` instead.
- **Forgetting `.js` in relative Node ESM imports**: `import userRoutes from './routes/users'` fails with `ERR_MODULE_NOT_FOUND` in native Node.js unless written as `'./routes/users.js'`.

## Practice Exercise

1. Create a small Node.js folder with `package.json` containing `{ "type": "module" }`.
2. Create `config.js` exporting `PORT = 4000` and `APP_NAME = 'NotesAPI'` as named exports.
3. Create `server.js` importing both constants and printing `Starting NotesAPI on port 4000`, then run `node server.js`.

```bash
node server.js
```

```text
Starting NotesAPI on port 4000
```

## Summary

ES Modules (`import` / `export`) are the modern standard for organizing backend JavaScript, supporting static analysis and top-level `await`, while CommonJS (`require` / `module.exports`) remains important for reading existing Node.js codebases.
