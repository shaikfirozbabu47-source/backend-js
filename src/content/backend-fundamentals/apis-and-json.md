---
title: "APIs & JSON"
slug: "backend-fundamentals/apis-and-json"
category: "Backend Fundamentals"
description: "Learn what an API is, how web APIs act as contracts between frontend and backend systems, and how JSON formats structured data for network transport."
difficulty: "beginner"
prerequisites:
  - "HTTP Methods & Status Codes"
relatedTopics:
  - "backend-fundamentals/rest-apis"
  - "backend-fundamentals/http-protocol/headers-payloads"
  - "express/routing"
previousTopic: "backend-fundamentals/http-protocol/methods-status"
nextTopic: "backend-fundamentals/rest-apis"
---

## What Is an API?

An **API (Application Programming Interface)** is a defined contract that specifies how one piece of software can interact with another without needing to know how the other side is implemented internally.

In software development, you work with APIs at multiple levels:

- **Runtime / Library APIs**: Functions exposed by Node.js or a package, such as `fs.readFile()` or `app.get()`.
- **Web APIs**: Endpoints exposed over HTTP/HTTPS by a backend server so frontends, mobile apps, or external services can exchange structured data.

Think of a web API as a documented menu and counter: the client sends a request matching an agreed URL, HTTP method, and payload shape, and the backend promises a predictable response shape and status code.

```text
+-------------------+      Contract: POST /api/login       +----------------------+
|                   |      Body: { email, password }       |                      |
|  Any Client App   | -----------------------------------> |   Backend Web API    |
|  (React / Mobile) | <----------------------------------- |   (Node + Express)   |
|                   |      200 OK: { user, token }         |                      |
+-------------------+                                      +----------------------+
```

> [!NOTE]
> Because an API defines a strict boundary, you can refactor your backend from raw SQL to a new database schema or add caching without breaking frontend clients—as long as the API contract stays compatible.

## What Is JSON?

**JSON (JavaScript Object Notation)** is a lightweight, language-independent text format for representing structured data. Although inspired by JavaScript object literals, JSON is strictly a **text format** supported by almost every programming language (JavaScript, Python, Go, Java, SQL databases).

### Valid JSON Data Types

JSON supports exactly six value types:

| Type | Example |
| --- | --- |
| **Object** | `{"id": 1, "name": "Asha"}` |
| **Array** | `["nodejs", "express", "mysql"]` |
| **String** | `"BackendJS Academy"` |
| **Number** | `42` or `3.14` |
| **Boolean** | `true` or `false` |
| **Null** | `null` |

### Complete JSON Example

```json
{
  "courseId": 101,
  "title": "Node.js Streams",
  "published": true,
  "durationMinutes": 45,
  "prerequisites": ["JavaScript", "Async/Await"],
  "instructor": {
    "name": "Samira Patel",
    "verified": true
  },
  "deprecatedAt": null
}
```

### Strict JSON Syntax Rules (vs JavaScript Objects)

A valid JavaScript object literal is **not** always valid JSON. JSON enforces strict rules so parsers across every language remain simple and unambiguous:

- All **object keys must use double quotes** (`"title"`, not `title` or `'title'`).
- All **strings must use double quotes** (`"ok"`, not `'ok'`).
- **No trailing commas** after the last property or array item.
- **No comments** (`//` or `/* */` are invalid in standard JSON).
- **No `undefined`, functions, `Date` objects, or `NaN`** values.

## Working with JSON in JavaScript Backends

Over the network, HTTP bodies travel as bytes/text—not live JavaScript objects. Node.js converts between JSON strings and JavaScript values using two built-in methods:

```js
// 1. Parse incoming JSON text into a JavaScript object
const rawJson = '{"email":"dev@example.com","role":"student"}'
const user = JSON.parse(rawJson)
console.log(user.email) // "dev@example.com"

// 2. Serialize a JavaScript object into a JSON string for an HTTP response
const responseBody = JSON.stringify({
  id: 7,
  createdAt: new Date().toISOString(), // Dates serialize to ISO strings
  active: true,
})
```

And from a frontend or Node.js client using `fetch`:

```js
const res = await fetch('https://api.example.com/api/courses', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'REST APIs', level: 'beginner' }),
})

const data = await res.json()
```

> [!WARNING]
> Calling `JSON.parse()` on untrusted or malformed text throws a `SyntaxError`. Always wrap manual `JSON.parse()` calls in `try/catch` (or use Express's built-in `express.json()` error handling) so bad client input returns `400 Bad Request` instead of crashing your server.

## Common Mistakes

- **Returning raw `JSON.stringify` without setting `Content-Type: application/json`**: Without the header, clients or `fetch` wrappers may treat the response as plain text.
- **Mutating or forgetting `undefined` keys during serialization**: `JSON.stringify({ a: 1, b: undefined })` silently omits `"b"`, producing `'{"a":1}'`—use `null` when an empty field should remain visible in the JSON contract.
- **Trusting parsed JSON shape blindly**: `JSON.parse` only guarantees valid JSON syntax; it does not check that `age` is a positive number or `email` is a string. Always validate parsed payloads against a schema.

## Summary

Web APIs establish a clear contract between clients and backend servers, and JSON provides a universal, human-readable text format for serializing structured data across HTTP requests and responses.
