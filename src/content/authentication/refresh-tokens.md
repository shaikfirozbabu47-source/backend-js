---
title: "Refresh Tokens"
slug: "authentication/refresh-tokens"
category: "Authentication & Authorization"
description: "Long‑lived tokens used to obtain new access tokens without re‑authentication; storage and rotation best practices."
difficulty: "intermediate"
prerequisites:
  - "JWT & Access Tokens"
relatedTopics:
  - "authentication/jwt"
  - "authentication/rbac"
previousTopic: "authentication/jwt"
nextTopic: "authentication/rbac"
---

# Refresh Tokens

## Why separate refresh tokens?

- Access tokens expire quickly to limit exposure.
- Refresh tokens allow the user to stay logged in without sending credentials again.

## Secure storage

- **HttpOnly, Secure, SameSite cookies** (recommended).
- Or **client‑side storage** (localStorage/sessionStorage) with careful XSRF token handling – less recommended because of XSS risk.

## Rotation pattern

1. Client sends current refresh token.
2. Server verifies it.
3. Server invalidates the used refresh token.
4. Server issues a **new** refresh token **and** a new access token.
5. Client replaces the old cookie with the new one.

```js
// Example rotation (simplified)
app.post('/token/refresh', async (req, res) => {
  const oldRefresh = req.cookies.refreshToken;
  if (!oldRefresh) return res.sendStatus(401);

  let payload;
  try {
    payload = jwt.verify(oldRefresh, process.env.REFRESH_SECRET);
  } catch (e) {
    return res.sendStatus(403); // invalid/expired
  }

  // Revoke old token (e.g., delete from DB or blacklist)
  await revokeRefreshToken(payload.jti);

  // Issue new pair
  const newAccess = jwt.sign({ sub: payload.sub, role: payload.role },
                             process.env.JWT_SECRET, { expiresIn: '15m' });
  const newRefresh = jwt.sign({ sub: payload.sub, jti: uuidv4() },
                              process.env.REFRESH_SECRET, { expiresIn: '30d' });

  res.cookie('refreshToken', newRefresh, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 30 * 24 * 60 * 60 * 1000
  });

  res.json({ accessToken: newAccess });
});
```

## Revocation strategies

- **Database blacklist** (store `jti` + expiry).
- **Token versioning** (increment a version number per user; compare on verification).
- **Short lifespan** + prompt re‑login if lost.

### Continue

- [Role‑Based Access Control](/tutorials/authentication/rbac)
