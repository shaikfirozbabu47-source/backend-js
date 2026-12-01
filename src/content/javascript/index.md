---
title: "Variables, Data Types & Operators"
slug: "javascript"
category: "JavaScript"
description: "Learn the core building blocks of JavaScript for backend development: declaring variables safely with const and let, working with primitive and reference data types, and using modern operators."
difficulty: "beginner"
prerequisites:
  - "REST API Design"
relatedTopics:
  - "javascript/control-flow-functions"
  - "javascript/arrays-objects-destructuring"
  - "nodejs"
previousTopic: null
nextTopic: "javascript/control-flow-functions"
---

## Why JavaScript Fundamentals Matter on the Backend

On the backend, your JavaScript code reads incoming HTTP payloads, validates user input, queries databases, transforms JSON records, and handles unexpected failures. Mastering variables, types, and operators keeps your server code predictable and prevents subtle bugs when dealing with missing or malformed client input.

## Declaring Variables (`const`, `let`, and `var`)

JavaScript offers three variable keywords, though modern code only uses two:

- **`const`**: Creates a variable whose binding cannot be reassigned. Use `const` by default for configuration values, imported modules, database pools, and objects.
- **`let`**: Creates a block-scoped variable that can be reassigned later (such as a retry counter or accumulator inside a loop).
- **`var`**: Legacy keyword with confusing function-scoping and hoisting rules. Avoid `var` in modern Node.js projects.

```js
const port = 3000
const appName = 'BackendJS Academy'

let requestCount = 0
requestCount += 1

console.log(`${appName} on port ${port} (requests: ${requestCount})`)
```

Expected output:

```text
BackendJS Academy on port 3000 (requests: 1)
```

> [!NOTE]
> `const` prevents reassigning the variable itself (`user = ...`), **not** mutating properties inside an object (`user.role = 'admin'`). We will explore objects and immutability in [Arrays, Objects & Destructuring](/tutorials/javascript/arrays-objects-destructuring).

## Core Data Types

JavaScript values fall into **primitive** types (single immutable values) and **object/reference** types (collections and structured data).

| Type | Example | Common Backend Use |
| --- | --- | --- |
| `string` | `'hello@dev.io'` | Emails, URLs, SQL strings, JSON text |
| `number` | `200`, `19.99` | Port numbers, HTTP status codes, prices, counts |
| `boolean` | `true`, `false` | Feature flags, `isAdmin`, `isVerified` |
| `undefined` | `undefined` | Missing optional query param or object key |
| `null` | `null` | Intentional empty value (e.g., `deletedAt: null`) |
| `bigint` | `9007199254740993n` | Very large database IDs beyond `Number.MAX_SAFE_INTEGER` |
| `object` | `{ id: 1 }`, `[1, 2]` | JSON payloads, database rows, `Date`, arrays |

### Checking Types Safely (`typeof` and `Array.isArray`)

```js
const statusCode = 201
const message = 'Created'
const active = true
const deletedAt = null
const tags = ['node', 'express']

console.log(typeof statusCode)         // "number"
console.log(typeof message)            // "string"
console.log(typeof active)             // "boolean"
console.log(typeof deletedAt)          // "object" (famous JS quirk!)
console.log(deletedAt === null)        // true (always check null with ===)
console.log(Array.isArray(tags))       // true (arrays return "object" for typeof)
```

Expected output:

```text
number
string
boolean
object
true
true
```

> [!WARNING]
> `typeof null` returns `"object"` due to a historical JavaScript quirk from 1995. Always check `value === null` explicitly, and use `Array.isArray(value)` to check for arrays.

## Essential Operators for Backend Code

### Arithmetic & String Template Literals

```js
const subtotal = 45
const taxRate = 0.1
const total = subtotal + subtotal * taxRate

console.log(`Order total: $${total.toFixed(2)}`)
```

Expected output:

```text
Order total: $49.50
```

### Strict Equality (`===` vs `==`)

Always prefer **strict equality (`===` and `!==`)**, which checks both value and type without automatic type conversion:

```js
console.log(0 === '0')    // false (different types: number vs string)
console.log(0 == '0')     // true  (loose coercion — can hide bugs!)
console.log(404 !== 200)  // true
```

Expected output:

```text
false
true
true
```

### Logical, Nullish Coalescing (`??`), and Optional Chaining (`?.`)

These operators are indispensable when reading optional fields from `req.body`, `req.query`, or `process.env`:

- **`&&` (AND)**: True only when both sides are truthy.
- **`||` (OR)**: Falls back when left side is *falsy* (`false`, `0`, `""`, `null`, `undefined`, `NaN`).
- **`??` (Nullish Coalescing)**: Falls back **only** when the left side is `null` or `undefined`—preserving `0`, `false`, and `""`.
- **`?.` (Optional Chaining)**: Safely reads nested properties without crashing if an intermediate object is `null` or `undefined`.

```js
const request = {
  body: { title: 'Learn Node', retries: 0 },
}

// ?? preserves 0 whereas || would wrongly fall back to 3!
const retriesWithNullish = request.body.retries ?? 3
const retriesWithOr = request.body.retries || 3

// ?. safely avoids TypeError when request.user is undefined
const userEmail = request.user?.email ?? 'anonymous'

console.log({ retriesWithNullish, retriesWithOr, userEmail })
```

Expected output:

```text
{ retriesWithNullish: 0, retriesWithOr: 3, userEmail: 'anonymous' }
```

> [!TIP]
> Use `??` instead of `||` for numeric defaults like `page`, `offset`, `retries`, or `discount = 0`. Otherwise passing `0` would silently get replaced by your default!

## Practice Exercise

Try solving this in a local `practice.js` file and run it with `node practice.js`:

1. Declare a `const` object representing a simulated HTTP request: `{ headers: {}, query: { limit: 0 } }`.
2. Safely extract `authHeader` from `request.headers.authorization` using `?.` and default to `'missing'` with `??`.
3. Extract `limit` from `request.query.limit` using `??` with a default of `20` (confirm `0` is preserved).
4. Print a summary line using a template literal and check `typeof limit === 'number'`.

```js
// Example solution
const request = { headers: {}, query: { limit: 0 } }

const authHeader = request.headers?.authorization ?? 'missing'
const limit = request.query?.limit ?? 20
const isValidNumber = typeof limit === 'number'

console.log(`Auth: ${authHeader} | Limit: ${limit} | Valid: ${isValidNumber}`)
// Expected: Auth: missing | Limit: 0 | Valid: true
```

## Summary

Using `const` and `let`, checking types accurately (`===`, `Array.isArray`, `=== null`), and leveraging `??` and `?.` lets you handle missing or optional backend data safely without unexpected crashes.
