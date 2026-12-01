---
title: "Promises & Async/Await"
slug: "javascript/async-js/promises-async-await"
category: "JavaScript"
description: "Master JavaScript Promises, chaining, parallel execution with Promise.all, and clean asynchronous backend handlers using async/await and try/catch."
difficulty: "beginner"
prerequisites:
  - "Asynchronous JavaScript & Callbacks"
relatedTopics:
  - "javascript/async-js/event-loop"
  - "mysql/connection-pool"
  - "express/middleware/error-handling"
previousTopic: "javascript/async-js"
nextTopic: "javascript/async-js/event-loop"
---

## What Is a Promise?

A **Promise** is an object representing the eventual completion—or failure—of an asynchronous operation. Instead of passing nested callbacks, a function returns a Promise immediately, and you attach handlers to its future outcome.

Every Promise is always in one of three states:

- **`pending`**: Initial state—the database query or HTTP request is still in progress.
- **`fulfilled`**: Completed successfully with a result value.
- **`rejected`**: Failed with an `Error` reason.

Once a Promise is either `fulfilled` or `rejected`, it is **settled** and can never change state again.

```text
              +---> fulfilled (value)  --> .then() / await returns value
pending ------+
              +---> rejected (error)   --> .catch() / try..catch catches error
```

### Creating and Consuming a Promise (`.then`, `.catch`, `.finally`)

```js
function findProduct(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 1) {
        resolve({ id: 1, name: 'Mechanical Keyboard', price: 89 })
      } else {
        reject(new Error(`Product ${id} not found`))
      }
    }, 50)
  })
}

findProduct(1)
  .then((product) => {
    console.log('Found:', product.name)
    return product.price
  })
  .then((price) => {
    console.log('Price:', price)
  })
  .catch((err) => {
    console.error('Error:', err.message)
  })
  .finally(() => {
    console.log('Lookup finished')
  })
```

Expected output:

```text
Found: Mechanical Keyboard
Price: 89
Lookup finished
```

## Modern Syntax: `async` and `await`

**`async/await`** is built directly on top of Promises, letting you write asynchronous backend code that reads like clean, step-by-step synchronous code—without blocking the Node.js thread.

- Adding `async` before a function ensures it **always returns a Promise**.
- Using `await` inside an `async` function pauses **only that function** until the Promise settles, freeing the server to handle other requests in the meantime.
- Standard `try / catch` blocks catch rejected Promises seamlessly!

```js
function getUser(id) {
  return Promise.resolve({ id, name: 'Priya Nair' })
}

function getNotesByUser(userId) {
  return Promise.resolve([
    { id: 10, userId, title: 'Learn Promises' },
    { id: 11, userId, title: 'Connect MySQL' },
  ])
}

async function loadProfile(userId) {
  try {
    const user = await getUser(userId)
    const notes = await getNotesByUser(user.id)
    console.log(`${user.name} has ${notes.length} notes`)
  } catch (err) {
    console.error('Failed to load profile:', err.message)
  }
}

await loadProfile(1)
```

Expected output:

```text
Priya Nair has 2 notes
```

> [!TIP]
> Modern Node.js modules (`node:fs/promises`, `mysql2/promise`, `fetch`) return Promises directly—you rarely need `new Promise(...)` unless wrapping an older callback-based API.

## Running Independent Tasks in Parallel (`Promise.all`)

A common beginner performance mistake is awaiting unrelated queries sequentially when they could run at the same time:

```js
// Slower: waits for query 1 (100ms), THEN starts query 2 (100ms) -> 200ms total
// const user = await fetchUser(id)
// const stats = await fetchStats(id)

// Faster: starts both immediately and waits for both -> ~100ms total
const [user, stats] = await Promise.all([
  Promise.resolve({ id: 1, name: 'Priya' }),
  Promise.resolve({ totalNotes: 14 }),
])

console.log({ user, stats })
```

Expected output:

```text
{ user: { id: 1, name: 'Priya' }, stats: { totalNotes: 14 } }
```

- **`Promise.all([...])`**: Resolves with an array of all values; rejects immediately if *any* Promise rejects.
- **`Promise.allSettled([...])`**: Waits for all Promises to finish and returns `{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }` for each—ideal when partial failures are acceptable (such as sending batch notification emails).

> [!WARNING]
> Always handle Promise rejections with `try / catch` (for `await`) or `.catch()` (for `.then()`). An unhandled Promise rejection can terminate a Node.js process in production!

## Common Mistakes

- **Forgetting `await` before an async function call**: `const user = getUser(1)` assigns a `Promise { <pending> }` object instead of the resolved user!
- **Using `await` inside `array.forEach(async ...)`**: `forEach` does **not** wait for `async` callbacks. Use `for...of` for sequential awaits or `Promise.all(items.map(...))` for parallel awaits.

## Practice Exercise

Write an `async` function `fetchDashboard(userId)` that:

1. Simulates two async helpers returning Promises: `getAccount(userId)` and `getNotifications(userId)`.
2. Runs both in parallel using `Promise.all`.
3. Wraps the `await` in `try / catch` and logs `{ account, notifications }` on success or `err.message` on failure.

```js
// Example solution
const getAccount = (id) => Promise.resolve({ id, plan: 'starter' })
const getNotifications = (id) => Promise.resolve([`Welcome user ${id}`])

async function fetchDashboard(userId) {
  try {
    const [account, notifications] = await Promise.all([
      getAccount(userId),
      getNotifications(userId),
    ])
    console.log({ account, notifications })
  } catch (err) {
    console.error('Dashboard error:', err.message)
  }
}

await fetchDashboard(7)
// Expected: { account: { id: 7, plan: 'starter' }, notifications: [ 'Welcome user 7' ] }
```

## Summary

Promises provide a composable, reliable way to represent future async results, and `async/await` lets you write clear sequential or parallel (`Promise.all`) backend flows using familiar `try / catch` error handling.
