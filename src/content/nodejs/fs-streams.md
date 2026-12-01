---
title: "File System, Buffers & Streams"
slug: "nodejs/fs-streams"
category: "Node.js"
description: "Read and write files asynchronously with node:fs/promises, work with raw binary data using Buffers, and process large payloads memory-efficiently with Streams."
difficulty: "beginner"
prerequisites:
  - "Built-in Modules & the Path Module"
relatedTopics:
  - "nodejs/events"
  - "nodejs/http-module"
  - "javascript/async-js/promises-async-await"
previousTopic: "nodejs/built-in-modules-path"
nextTopic: "nodejs/events"
---

## File System (`node:fs/promises`)

Node.js provides three styles of file system APIs: synchronous (`readFileSync`), callback-based (`readFile`), and Promise-based (`node:fs/promises`). For modern backend JavaScript, always use **`node:fs/promises`** with `async/await` so file reads never block the event loop.

### Creating, Reading, Appending, and Inspecting Files

```js
import fs from 'node:fs/promises'
import path from 'node:path'

const dataDir = path.join(import.meta.dirname, 'tmp-data')
const filePath = path.join(dataDir, 'notes.txt')

// 1. Ensure directory exists (recursive: true succeeds even if it already exists)
await fs.mkdir(dataDir, { recursive: true })

// 2. Write and append UTF-8 text
await fs.writeFile(filePath, 'First backend note\n', 'utf8')
await fs.appendFile(filePath, 'Second backend note\n', 'utf8')

// 3. Read file contents and metadata
const content = await fs.readFile(filePath, 'utf8')
const stats = await fs.stat(filePath)

console.log('File size (bytes):', stats.size)
console.log(content.trim())

// 4. Clean up temporary folder
await fs.rm(dataDir, { recursive: true, force: true })
```

Expected output:

```text
File size (bytes): 39
First backend note
Second backend note
```

## Buffers (`Buffer`)

JavaScript strings are UTF-16 text, but network sockets, uploaded images, encrypted tokens, and raw files consist of **binary bytes**. A **`Buffer`** is a fixed-size chunk of raw binary memory allocated outside V8's regular object heap.

```js
// Encode a string into UTF-8 bytes
const buf = Buffer.from('Hello Node!', 'utf8')

console.log('Raw Buffer:', buf)
console.log('Byte length:', buf.length)
console.log('Base64:', buf.toString('base64'))
console.log('Hex:', buf.toString('hex'))
console.log('Decoded UTF-8:', buf.toString('utf8'))
```

Expected output:

```text
Raw Buffer: <Buffer 48 65 6c 6c 6f 20 4e 6f 64 65 21>
Byte length: 11
Base64: SGVsbG8gTm9kZSE=
Hex: 48656c6c6f204e6f646521
Decoded UTF-8: Hello Node!
```

> [!NOTE]
> A string's `.length` counts UTF-16 code units, whereas `Buffer.byteLength(str)` counts actual bytes—important when calculating HTTP `Content-Length` headers for multi-byte Unicode text like emojis (`Buffer.byteLength('🚀') === 4`).

## Streams (`node:stream`)

`fs.readFile('video.mp4')` loads the **entire** file into RAM before returning. If 20 users download a 500 MB file simultaneously, your server runs out of memory (`10 GB` RAM spike) and crashes!

**Streams** process data piece by piece (chunks of ~64 KB by default), keeping memory flat regardless of file size.

```text
readFile():   [ 500 MB File ] ================> [ 500 MB in RAM! ]
Stream:       [ 500 MB File ] -> [64 KB chunk] -> [64 KB chunk] -> [Destination]
```

### The Four Stream Types

- **Readable**: Source you read chunks from (`fs.createReadStream()`, incoming HTTP `req`).
- **Writable**: Destination you write chunks to (`fs.createWriteStream()`, outgoing HTTP `res`).
- **Duplex**: Both readable and writable (TCP network sockets).
- **Transform**: Modifies chunks as they pass through (`zlib.createGzip()` compression).

### Streaming Files Safely with `pipeline()`

Always prefer `pipeline()` from `node:stream/promises` over `.pipe()`—`pipeline()` automatically cleans up file descriptors and catches errors on every stream in the chain:

```js
import fs from 'node:fs'
import { pipeline } from 'node:stream/promises'
import zlib from 'node:zlib'

// Compress a large log file into access.log.gz using constant ~64 KB memory
await pipeline(
  fs.createReadStream('access.log'),
  zlib.createGzip(),
  fs.createWriteStream('access.log.gz'),
)

console.log('Compressed log stream complete')
```

> [!WARNING]
> Calling `.pipe()` without error listeners on every stream can leak open file handles or crash Node.js when a source file is missing or a client disconnects mid-download. Always use `stream/promises` `pipeline()`.

## Common Mistakes

- **Reading multi-gigabyte files with `fs.readFile()`**: Always switch to `fs.createReadStream()` + `pipeline()` when handling user uploads, exports, or media files.
- **Ignoring `ENOENT` errors**: Attempting to `readFile()` a file that does not exist rejects with `err.code === 'ENOENT'`. Catch specific error codes to return clean `404` responses or default configs.

## Summary

`node:fs/promises` handles everyday asynchronous file operations, `Buffer` represents raw binary bytes and encodings (`utf8`, `base64`, `hex`), and `node:stream/promises` `pipeline()` processes large files or network payloads in small, memory-safe chunks.
