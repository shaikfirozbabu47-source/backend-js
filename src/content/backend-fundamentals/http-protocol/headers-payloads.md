---
title: "Requests, Headers & Payloads"
slug: "backend-fundamentals/http-protocol/headers-payloads"
category: "Backend Fundamentals"
description: "Deep dive into HTTP requests and responses: URL anatomy, route vs query parameters, common HTTP headers, and structured message payloads."
difficulty: "beginner"
prerequisites:
  - "HTTP and HTTPS"
relatedTopics:
  - "backend-fundamentals/http-protocol/methods-status"
  - "backend-fundamentals/apis-and-json"
  - "express/middleware"
previousTopic: "backend-fundamentals/http-protocol"
nextTopic: "backend-fundamentals/http-protocol/methods-status"
---

## Understanding Requests and Responses

Every backend endpoint acts as a function that receives an **HTTP request** and produces an **HTTP response**. Understanding where data lives inside a request—URL path, query string, headers, or body—is essential before writing Node.js or Express routes.

```text
https://api.example.com:443/v1/users/42/orders?status=paid&limit=10
\_____/ \_____________/ \_/\__________________/ \___________________/
scheme       host       port     URL path            query string
```

## Where Request Data Lives

Backend APIs receive client inputs from four primary locations:

1. **Path parameters**: Identify a specific resource inside the URL path, such as `42` in `/users/42`.
2. **Query parameters**: Filter, sort, or paginate results after `?`, such as `?status=paid&limit=10`.
3. **Headers**: Carry metadata about the client, content format, or authentication token.
4. **Request body**: Sends structured creation or update data (typically JSON) on `POST`, `PUT`, and `PATCH`.

### Path vs Query Parameters

| Use Case | Recommended Location | Example |
| --- | --- | --- |
| Identify a specific item | Path parameter | `GET /api/orders/1084` |
| Filter a collection | Query parameter | `GET /api/orders?status=shipped` |
| Sort or paginate results | Query parameter | `GET /api/orders?page=2&limit=20` |
| Send form/JSON data to create | Request body | `POST /api/orders` + JSON body |

## Essential HTTP Headers

HTTP headers are case-insensitive `Name: Value` pairs describing the message:

### Common Request Headers

- **`Host`**: Target domain and port (`api.example.com`). Required in HTTP/1.1.
- **`Content-Type`**: Declares the media type of the request body (`application/json`, `multipart/form-data`).
- **`Accept`**: Tells the server what format the client wants back (`application/json`).
- **`Authorization`**: Carries credentials such as `Bearer <token>`.
- **`User-Agent`**: Identifies the browser, mobile client, or HTTP library.

### Common Response Headers

- **`Content-Type`**: Tells the client how to parse the response body (`application/json; charset=utf-8`).
- **`Cache-Control`**: Instructs browsers and CDNs whether and how long to cache the response (`no-store` vs `public, max-age=300`).
- **`Set-Cookie`**: Instructs a browser to store a cookie (commonly with `HttpOnly; Secure; SameSite=Lax`).
- **`Location`**: Used with `201 Created` or `3xx` redirects to point to a resource URL.

## Reading Requests and Writing Responses in Node.js

Here is how a backend handler inspects headers, query parameters, and a JSON payload:

```js
import http from 'node:http'

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`)

  if (req.method === 'POST' && url.pathname === '/api/echo') {
    const chunks = []
    for await (const chunk of req) {
      chunks.push(chunk)
    }

    const rawBody = Buffer.concat(chunks).toString('utf8')
    const payload = rawBody ? JSON.parse(rawBody) : {}

    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    })
    res.end(
      JSON.stringify({
        query: Object.fromEntries(url.searchParams),
        contentType: req.headers['content-type'] || null,
        received: payload,
      }),
    )
    return
  }

  res.writeHead(404, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ error: 'Not found' }))
})

server.listen(3000)
```

> [!TIP]
> In Node.js, HTTP header names on `req.headers` are automatically lowercased (for example, `req.headers['content-type']` and `req.headers.authorization`), even if the client sent `Content-Type`.

## Common Mistakes

- **Sending secrets in URL query strings**: URLs (including query parameters like `?apiKey=...`) are frequently recorded in server access logs, browser history, and proxy logs. Always pass tokens and API keys in the `Authorization` header instead.
- **Omitting `charset=utf-8` or `Content-Type`**: Clients may misinterpret non-ASCII characters or fail to auto-parse JSON if `Content-Type: application/json` is missing.
- **Assuming query parameter values are numbers or booleans**: Query parameters always arrive as strings (`"10"`, `"true"`), so validate and coerce them explicitly on the server.

## Summary

HTTP requests organize inputs across URL path segments, query strings, headers, and message bodies, while responses return status codes, headers, and payloads. Choosing the right container for each piece of data keeps APIs predictable, cacheable, and secure.
