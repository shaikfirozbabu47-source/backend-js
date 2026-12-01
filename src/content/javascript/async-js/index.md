---
title: "Asynchronous JavaScript & Callbacks"
slug: "javascript/async-js"
category: "JavaScript"
description: "Understand why backend JavaScript uses non-blocking asynchronous operations and how callbacks—including Node.js error-first callbacks—work under the hood."
difficulty: "beginner"
prerequisites:
  - "ES Modules & CommonJS"
relatedTopics:
  - "javascript/async-js/promises-async-await"
  - "javascript/async-js/event-loop"
  - "nodejs/fs-streams"
previousTopic: "javascript/es-modules"
nextTopic: "javascript/async-js/promises-async-await"
---

## Synchronous vs Asynchronous Execution

JavaScript executes your code on a **single main thread**.

- **Synchronous (blocking)** code runs line by line; each step must finish completely before the next line starts.
- **Asynchronous (non-blocking)** code starts slow I/O work—like querying MySQL, reading a file from disk, or calling an external API—and lets the server keep handling other users while waiting for the result.

```text
Blocking server:
  User A DB query (200ms) ---------> [Wait... User B is frozen!] ---------> User B starts

Non-blocking server:
  User A DB query started -> User B request handled immediately -> User A callback runs when DB replies
```

If a Node.js backend waited synchronously during every database query, a single slow query would freeze every other connected user!

## What Is a Callback?

A **callback** is simply a function passed as an argument to another function so it can be called later—either immediately (like `array.map(fn)`) or asynchronously once an operation finishes.

```js
console.log('1. Request received')

setTimeout(() => {
  console.log('2. Delayed task finished after 100ms')
}, 100)

console.log('3. Server ready for other requests')
```

Expected output:

```text
1. Request received
3. Server ready for other requests
2. Delayed task finished after 100ms
```

Notice that line `3` ran **before** line `2` because `setTimeout` scheduled the callback asynchronously without pausing the rest of the script.

## Node.js Error-First Callback Convention

In classic Node.js APIs (before Promises became standard), asynchronous callbacks follow the **error-first** pattern: `(err, result) => ...`.

- If something failed, the **first argument** `err` is an `Error` object.
- If the operation succeeded, `err` is `null`, and the **second argument** holds the result.

```js
function fetchUserById(id, callback) {
  setTimeout(() => {
    if (id <= 0) {
      callback(new Error('Invalid user ID'), null)
      return
    }
    callback(null, { id, name: 'Rohan Mehta' })
  }, 50)
}

fetchUserById(1, (err, user) => {
  if (err) {
    console.error('Failed:', err.message)
    return
  }
  console.log('Loaded user:', user.name)
})

fetchUserById(-1, (err, user) => {
  if (err) {
    console.error('Failed:', err.message)
    return
  }
  console.log('Loaded user:', user.name)
})
```

Expected output:

```text
Loaded user: Rohan Mehta
Failed: Invalid user ID
```

## The Problem: Callback Hell (Pyramid of Doom)

When multiple asynchronous steps depend on one another—read user -> fetch orders -> write audit log—nesting callbacks creates hard-to-read, deeply indented code with repeated error checks:

```js
// Harder to read and maintain as steps grow
getUser(userId, (err, user) => {
  if (err) return handleError(err)
  getOrders(user.id, (orderErr, orders) => {
    if (orderErr) return handleError(orderErr)
    saveAuditLog(orders.length, (logErr) => {
      if (logErr) return handleError(logErr)
      console.log('Done!')
    })
  })
})
```

> [!NOTE]
> Understanding callbacks is essential because Node.js event listeners, Express middleware (`next()`), and older libraries still use them—but for sequential async workflows, **Promises** and **`async/await`** solve callback nesting cleanly.

## Common Mistakes

- **Forgetting `return` after `callback(err)`**: Without `return`, execution continues into the success path and calls `callback(...)` twice!
- **Returning values from inside an async callback**: `return user` inside a `setTimeout` callback does **not** return a value from the outer function.

## Practice Exercise

Write an asynchronous function `checkUsername(username, callback)` that waits `50ms` with `setTimeout`:

1. If `username` is `'admin'`, call `callback(new Error('Username already taken'), null)`.
2. Otherwise, call `callback(null, { available: true, username })`.
3. Call `checkUsername` twice—once with `'admin'` and once with `'dev_alex'`—and print the output.

```js
// Example solution
function checkUsername(username, callback) {
  setTimeout(() => {
    if (username === 'admin') {
      return callback(new Error('Username already taken'), null)
    }
    return callback(null, { available: true, username })
  }, 50)
}

checkUsername('dev_alex', (err, res) => {
  console.log(err ? err.message : res)
})
// Expected: { available: true, username: 'dev_alex' }
```

## Summary

Asynchronous JavaScript keeps Node.js servers responsive during slow I/O work. Callbacks are the foundational mechanism for running code when an async task finishes, and recognizing their nesting limitations leads directly to Promises and `async/await`.
