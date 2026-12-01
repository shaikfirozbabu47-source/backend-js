---
title: "Role‑Based Access Control (RBAC)"
slug: "authentication/rbac"
category: "Authentication & Authorization"
description: "Implementing roles, permissions, and middleware to protect resources based on user roles."
difficulty: "intermediate"
prerequisites:
  - "Protected Routes"
relatedTopics:
  - "authentication/protected-routes"
  - "authentication/jwt"
previousTopic: "authentication/protected-routes"
nextTopic: null
---

# Role‑Based Access Control (RBAC)

## Concepts

- **Role**: a grouping of permissions (e.g., `admin`, `user`, `guest`).
- **Permission**: a specific operation (e.g., `read:posts`, `delete:users`).
- **User‑role assignment**: each user has one or more roles.

## Implementation pattern

1. **Store roles** in the user document (or a separate collection).
2. **Define a role map** that lists allowed routes/actions per role.
3. **Create middleware** that checks the user’s role before allowing access.

### Role map example (in code)

```js
const roleMap = {
  admin: ['*'], // asterisk means all permissions
  user: ['read:posts', 'create:posts'],
  guest: ['read:posts'],
};
```

### Middleware

```js
function authorize(...requiredPermissions) {
  return (req, res, next) => {
    const userRoles = req.user.roles; // fetched from DB or JWT payload
    // Check if any role has all required permissions
    const hasAccess = requiredPermissions.some(perm =>
      userRoles.some(role => roleMap[role] && roleMap[role].includes(perm))
    );
    if (!hasAccess) return res.status(403).json({ error: 'Forbidden' });
    next();
  };
}
```

### Usage

```js
router.delete('/post/:id',
  authenticateToken,
  authorize('delete:posts'),
  async (req, res) => {
    // delete post logic
    res.json({ deleted: true });
  }
);
```

## Tips

- Keep the role map in a central config file for easy updates.
- Use environment‑specific roles if needed.
- Combine with **attribute‑based access control (ABAC)** for more granular decisions if the project grows.

### 📌 Checklist

- [ ] Users have `roles` array in their profile/JWT.
- [ ] Role map defines permitted actions per role.
- [ ] Middleware `authorize` (or similar) checks permissions before route logic.
- [ ] Tests cover both authorized and forbidden scenarios.
