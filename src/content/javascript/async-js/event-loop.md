---
title: "Event Loop, Call Stack & Microtasks"
slug: "javascript/async-js/event-loop"
category: "JavaScript"
description: "Understand how JavaScript executes synchronous and asynchronous code using the call stack, event loop, microtask queue, and macrotask queue."
difficulty: "intermediate"
prerequisites:
  - "Promises & Async/Await"
relatedTopics:
  - "nodejs/runtime"
  - "javascript/async-js/promises-async-await"
previousTopic: "javascript/async-js/promises-async-await"
nextTopic: null
---

## How Single-Threaded JavaScript Concurrency Works

JavaScript has **one call stack** and executes one synchronous instruction at a time. Yet a Node.js backend can handle thousands of concurrent HTTP requests without freezing. Understanding the **call stack**, **event loop**, **microtasks**, and **macrotasks** explains exactly how—and helps you avoid accidentally blocking your server.

```text
+-----------------------------------+
|            Call Stack             |  <-- Executes synchronous frames (LIFO)
+-----------------------------------+
                 ^
                 |  When stack is empty:
                 |  1. Drain ALL Microtasks first
                 |  2. Run ONE Macrotask next
+----------------+------------------+
|         Event Loop                |
+--------+-----------------+--------+
         |                 |
         v                 v
+-----------------+  +--------------------+
| Microtask Queue |  |  Macrotask Queue   |
| (Promises,      |  |  (setTimeout,      |
|  queueMicrotask)|  |   setInterval, I/O)|
+-----------------+  +--------------------+
```

## The Call Stack

The **call stack** tracks which function is currently running using a **LIFO (Last In, First Out)** stack:

1. Calling a function pushes a **stack frame** onto the top of the stack.
2. When that function returns, its frame is popped off.
3. Asynchronous work (timers, network sockets, file reads) is handed off to the host environment (Node.js `libuv` or browser Web APIs) so the call stack stays free.

```js
function multiply(a, b) {
  return a * b // Step 3: multiply pushed & popped
}

function calculateTax(amount) {
  return multiply(amount, 0.1) // Step 2: calculateTax pushed
}

console.log(calculateTax(50)) // Step 1: calculateTax called -> Step 4: prints 5
```

Expected output:

```text
5
```

> [!WARNING]
> Calling a recursive function without a base exit condition pushes frames infinitely until the engine throws `RangeError: Maximum call stack size exceeded`.

## Microtasks vs Macrotasks

When the call stack becomes empty, the **event loop** checks queued callbacks—but not all queues have the same priority!

| Queue | Examples | Priority Rule |
| --- | --- | --- |
| **Microtask Queue** | `Promise.then()`, `.catch()`, `.finally()`, `await` continuations, `queueMicrotask()` | **Drained completely** after the current synchronous script and after *each* macrotask |
| **Macrotask (Task) Queue** | `setTimeout()`, `setInterval()`, I/O callbacks, `setImmediate()` (Node.js) | Runs **one task** per event loop turn, after microtasks finish |

### Execution Order Rule

1. Execute all synchronous code on the call stack until empty.
2. Empty the **entire Microtask Queue** (including any new microtasks queued by those microtasks!).
3. Pick **one** callback from the **Macrotask Queue** and run it on the call stack.
4. Drain the Microtask Queue again, then repeat.

## Classic Execution-Order Walkthrough

Predict the output of this snippet before reading the output block below:

```js
console.log('1. Sync start')

setTimeout(() => {
  console.log('2. Macrotask (setTimeout)')
}, 0)

Promise.resolve().then(() => {
  console.log('3. Microtask (Promise.then)')
})

queueMicrotask(() => {
  console.log('4. Microtask (queueMicrotask)')
})

console.log('5. Sync end')
```

Expected output:

```text
1. Sync start
5. Sync end
3. Microtask (Promise.then)
4. Microtask (queueMicrotask)
2. Macrotask (setTimeout)
```

Why did `Promise.then` and `queueMicrotask` run before `setTimeout(..., 0)`?

1. `'1. Sync start'` and `'5. Sync end'` run immediately on the call stack.
2. `setTimeout` places its callback into the **Macrotask Queue** (even with `0ms` delay).
3. `Promise.resolve().then(...)` and `queueMicrotask(...)` place their callbacks into the **Microtask Queue**.
4. Once the call stack empties, the event loop drains **all microtasks** (`3` and `4`) *before* moving on to the macrotask (`2`).

## Why Blocking the Event Loop Hurts Backends

Because JavaScript runs synchronous code and callbacks on one thread, an expensive synchronous calculation blocks the entire event loop:

```js
// BAD on a web server: blocks EVERY incoming user request for seconds!
function slowHashLoop() {
  let total = 0
  for (let i = 0; i < 5_000_000_000; i += 1) {
    total += i
  }
  return total
}
```

In Node.js, keep route handlers fast and non-blocking: use async I/O (`fs/promises`, `mysql2/promise`), async hashing (`bcryptjs` async methods or `node:crypto`), and offload heavy CPU work to **Worker Threads** or background job queues.

> [!NOTE]
> `setTimeout(fn, 100)` guarantees a **minimum** delay of 100ms, not an exact timer. If the call stack or microtasks are busy for 250ms, the timeout callback waits until they finish.

## Common Mistakes

- **Starving macrotasks with infinite microtasks**: Recursively scheduling `Promise.resolve().then(...)` inside `.then()` keeps refilling the microtask queue so timers and I/O callbacks never get a turn.
- **Using `fs.readFileSync` or `JSON.parse` on huge files inside request handlers**: Synchronous file/CPU work freezes the event loop for all concurrent API clients.

## Practice Exercise

Trace this code on paper first, then verify it using `node`:

```js
console.log('A')

setTimeout(() => console.log('B'), 0)

Promise.resolve()
  .then(() => {
    console.log('C')
    return Promise.resolve()
  })
  .then(() => console.log('D'))

console.log('E')
```

Expected output:

```text
A
E
C
D
B
```

Notice how `D` (chained from the microtask `C`) still runs **before** macrotask `B`, because the microtask queue drains completely before the next macrotask starts!

## Summary

The call stack runs synchronous frames, the event loop coordinates asynchronous callbacks once the stack clears, and the microtask queue (`Promise.then`, `await`, `queueMicrotask`) always drains completely before each macrotask (`setTimeout`, I/O). Keeping synchronous work short keeps your Node.js backend fast and responsive.
