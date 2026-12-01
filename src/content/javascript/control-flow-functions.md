---
title: "Conditions, Loops & Functions"
slug: "javascript/control-flow-functions"
category: "JavaScript"
description: "Learn how to branch logic cleanly with guard clauses and switch statements, iterate over data with loops, and write reusable functions in backend JavaScript."
difficulty: "beginner"
prerequisites:
  - "Variables, Data Types & Operators"
relatedTopics:
  - "javascript/arrays-objects-destructuring"
  - "javascript/scope-closures-errors"
  - "express/routing"
previousTopic: "javascript"
nextTopic: "javascript/arrays-objects-destructuring"
---

## Conditions and Guard Clauses

Backend handlers constantly make decisions: Is the user logged in? Is the email formatted properly? Is the user an admin?

### `if / else if / else` and Guard Clauses

Beginners often nest `if` statements inside each other, making code hard to read. In backend code, prefer **guard clauses** (early returns) to reject invalid cases first and keep the main logic flat:

```js
function validateSignup(email, password) {
  if (!email || !email.includes('@')) {
    return { valid: false, error: 'A valid email is required.' }
  }

  if (!password || password.length < 8) {
    return { valid: false, error: 'Password must be at least 8 characters.' }
  }

  return { valid: true, error: null }
}

console.log(validateSignup('bad-email', 'secret123'))
console.log(validateSignup('dev@example.com', 'secret123'))
```

Expected output:

```text
{ valid: false, error: 'A valid email is required.' }
{ valid: true, error: null }
```

### `switch` and Ternary (`? :`)

Use `switch` when matching one variable against several fixed values (such as user roles or HTTP methods), and the ternary operator `condition ? a : b` for short single-line assignments:

```js
function getPermissions(role) {
  switch (role) {
    case 'admin':
      return ['read', 'write', 'delete']
    case 'editor':
      return ['read', 'write']
    default:
      return ['read']
  }
}

const isProduction = true
const logLevel = isProduction ? 'error' : 'debug'

console.log(getPermissions('editor'))
console.log(logLevel)
```

Expected output:

```text
[ 'read', 'write' ]
error
```

## Loops

Loops repeat an operation across collections of records, retry attempts, or batch jobs.

### `for...of` (Recommended for Arrays)

`for...of` iterates cleanly over every value in an array (and works seamlessly with `await` inside `async` functions):

```js
const routes = ['/health', '/api/users', '/api/notes']

for (const route of routes) {
  console.log(`Registered route: ${route}`)
}
```

Expected output:

```text
Registered route: /health
Registered route: /api/users
Registered route: /api/notes
```

### Classic `for`, `while`, `break`, and `continue`

Use a classic `for` loop when you need an explicit index or fixed repetition count, and `while` when looping until a condition changes:

```js
for (let attempt = 1; attempt <= 4; attempt += 1) {
  if (attempt === 2) {
    continue // Skip attempt 2
  }
  console.log(`Attempt #${attempt}`)
  if (attempt === 3) {
    break // Stop once succeeded
  }
}
```

Expected output:

```text
Attempt #1
Attempt #3
```

## Functions

Functions group reusable logic into named, testable units. In backend JavaScript, you will write both **function declarations** and **arrow functions**.

### Declarations vs Arrow Functions

```js
// 1. Function declaration (great for top-level named handlers and helpers)
function formatApiResponse(data, status = 200) {
  return { status, data }
}

// 2. Arrow function (concise syntax for callbacks and inline transforms)
const normalizeEmail = (email) => email.trim().toLowerCase()

console.log(formatApiResponse({ ok: true }))
console.log(normalizeEmail('  Asha@Example.COM '))
```

Expected output:

```text
{ status: 200, data: { ok: true } }
asha@example.com
```

### Default Parameters and Rest Parameters (`...`)

Default parameters supply fallback values when arguments are omitted (`undefined`), while **rest parameters** collect any number of arguments into an array:

```js
function sumPrices(taxRate = 0.1, ...prices) {
  let subtotal = 0
  for (const price of prices) {
    subtotal += price
  }
  return Number((subtotal * (1 + taxRate)).toFixed(2))
}

console.log(sumPrices(0.1, 10, 20, 5))
```

Expected output:

```text
38.5
```

> [!TIP]
> Keep helper functions small and **pure** where possible: take inputs as arguments and return a result without mutating outside variables. Pure functions are much easier to unit test.

## Common Mistakes

- **Forgetting `return` inside `{}` arrow functions**: `x => x * 2` returns automatically, whereas `x => { x * 2 }` returns `undefined` unless you write `return x * 2`.
- **Forgetting `break` in `switch` without `return`**: If a `case` does not `return` or `break`, execution "falls through" into the next case.

## Practice Exercise

Write a function `countActiveUsers(users)` that accepts an array of user objects (`{ name, active }`) and returns the number of active users:

1. If `users` is not an array (`!Array.isArray(users)`), return `0` immediately using a guard clause.
2. Loop through `users` with `for...of` and increment a counter whenever `user.active === true`.
3. Test with both `[{ name: 'Ali', active: true }, { name: 'Mia', active: false }]` and `null`.

```js
// Example solution
function countActiveUsers(users) {
  if (!Array.isArray(users)) {
    return 0
  }

  let count = 0
  for (const user of users) {
    if (user.active) {
      count += 1
    }
  }
  return count
}

console.log(countActiveUsers([{ name: 'Ali', active: true }, { name: 'Mia', active: false }])) // 1
console.log(countActiveUsers(null)) // 0
```

## Summary

Guard clauses keep conditional logic readable, `for...of` and `for` loops handle sequential processing cleanly, and functions with default and rest parameters form the reusable building blocks of backend APIs.
