---
title: "Caching Strategies"
slug: "advanced-backend/caching"
category: "Advanced Backend"
description: "In-memory and HTTP caching patterns to reduce latency and database load in backend services."
difficulty: "intermediate"
prerequisites:
  - "REST API Design"
  - "Express.js"
relatedTopics:
  - "advanced-backend/logging"
  - "mysql/connection-pool"
previousTopic: null
nextTopic: "advanced-backend/security"
---

# Caching Strategies

Caching stores the result of expensive operations so subsequent requests can be served faster and with less load on databases and downstream services. In backend systems, caching is one of the highest-impact optimizations available.

## Why Caching Matters

- Reduces response latency for end users.
- Lowers database CPU and I/O pressure.
- Protects upstream services from traffic spikes.
- Improves throughput without scaling hardware.

## Layers of Caching

### 1. In-Memory (Application) Cache

Stored inside the Node.js process. Fastest, but lost on restart and not shared across instances.

```js
const cache = new Map();

function getUser(id) {
  if (cache.has(id)) return cache.get(id);
  const user = db.findUser(id);
  cache.set(id, user);
  return user;
}
```

For production, prefer `lru-cache` or `node-cache` with TTL and size limits:

```js
import { LRUCache } from 'lru-cache';

const cache = new LRUCache({ max: 500, ttl: 1000 * 60 }); // 1 minute
```

### 2. Distributed Cache (Redis / Memcached)

Shared across multiple server instances. Survives process restarts.

```js
import { createClient } from 'redis';
const redis = createClient({ url: process.env.REDIS_URL });
await redis.connect();

async function getProduct(id) {
  const cached = await redis.get(`product:${id}`);
  if (cached) return JSON.parse(cached);
  const product = await db.getProduct(id);
  await redis.setEx(`product:${id}`, 300, JSON.stringify(product));
  return product;
}
```

### 3. HTTP Caching

Leverage browser and CDN caches via headers.

```js
app.get('/api/products/:id', async (req, res) => {
  const product = await getProduct(req.params.id);
  res.set('Cache-Control', 'public, max-age=300');
  res.set('ETag', `"${product.version}"`);
  res.json(product);
});
```

Conditional requests with `If-None-Match` can return `304 Not Modified`, saving bandwidth.

## Cache Invalidation

The hardest part of caching. Common strategies:

- **TTL (Time-To-Live):** Expire entries after a fixed duration.
- **Event-based:** Invalidate on writes (e.g., on `UPDATE products`).
- **Versioning:** Include a version in the cache key (`product:v2:42`).

```js
// Invalidate on update
await redis.del(`product:${id}`);
```

## Common Patterns

- **Cache-Aside (Lazy Loading):** App checks cache first; on miss, loads from DB and populates cache.
- **Write-Through:** Writes go to cache and DB together.
- **Write-Behind:** Writes go to cache, async flushed to DB.

## Common Mistakes

- Caching mutable, user-specific data without scoping keys (`user:42:cart`).
- Storing stale data too long (no invalidation).
- Unbounded in-memory caches causing memory leaks.
- Caching error responses.

## Security Considerations

- Never cache sensitive or personalized data in shared/CDN caches without `private`.
- Scope cache keys by user/tenant to prevent data leakage.
- Sanitize cached payloads; treat cache as untrusted on read.
- Set short TTLs for auth-related data.

## Summary

Start with HTTP caching for public resources, add an in-memory or Redis cache for hot database queries, and always design invalidation alongside the cache. Measure hit rates and latency to confirm the benefit.