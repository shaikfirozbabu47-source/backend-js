---
title: "HTTP Methods & Status Codes"
slug: "backend-fundamentals/http-protocol/methods-status"
category: "Backend Fundamentals"
description: "Master HTTP request methods (GET, POST, PUT, PATCH, DELETE) including safety and idempotency, alongside the HTTP status codes every backend API should return."
difficulty: "beginner"
prerequisites:
  - "Requests, Headers & Payloads"
relatedTopics:
  - "backend-fundamentals/rest-apis"
  - "express/routing"
  - "backend-fundamentals/apis-and-json"
previousTopic: "backend-fundamentals/http-protocol/headers-payloads"
nextTopic: "backend-fundamentals/apis-and-json"
---

## HTTP Methods

An **HTTP method** (sometimes called an HTTP verb) declares the client's intended action on the target resource. Choosing the right method allows browsers, proxies, caches, and developers to reason cleanly about what an endpoint will do.

### Core Methods Compared

| Method | Action | Request Body | Safe? | Idempotent? |
| --- | --- | --- | --- | --- |
| `GET` | Read a resource or collection | No | Yes | Yes |
| `POST` | Create a resource or trigger an action | Yes | No | No |
| `PUT` | Replace an entire resource | Yes | No | Yes |
| `PATCH` | Partially update specific fields | Yes | No | Usually (depends on design) |
| `DELETE` | Remove a resource | Optional | No | Yes |
| `HEAD` | Same as `GET`, but headers only (no body) | No | Yes | Yes |
| `OPTIONS` | Query allowed methods (used by CORS preflight) | No | Yes | Yes |

### Safe vs Idempotent

Two protocol properties matter deeply when building reliable backends:

- **Safe**: Calling the method does not modify server state (only `GET`, `HEAD`, and `OPTIONS` are safe). Crawlers and browser preloading assume `GET` requests have zero side effects.
- **Idempotent**: Repeating the exact same request multiple times leaves the server in the same final state as calling it once. For example, calling `DELETE /api/users/42` twice results in user `42` no longer existing (first call `204` or `200`, second call `404`), whereas calling `POST /api/orders` twice creates **two** separate orders.

```text
PUT   /api/users/42   { "name": "Asha", "role": "editor" }  --> Replaces entire record
PATCH /api/users/42   { "role": "admin" }                   --> Updates only "role"
```

> [!IMPORTANT]
> Never use `GET` for state-changing actions like `/api/users/42/delete` or `/logout`. Link prefetchers, search bots, or accidental page refreshes could trigger destructive operations.

## HTTP Status Codes

Every HTTP response starts with a three-digit **status code** telling the client whether the request succeeded, redirected, failed due to client input, or failed due to a server error.

### Status Code Categories

- **`1xx` (Informational)**: Protocol-level status such as `101 Switching Protocols` (used during WebSocket upgrades).
- **`2xx` (Success)**: The request was received, understood, and accepted.
- **`3xx` (Redirection)**: Further action is needed, such as following a new URL or reusing a cached response.
- **`4xx` (Client Error)**: The client sent invalid input, missing credentials, or requested a nonexistent resource.
- **`5xx` (Server Error)**: The client's request looked valid, but the backend failed while fulfilling it.

### Essential Status Codes for Backend APIs

| Code | Meaning | When Your Backend Should Return It |
| --- | --- | --- |
| `200 OK` | Request succeeded | Successful `GET`, `PUT`, `PATCH`, or action with response body |
| `201 Created` | New resource created | Successful `POST` that inserts a record (often with `Location` header) |
| `204 No Content` | Succeeded with empty body | Successful `DELETE` or update returning no JSON body |
| `304 Not Modified` | Cached copy is still fresh | Client's `ETag` or `If-Modified-Since` matches current data |
| `400 Bad Request` | Malformed request syntax | Unparseable JSON or missing required query/body structure |
| `401 Unauthorized` | Authentication required/failed | Missing, expired, or invalid JWT/session token |
| `403 Forbidden` | Authenticated, but not allowed | Valid user lacks permission (e.g., non-admin hitting admin route) |
| `404 Not Found` | Resource does not exist | Unknown route or database record ID not found |
| `409 Conflict` | State conflict | Duplicate email on signup or concurrent edit conflict |
| `422 Unprocessable Content` | Semantic validation failed | Valid JSON syntax, but field rules failed (e.g., invalid email) |
| `429 Too Many Requests` | Rate limit exceeded | Client exceeded allowed request quota |
| `500 Internal Server Error` | Unexpected server failure | Unhandled exception or database outage |
| `503 Service Unavailable` | Temporarily overloaded/down | Maintenance mode or upstream dependency unreachable |

### Practical Example: Distinguishing `401` vs `403` vs `404`

```js
// Middleware and route checks returning accurate status codes
export async function updateCourse(req, res, db) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' })
  }

  const course = await db.findCourseById(req.params.id)
  if (!course) {
    return res.status(404).json({ error: 'Course not found' })
  }

  if (course.authorId !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ error: 'You do not own this course' })
  }

  const updated = await db.updateCourse(course.id, req.body)
  return res.status(200).json(updated)
}
```

> [!WARNING]
> Do not return `200 OK` with `{ "success": false, "error": "Not found" }` for failures. Frontend `fetch()` checks `response.ok`, HTTP caches, and monitoring alerts all rely on genuine `4xx`/`5xx` status codes.

## Common Mistakes

- **Confusing `401` and `403`**: Use `401` when the client has **not proven who they are** (unauthenticated); use `403` when we know who they are, but **they lack permission** (unauthorized).
- **Exposing stack traces in `500` responses**: Log the full error internally on the server, and return a safe generic message (`"Internal server error"`) to clients in production.

## Summary

HTTP methods express *intent* (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) along with safety and idempotency guarantees, while status codes (`2xx`, `3xx`, `4xx`, `5xx`) communicate exact outcomes to clients. Using both accurately makes APIs self-descriptive and dependable.
