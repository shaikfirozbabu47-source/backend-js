---
title: "Arrays, Objects & Destructuring"
slug: "javascript/arrays-objects-destructuring"
category: "JavaScript"
description: "Work confidently with JavaScript objects, array transformation methods (map, filter, find, reduce), spread syntax, and object/array destructuring in backend code."
difficulty: "beginner"
prerequisites:
  - "Conditions, Loops & Functions"
relatedTopics:
  - "javascript/scope-closures-errors"
  - "backend-fundamentals/apis-and-json"
  - "mysql/joins"
previousTopic: "javascript/control-flow-functions"
nextTopic: "javascript/scope-closures-errors"
---

## Objects in Backend JavaScript

In backend APIs, almost every piece of data—an HTTP request body, a database row, a user session, or a JSON response—is represented as an **object** of key-value pairs.

```js
const user = {
  id: 42,
  name: 'Nadia Khan',
  role: 'student',
}

// Dot notation vs dynamic bracket notation
const field = 'role'
console.log(user.name)
console.log(user[field])

// Utility methods for inspecting objects
console.log(Object.keys(user))
console.log(Object.entries(user))
```

Expected output:

```text
Nadia Khan
student
[ 'id', 'name', 'role' ]
[ [ 'id', 42 ], [ 'name', 'Nadia Khan' ], [ 'role', 'student' ] ]
```

### Creating Updated Copies with Spread (`...`)

Instead of mutating an input object directly, use **object spread (`...`)** to build a new object with updated or extra properties:

```js
const baseUser = { id: 42, name: 'Nadia Khan', role: 'student' }
const promotedUser = { ...baseUser, role: 'admin', updatedAt: '2026-12-01' }

console.log(baseUser.role)
console.log(promotedUser)
```

Expected output:

```text
student
{ id: 42, name: 'Nadia Khan', role: 'admin', updatedAt: '2026-12-01' }
```

## Essential Array Methods

Databases return arrays of rows, and APIs frequently filter, transform, or summarize them before returning JSON. Prefer non-mutating array methods:

| Method | Purpose | Returns |
| --- | --- | --- |
| `map()` | Transform every item | New array of the same length |
| `filter()` | Keep items matching a condition | New array (0 to N items) |
| `find()` | Find the first matching item | Matching item or `undefined` |
| `some()` / `every()` | Check if any or all items match | `true` or `false` |
| `reduce()` | Combine items into a single value (sum, map, group) | Accumulated value |

### Practical Example: Sanitizing Database Records

Suppose a database query returns user objects that include `passwordHash`. You must strip sensitive fields and filter inactive accounts before sending the response:

```js
const dbUsers = [
  { id: 1, email: 'a@dev.io', passwordHash: '$2a$...', active: true },
  { id: 2, email: 'b@dev.io', passwordHash: '$2a$...', active: false },
  { id: 3, email: 'c@dev.io', passwordHash: '$2a$...', active: true },
]

const publicUsers = dbUsers
  .filter((user) => user.active)
  .map((user) => ({ id: user.id, email: user.email }))

const firstUser = dbUsers.find((user) => user.id === 3)

console.log(publicUsers)
console.log(firstUser.email)
```

Expected output:

```text
[ { id: 1, email: 'a@dev.io' }, { id: 3, email: 'c@dev.io' } ]
c@dev.io
```

## Destructuring

**Destructuring** unpacks properties from objects or elements from arrays into concise local variables. You will see it in nearly every Express route and MySQL query.

### Object Destructuring (with Defaults & Renaming)

```js
const req = {
  params: { id: '15' },
  query: { page: '2' },
  body: { title: 'Learn Express', published: true },
}

// Extract, rename (id -> noteId), and set defaults (limit = 20)
const { id: noteId } = req.params
const { page = '1', limit = '20' } = req.query
const { title, published = false } = req.body

console.log({ noteId, page, limit, title, published })
```

Expected output:

```text
{ noteId: '15', page: '2', limit: '20', title: 'Learn Express', published: true }
```

### Array Destructuring

Database libraries like `mysql2` return `[rows, fields]` tuples. Array destructuring grabs the first element cleanly:

```js
const queryResult = [[{ id: 1, title: 'Intro to SQL' }], ['fieldMeta']]
const [rows] = queryResult

console.log(rows)
```

Expected output:

```text
[ { id: 1, title: 'Intro to SQL' } ]
```

> [!NOTE]
> Destructuring works inside function parameters too: `function createNote({ title, userId }) { ... }` is a clean pattern for service functions accepting an options object.

## Common Mistakes

- **Mutating arrays with `sort()` or `push()` on shared state**: `Array.prototype.sort()` sorts the original array in place! Copy first with `[...items].sort(...)` or use modern `.toSorted(...)`.
- **Destructuring `undefined` without a fallback**: `const { email } = req.body` throws a `TypeError` if `req.body` is `undefined`. Use `const { email } = req.body || {}` when an object might be missing.

## Practice Exercise

Given an array of order items:

```js
const items = [
  { name: 'Domain', price: 12, paid: true },
  { name: 'Hosting', price: 20, paid: true },
  { name: 'Backup', price: 5, paid: false },
]
```

1. Use `filter()` to keep only `paid` items.
2. Use `reduce()` to calculate the total revenue of those paid items.
3. Use `map()` to extract an array of just the paid item names.

```js
// Example solution
const paidItems = items.filter((item) => item.paid)
const totalRevenue = paidItems.reduce((sum, item) => sum + item.price, 0)
const paidNames = paidItems.map(({ name }) => name)

console.log({ totalRevenue, paidNames })
// Expected: { totalRevenue: 32, paidNames: [ 'Domain', 'Hosting' ] }
```

## Summary

Objects and arrays model almost all data flowing through a Node.js backend. Combining spread syntax, `map`/`filter`/`find`/`reduce`, and destructuring makes request parsing and response formatting concise and bug-resistant.
