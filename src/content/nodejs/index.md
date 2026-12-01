---
title: "Introduction to Node.js & Architecture"
slug: "nodejs"
category: "Node.js"
description: "Understand what Node.js is, how the V8 engine and libuv work together under the hood, and why event-driven non-blocking I/O makes Node.js fast for backend APIs."
difficulty: "beginner"
prerequisites:
  - "Event Loop, Call Stack & Microtasks"
relatedTopics:
  - "nodejs/installation"
  - "nodejs/runtime"
  - "javascript/async-js/event-loop"
previousTopic: null
nextTopic: "nodejs/installation"
---

## What Is Node.js?

**Node.js** is an open-source, cross-platform **JavaScript runtime environment** that executes JavaScript outside of a web browser. It is **not** a programming language and **not** a web framework like Express—rather, it is the runtime that lets JavaScript run directly on servers, containers, and developer machines.

Inside a browser, JavaScript interacts with the DOM (`document`, `window`). Inside Node.js, those browser APIs do not exist; instead, Node.js gives JavaScript access to operating-system capabilities:

- Reading and writing files on disk
- Opening TCP and HTTP network servers
- Inspecting environment variables and system processes
- Spawning child processes and worker threads

## Node.js Architecture

Node.js combines JavaScript execution with low-level C/C++ libraries so your JavaScript code can trigger fast operating-system operations without writing C++ yourself.

```text
+---------------------------------------------------------------+
|                Your Backend JavaScript Code                   |
+---------------------------------------------------------------+
                                |
                                v
+---------------------------------------------------------------+
|         Node.js Standard Library (fs, http, path, crypto)     |
+-------------------------------+-------------------------------+
                                |  (C++ Bindings)
            +-------------------+-------------------+
            |                                       |
            v                                       v
+-----------------------+               +-----------------------+
|       V8 Engine       |               |         libuv         |
|  - Executes JS        |               |  - Event Loop         |
|  - Ignition +         |               |  - Async Network I/O  |
|    TurboFan JIT       |               |  - Thread Pool (FS,   |
|  - Garbage Collector  |               |    DNS, Crypto)       |
+-----------------------+               +-----------+-----------+
                                                    |
                                                    v
                                        +-----------------------+
                                        |   Operating System    |
                                        | (epoll/kqueue/IOCP)   |
                                        +-----------------------+
```

### The V8 Engine

**V8** is Google's high-performance C++ JavaScript engine (also used in Chrome). Instead of interpreting every line slowly from scratch on each run, V8 uses a two-tier pipeline:

1. **Ignition (Interpreter)**: Quickly parses JavaScript and executes bytecode so startup stays fast.
2. **TurboFan (Optimizing JIT Compiler)**: Watches "hot" functions executed repeatedly (like JSON serialization or route matching) and compiles them directly into optimized native machine code.
3. **Garbage Collector**: Automatically reclaims heap memory from unused objects.

### `libuv`, Event-Driven Architecture & Non-Blocking I/O

Traditional multi-threaded servers often spawn a dedicated OS thread per incoming user connection. Each thread consumes RAM and spends most of its time sitting idle waiting for database queries or disk reads to finish.

Node.js uses **event-driven, non-blocking I/O** powered by **`libuv`**:

- **Network I/O** (HTTP sockets, database TCP connections): Handled asynchronously using native OS kernel mechanisms (`epoll` on Linux, `kqueue` on macOS, `IOCP` on Windows)—consuming almost zero extra threads.
- **File system, DNS lookup, and heavy crypto**: Offloaded to `libuv`'s background thread pool (4 threads by default) so the main JavaScript thread never blocks.
- **Event-driven callbacks**: When the OS or thread pool finishes an operation, `libuv` emits an event or queues the Promise/callback into the event loop so your JavaScript code resumes with the result.

## Blocking vs Non-Blocking Example

Compare how synchronous (`readFileSync`) vs asynchronous (`readFile`) file reads behave in Node.js:

```js
import fs from 'node:fs/promises'

console.log('1. Starting async read')

// Non-blocking: starts reading package.json and returns a Promise immediately
const readPromise = fs.readFile('package.json', 'utf8')

console.log('2. Server stays free for other work!')

const content = await readPromise
console.log(`3. Read ${content.length} characters from package.json`)
```

Expected output:

```text
1. Starting async read
2. Server stays free for other work!
3. Read 512 characters from package.json
```

> [!IMPORTANT]
> Because Node.js runs JavaScript on a single main thread, **CPU-heavy loops** (like synchronous encryption or giant `for` loops) block every connected user, whereas **I/O-heavy work** (HTTP requests, MySQL queries, file streams) scales effortlessly when written asynchronously.

## Common Mistakes

- **Calling `*Sync` methods inside HTTP route handlers**: Functions like `fs.readFileSync()` or `crypto.pbkdf2Sync()` freeze the entire event loop until complete. Reserve synchronous methods strictly for one-time startup scripts or CLI tools.
- **Assuming Node.js is "single-threaded everywhere"**: While your JavaScript runs on one main thread, `libuv` uses OS async I/O and a background thread pool—and Node.js also supports `node:worker_threads` for CPU-intensive tasks.

## Summary

Node.js pairs the **V8** JavaScript engine with **`libuv`** to deliver an event-driven, non-blocking I/O runtime. Next, let's install Node.js cleanly on Windows or Linux and verify your local toolchain.
