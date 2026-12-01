---
title: "Scope, Closures & Error Handling"
slug: "javascript/scope-closures-errors"
category: "JavaScript"
description: "Understand lexical scope, closures for factory and middleware patterns, and structured error handling with try/catch, throw, and custom Error classes."
difficulty: "beginner"
prerequisites:
  - "Arrays, Objects & Destructuring"
relatedTopics:
  - "javascript/es-modules"
  - "express/middleware/error-handling"
  - "authentication/rbac"
previousTopic: "javascript/arrays-objects-destructuring"
nextTopic: "javascript/es-modules"
---

## Scope

**Scope** determines where a variable is visible and accessible in your program. JavaScript uses **lexical scoping**, meaning visibility is determined by where variables and blocks are written in your code:

- **Block scope (`const`, `let`)**: Variables declared inside `{ ... }` (such as an `if` block or `for` loop) exist only inside that block.
- **Function scope**: Parameters and variables declared inside a function are private to that function call.
- **Module scope**: Top-level variables in an ES Module file stay private to that file unless explicitly exported.

```js
const appPort = 3000 // Module scope

function handleRequest(isAdmin) {
  const requestId = 'req_101' // Function scope

  if (isAdmin) {
    const badge = 'ADMIN' // Block scope
    console.log(appPort, requestId, badge)
  }

  // console.log(badge) -> ReferenceError: badge is not defined
}

handleRequest(true)
```

Expected output:

```text
3000 req_101 ADMIN
```

## Closures

A **closure** is created whenever an inner function remembers and continues to access variables from its outer function—even **after** the outer function has finished executing.

Closures are everywhere in backend JavaScript, especially in middleware factories, rate limiters, and pre-configured helpers.

### Practical Example: Middleware & Rate Counter Factory

```js
function createRequestCounter(routeName) {
  let count = 0 // Private to this closure

  return function track() {
    count += 1
    return `${routeName}: ${count} hits`
  }
}

const trackLogin = createRequestCounter('/api/login')
const trackNotes = createRequestCounter('/api/notes')

console.log(trackLogin())
console.log(trackLogin())
console.log(trackNotes())
```

Expected output:

```text
/api/login: 1 hits
/api/login: 2 hits
/api/notes: 1 hits
```

Each returned `track()` function holds its own private `count` variable safely—external code cannot accidentally overwrite `count`.

> [!NOTE]
> Express middleware factories like `requireRole('admin')` work via closures: the outer function captures `'admin'` and returns `(req, res, next) => { ... }` which checks `req.user.role === requiredRole` on every incoming request.

## Error Handling (`try / catch / finally`)

Servers must handle unexpected failures—malformed JSON, missing files, failed database connections—gracefully without crashing the entire Node.js process.

### Catching Synchronous Errors

Wrap operations that can throw (like `JSON.parse`) inside `try / catch`:

```js
function parseJsonSafely(rawText) {
  try {
    return { data: JSON.parse(rawText), error: null }
  } catch (err) {
    return { data: null, error: err.message }
  } finally {
    // Runs whether try succeeded or catch ran (useful for cleanup)
  }
}

console.log(parseJsonSafely('{"ok": true}'))
console.log(parseJsonSafely('{invalid json'))
```

Expected output:

```text
{ data: { ok: true }, error: null }
{ data: null, error: "Expected property name or '}' in JSON at position 1" }
```

### Throwing Meaningful Errors & Custom `Error` Subclasses

When validating business rules, `throw new Error(...)` (never throw plain strings) so you preserve the `.message` and `.stack` trace. In backend APIs, subclassing `Error` lets you attach an HTTP `statusCode`:

```js
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message)
    this.name = 'AppError'
    this.statusCode = statusCode
  }
}

function findUser(users, id) {
  const user = users.find((u) => u.id === id)
  if (!user) {
    throw new AppError(`User ${id} not found`, 404)
  }
  return user
}

try {
  findUser([{ id: 1, name: 'Asha' }], 99)
} catch (err) {
  if (err instanceof AppError) {
    console.log(`HTTP ${err.statusCode}: ${err.message}`)
  } else {
    console.log('HTTP 500: Unexpected server error')
  }
}
```

Expected output:

```text
HTTP 404: User 99 not found
```

> [!WARNING]
> Never use an empty `catch (err) {}` block that silently swallows errors. At minimum, log the failure or transform it into a structured error response so bugs do not disappear silently.

## Common Mistakes

- **Throwing strings (`throw 'Not found'`)**: Plain strings lack stack traces and `.message`, breaking centralized Express error handlers. Always throw `new Error(...)` or a subclass.
- **Expecting synchronous `try / catch` to catch callback errors**: Errors thrown inside a later `setTimeout` or callback run after `try` has already exited; async operations need Promises or `async/await` (covered in upcoming lessons).

## Practice Exercise

1. Write a factory function `createPrefixLogger(prefix)` that uses a closure to return a `log(message)` function printing `[${prefix}] ${message}`.
2. Write a function `divide(a, b)` that throws an `Error('Cannot divide by zero')` if `b === 0`, and test calling it inside `try / catch`.

```js
// Example solution
function createPrefixLogger(prefix) {
  return (message) => console.log(`[${prefix}] ${message}`)
}

const authLog = createPrefixLogger('AUTH')
authLog('Token verified') // [AUTH] Token verified

function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero')
  }
  return a / b
}

try {
  console.log(divide(10, 0))
} catch (err) {
  console.log(`Error: ${err.message}`) // Error: Cannot divide by zero
}
```

## Summary

Lexical scope isolates variables safely, closures power configurable backend factories and middleware, and structured `try / catch` blocks with `Error` subclasses let APIs fail predictably without crashing the server.
