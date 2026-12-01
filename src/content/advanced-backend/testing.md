---
title: "API Testing"
slug: "advanced-backend/testing"
category: "Advanced Backend"
description: "Unit and integration testing strategies for Node.js and Express APIs."
difficulty: "intermediate"
prerequisites:
  - "Express.js"
  - "REST API Design"
relatedTopics:
  - "advanced-backend/logging"
  - "advanced-backend/security"
previousTopic: "advanced-backend/logging"
nextTopic: null
---

# API Testing

Testing validates that your API behaves correctly, handles errors gracefully, and remains stable as code changes. A good test suite covers units, integration, and end-to-end flows.

## Testing Pyramid

- **Unit tests:** Pure functions, validators, helpers. Fast, many.
- **Integration tests:** Routes + database + middleware. Slower, fewer.
- **E2E tests:** Full HTTP requests against a running server. Slowest, fewest.

## Popular Tools

- **Jest** — test runner and assertion library.
- **Vitest** — fast, Vite-native alternative.
- **Supertest** — HTTP assertions against Express apps.
- **mongodb-memory-server / testcontainers** — ephemeral databases.

```bash
npm i -D jest supertest
```

## Unit Test Example

```js
// utils/sum.js
export const sum = (a, b) => a + b;

// sum.test.js
import { sum } from './sum';
test('adds numbers', () => {
  expect(sum(2, 3)).toBe(5);
});
```

## Integration Test with Supertest

```js
import request from 'supertest';
import app from '../app';

describe('GET /users', () => {
  it('returns list of users', async () => {
    const res = await request(app).get('/users');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
```

Export `app` without calling `listen` so Supertest can bind its own port.

## Testing with a Database

Use a separate test database or an in-memory instance.

```js
beforeAll(async () => await db.connect(process.env.TEST_DB_URL));
afterEach(async () => await db.clear());
afterAll(async () => await db.disconnect());
```

Seed minimal fixtures per test to keep tests isolated.

## Mocking External Services

Mock third-party APIs and email/SMS providers to keep tests deterministic and fast.

```js
jest.mock('../services/email', () => ({
  send: jest.fn().mockResolvedValue(true),
}));
```

## Testing Error Paths

Assert status codes and error shapes for invalid input, missing auth, and not-found resources.

```js
it('returns 400 for invalid email', async () => {
  const res = await request(app).post('/register').send({ email: 'bad' });
  expect(res.status).toBe(400);
});
```

## Coverage & CI

- Run tests on every PR via GitHub Actions.
- Aim for meaningful coverage, not 100%.
- Fail CI on coverage regression if desired.

```json
"scripts": {
  "test": "jest --runInBand",
  "test:watch": "jest --watch"
}
```

## Common Mistakes

- Tests depending on execution order.
- Shared mutable state between tests.
- Hitting real external services in unit tests.
- Testing implementation details instead of behavior.

## Security Considerations

- Use fake/test credentials; never production secrets.
- Sanitize test data; avoid real PII.
- Run tests in isolated environments.
- Keep test dependencies updated.

## Summary

Combine fast unit tests, focused integration tests with Supertest, and a clean test database. Test happy paths and error paths, mock externals, and run everything in CI for confidence.