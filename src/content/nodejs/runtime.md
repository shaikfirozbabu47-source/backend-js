---
title: "Process Object & Environment Variables"
slug: "nodejs/runtime"
category: "Node.js"
description: "Learn how to inspect the Node.js process global (CLI args, memory, exit codes, graceful shutdown) and configure backends securely using environment variables."
difficulty: "beginner"
prerequisites:
  - "Built-in HTTP Module"
relatedTopics:
  - "npm-packages/dotenv"
  - "nodejs"
  - "express"
previousTopic: "nodejs/http-module"
nextTopic: null
---

## The Global `process` Object

Every running Node.js program has access to a built-in global object named **`process`** (also importable explicitly as `import process from 'node:process'`). It is an `EventEmitter` representing the currently executing OS process.

### Essential `process` Properties and Methods

| Property / Method | Purpose |
| --- | --- |
| `process.env` | Object containing environment variables (`PORT`, `DATABASE_URL`, `NODE_ENV`) |
| `process.argv` | Array of CLI arguments (`[nodePath, scriptPath, ...userArgs]`) |
| `process.cwd()` | Current working directory from which `node` was launched |
| `process.pid` / `process.version` | OS process ID and active Node.js version |
| `process.uptime()` | Seconds elapsed since the process started |
| `process.memoryUsage()` | Heap, RSS, and external memory stats in bytes |
| `process.exit(code)` | Terminates the process (`0` = success, `1` = error) |

### Reading CLI Arguments & Runtime Info

```js
import process from 'node:process'

const userArgs = process.argv.slice(2)

console.log('Node version:', process.version)
console.log('Platform:', process.platform)
console.log('PID:', process.pid)
console.log('Working dir:', process.cwd())
console.log('CLI args:', userArgs)
```

Run with arguments:

```bash
node inspect-process.js --port 4000 --verbose
```

Expected output:

```text
Node version: v22.23.1
Platform: linux
PID: 18432
Working dir: /home/dev/backend-app
CLI args: [ '--port', '4000', '--verbose' ]
```

## Environment Variables (`process.env`)

**Environment variables** pass configuration and secrets (database passwords, API keys, `PORT`, `NODE_ENV`) into your backend **from outside the code**—so the exact same codebase runs safely in local development, staging, and production without hardcoding secrets.

### Setting Environment Variables on Linux vs Windows

On **Linux / macOS**:

```bash
PORT=4000 NODE_ENV=production node server.js
```

On **Windows PowerShell**:

```bash
$env:PORT="4000"; $env:NODE_ENV="production"; node server.js
```

### Loading `.env` Files Natively in Node.js (`--env-file`)

Starting in Node.js `v20.6+`, you can load a local `.env` file directly with the built-in `--env-file` flag (without needing any extra package):

```bash
# .env contents:
# PORT=4000
# DATABASE_URL=mysql://root:secret@localhost:3306/academy

node --env-file=.env server.js
```

- `node --env-file=.env server.js`: Reads key-value pairs from `.env` into `process.env` before `server.js` starts.

> [!IMPORTANT]
> Values in `process.env` are **always strings** (or `undefined`). Convert numeric values explicitly (`Number(process.env.PORT) || 3000`) and fail fast at startup if a required secret is missing!

### Validating Config at Startup

```js
import process from 'node:process'

function loadConfig() {
  const port = Number(process.env.PORT ?? 3000)
  const databaseUrl = process.env.DATABASE_URL

  if (!databaseUrl) {
    console.error('Missing required DATABASE_URL environment variable')
    process.exit(1)
  }

  return { port, databaseUrl }
}

const config = loadConfig()
console.log(`Configured server on port ${config.port}`)
```

## Graceful Shutdown (`SIGINT` and `SIGTERM`)

When you press `Ctrl+C` (`SIGINT`) locally or when Docker/Kubernetes stops a container (`SIGTERM`), your server should finish active requests and close database pools cleanly before exiting:

```js
import http from 'node:http'
import process from 'node:process'

const server = http.createServer((_req, res) => {
  res.end('OK')
})

function shutdown(signal) {
  console.log(`\nReceived ${signal}, shutting down gracefully...`)
  server.close(() => {
    console.log('HTTP server closed cleanly')
    process.exit(0)
  })
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

server.listen(3000)
```

> [!WARNING]
> Never commit `.env` files containing real database passwords or JWT secrets to Git. Commit a `.env.example` template with placeholder keys instead, and list `.env` inside `.gitignore`.

## Common Mistakes

- **Checking `if (process.env.DEBUG)` on `'false'`**: Because `process.env.DEBUG = 'false'` is a non-empty string, `Boolean('false')` evaluates to `true`! Always compare explicitly: `process.env.DEBUG === 'true'`.
- **Calling `process.exit(0)` immediately inside async cleanup**: Wait for `server.close(...)` and `db.end()` callbacks before calling `process.exit(0)` so in-flight requests are not dropped abruptly.

## Summary

The `process` object exposes runtime info, CLI arguments (`process.argv`), environment variables (`process.env`), exit codes, and OS signal hooks (`SIGINT`, `SIGTERM`) for clean shutdowns. With Node.js fundamentals complete, you are ready to explore **npm Packages** and **Express.js**.
