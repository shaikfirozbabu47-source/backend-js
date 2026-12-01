---
title: "HTTP and HTTPS"
slug: "backend-fundamentals/http-protocol"
category: "Backend Fundamentals"
description: "Understand how HTTP structures web communication, how HTTPS adds TLS encryption and trust, and what constitutes every HTTP request and response."
difficulty: "beginner"
prerequisites:
  - "How the Internet Works"
relatedTopics:
  - "backend-fundamentals/http-protocol/headers-payloads"
  - "backend-fundamentals/http-protocol/methods-status"
  - "backend-fundamentals/apis-and-json"
previousTopic: "backend-fundamentals/how-the-internet-works"
nextTopic: "backend-fundamentals/http-protocol/headers-payloads"
---

## What Is HTTP?

**HTTP (Hypertext Transfer Protocol)** is the text- and frame-based application protocol used by web browsers, mobile apps, and backend services to exchange data over the internet.

HTTP is **stateless** by design: each request must carry all the context the server needs to understand and authorize it (such as an authentication header or session cookie). The protocol itself does not remember earlier requests, which keeps servers simple and horizontally scalable.

## HTTP vs HTTPS

Standard **HTTP** sends requests and responses in plain text. Anyone positioned on the network between the client and server (such as an open Wi-Fi router) could read passwords, tokens, or personal data—or inject malicious content into responses.

**HTTPS (HTTP over TLS)** runs the exact same HTTP semantics inside an encrypted **TLS (Transport Layer Security)** tunnel, providing three critical guarantees:

| Guarantee | What It Protects Against |
| --- | --- |
| **Confidentiality** | Eavesdroppers cannot read headers, cookies, URLs, or JSON payloads in transit. |
| **Integrity** | Network intermediaries cannot silently alter data without invalidating the cryptographic check. |
| **Authenticity** | A verified TLS certificate proves the client is talking to the real domain owner, not an impersonator. |

```text
HTTP  (Port 80):   Client  <==== Plaintext HTTP ====>  Server   (Readable by intermediaries)
HTTPS (Port 443):  Client  <==== [ TLS Encrypted [ HTTP ] ] ====>  Server   (Private & verified)
```

> [!WARNING]
> Always use HTTPS in production—even for internal API calls or seemingly non-sensitive endpoints. Modern browsers block mixed HTTP calls from HTTPS pages, and `Secure` cookies will not be sent over plain HTTP.

### Evolution of HTTP Versions

- **HTTP/1.1**: Text-based protocol still widely used between reverse proxies and Node.js servers. Supports persistent connections (`keep-alive`).
- **HTTP/2**: Introduces binary framing, header compression, and multiplexing multiple parallel requests over a single TCP connection.
- **HTTP/3**: Runs over **QUIC** (UDP-based) to eliminate TCP head-of-line blocking and speed up handshakes on unreliable mobile networks.

## Requests and Responses at a Glance

Every HTTP exchange consists of two structured messages: a **request** sent by the client and a **response** returned by the server.

### Anatomy of an HTTP Request

```http
POST /api/courses HTTP/1.1
Host: api.backendjs.dev
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
  "title": "Express Middleware",
  "level": "intermediate"
}
```

A request contains:

1. **Request line**: The HTTP method (`POST`), target path (`/api/courses`), and protocol version (`HTTP/1.1`).
2. **Headers**: Key-value metadata describing the host, payload format (`Content-Type`), and credentials (`Authorization`).
3. **Blank line**: Separates headers from the optional body.
4. **Body**: Optional payload data (most commonly JSON for APIs).

### Anatomy of an HTTP Response

```http
HTTP/1.1 201 Created
Content-Type: application/json
Cache-Control: no-store

{
  "id": 42,
  "title": "Express Middleware",
  "level": "intermediate"
}
```

A response contains:

1. **Status line**: Protocol version (`HTTP/1.1`), numeric status code (`201`), and reason phrase (`Created`).
2. **Headers**: Metadata describing the response content type, caching rules, or cookies (`Set-Cookie`).
3. **Blank line + Body**: The returned data (JSON, HTML, binary file, or empty for `204 No Content`).

You can send this exact request using `curl`:

```bash
curl -X POST https://api.backendjs.dev/api/courses \
  -H "Content-Type: application/json" \
  -d '{"title": "Express Middleware", "level": "intermediate"}'
```

> [!NOTE]
> `GET` requests carry parameters in the URL path or query string (`/api/courses?level=beginner`) and should not rely on a request body.

## Common Mistakes

- **Deploying APIs without HTTPS**: Testing locally over `http://localhost:3000` is completely normal, but production servers should always sit behind TLS/HTTPS.
- **Forgetting the `Content-Type: application/json` header**: Express's `express.json()` middleware only parses a JSON request body when the client sends the matching `Content-Type` header.

## Summary

HTTP defines the stateless request-response message format of the web, while HTTPS wraps HTTP in TLS encryption to guarantee privacy, integrity, and server identity. Every HTTP message pairs a start line and metadata headers with an optional body.
