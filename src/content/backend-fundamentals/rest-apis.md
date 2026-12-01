---
title: "REST API Design"
slug: "backend-fundamentals/rest-apis"
category: "Backend Fundamentals"
description: "Learn REST architectural principles, resource-oriented URL design, CRUD endpoint conventions, filtering, pagination, and practical backend API patterns."
difficulty: "beginner"
prerequisites:
  - "APIs & JSON"
  - "HTTP Methods & Status Codes"
relatedTopics:
  - "backend-fundamentals/http-protocol/methods-status"
  - "express/routing"
  - "projects/notes-api"
previousTopic: "backend-fundamentals/apis-and-json"
nextTopic: null
---

## What Is a REST API?

**REST (Representational State Transfer)** is an architectural style for designing networked APIs around **resources** (such as users, courses, notes, or orders) identified by URLs and manipulated using standard HTTP methods.

Instead of inventing custom endpoint verbs like `/createUser` or `/getAllOrdersByDate`, a RESTful API models nouns as resources and lets HTTP methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) express the action.

### Core REST Principles

- **Client-Server Separation**: The UI and data storage evolve independently behind a stable API contract.
- **Statelessness**: Every request contains all information needed to process it (such as an `Authorization` token); the server does not rely on stored client session memory across requests.
- **Uniform Interface**: Consistent resource URLs, standard HTTP methods, predictable JSON representations, and meaningful HTTP status codes.
- **Cacheability**: Responses like public `GET` catalog data declare caching metadata (`Cache-Control`, `ETag`) so clients and CDNs can avoid redundant work.

## Designing Resource URLs

Well-designed REST URLs read cleanly and follow consistent naming rules:

- **Use plural nouns for collections**: `/api/users`, `/api/notes`, `/api/courses`.
- **Use lowercase and kebab-case**: `/api/order-items`, not `/api/OrderItems` or `/api/get_order_items`.
- **Nest sub-resources shallowly**: `/api/courses/12/lessons` expresses ownership clearly; avoid nesting deeper than two levels (prefer `/api/lessons/99` over `/api/tracks/3/courses/12/lessons/99`).
- **Keep actions out of URLs when HTTP methods already express them**: Use `DELETE /api/notes/5` rather than `POST /api/notes/5/delete`.

```text
Collection:   /api/notes          (represents all notes)
Single item:  /api/notes/42       (represents note with ID 42)
Sub-resource: /api/notes/42/tags  (represents tags belonging to note 42)
```

## Standard CRUD Endpoint Mapping

A complete REST resource maps standard operations cleanly across HTTP methods, URLs, JSON payloads, and status codes:

| Operation | Method & URL | Request Body | Success Response |
| --- | --- | --- | --- |
| **List notes** | `GET /api/notes` | None | `200 OK` + JSON array / paginated envelope |
| **Get one note** | `GET /api/notes/42` | None | `200 OK` + JSON object (or `404`) |
| **Create note** | `POST /api/notes` | `{ "title": "..." }` | `201 Created` + created JSON object |
| **Replace note** | `PUT /api/notes/42` | Full note JSON | `200 OK` + updated JSON object |
| **Update fields** | `PATCH /api/notes/42` | Partial JSON fields | `200 OK` + updated JSON object |
| **Delete note** | `DELETE /api/notes/42` | None | `204 No Content` (empty body) |

## Filtering, Sorting, and Pagination

Collection endpoints should use **query parameters** rather than separate routes:

```bash
# Filter by status, sort newest first, and paginate
curl "https://api.example.com/api/notes?archived=false&sort=-createdAt&page=2&limit=20"
```

Returning pagination metadata alongside items helps frontends render page controls cleanly:

```json
{
  "data": [
    { "id": 21, "title": "Express Routers", "archived": false },
    { "id": 22, "title": "MySQL Indexes", "archived": false }
  ],
  "pagination": {
    "page": 2,
    "limit": 20,
    "totalItems": 54,
    "totalPages": 3
  }
}
```

> [!TIP]
> Version breaking API changes cleanly using a path prefix like `/api/v1/notes` when supporting mobile apps or third-party integrations that cannot upgrade instantaneously.

## Practical Express-Style Router Example

Here is how these REST conventions look when structured into clean route handlers:

```js
// Conceptual REST controller routes for /api/v1/notes
export function registerNoteRoutes(router, noteService) {
  router.get('/api/v1/notes', async (req, res) => {
    const page = Number(req.query.page) || 1
    const limit = Math.min(Number(req.query.limit) || 20, 100)
    const result = await noteService.list({ page, limit })
    res.status(200).json(result)
  })

  router.post('/api/v1/notes', async (req, res) => {
    const note = await noteService.create(req.user.id, req.body)
    res.status(201).json(note)
  })

  router.patch('/api/v1/notes/:id', async (req, res) => {
    const updated = await noteService.update(req.params.id, req.user.id, req.body)
    if (!updated) {
      return res.status(404).json({ error: 'Note not found' })
    }
    return res.status(200).json(updated)
  })

  router.delete('/api/v1/notes/:id', async (req, res) => {
    const deleted = await noteService.remove(req.params.id, req.user.id)
    if (!deleted) {
      return res.status(404).json({ error: 'Note not found' })
    }
    return res.status(204).end()
  })
}
```

## Common Mistakes

- **Returning unbounded lists on `GET /api/notes`**: Returning 50,000 database rows in a single response exhausts memory and slows down clients. Always enforce a default `limit` and a maximum cap (such as `100`).
- **Using inconsistent error formats**: Mixing `{ "error": "..." }` on one endpoint and `{ "message": "..." }` on another forces frontend callers to write brittle error-handling code. Standardize one JSON error envelope across your entire API.
- **RPC-style verb URLs everywhere**: Endpoints like `POST /api/updateUserEmail` make caching, routing, and authorization harder than `PATCH /api/users/42`.

## Summary

REST APIs organize backend capabilities around clear resource URLs, standard HTTP methods, stateless requests, JSON representations, and accurate HTTP status codes. With these fundamentals in place, you are ready to dive into **JavaScript** and **Node.js** to implement real backend servers.
