---
title: "Events & EventEmitter"
slug: "nodejs/events"
category: "Node.js"
description: "Learn how Node.js powers its event-driven architecture using the EventEmitter class—listening, emitting events once or repeatedly, and handling error events safely."
difficulty: "beginner"
prerequisites:
  - "File System, Buffers & Streams"
relatedTopics:
  - "nodejs/http-module"
  - "nodejs"
  - "nodejs/runtime"
previousTopic: "nodejs/fs-streams"
nextTopic: "nodejs/http-module"
---

## Event-Driven Architecture in Code

Earlier we learned that Node.js is **event-driven**. Under the hood, core objects such as `http.Server`, readable/writable streams, and `process` all inherit from one class in the **`node:events`** module: **`EventEmitter`**.

`EventEmitter` implements the **observer (publish-subscribe) pattern**:

- An emitter object **emits** named events when something happens (`'request'`, `'data'`, `'order:created'`).
- Listener functions **subscribe** to those event names and react independently without tightly coupling modules together.

```text
emitter.emit('order:created', order)
         |
         +---> Listener 1: Send confirmation email
         +---> Listener 2: Update analytics metrics
         +---> Listener 3: Write audit log
```

## Core `EventEmitter` Methods

| Method | Behavior |
| --- | --- |
| `emitter.on(event, fn)` | Registers a listener that runs **every time** `event` is emitted. |
| `emitter.once(event, fn)` | Registers a listener that runs **at most once**, then automatically unsubscribes. |
| `emitter.emit(event, ...args)` | Synchronously invokes all listeners registered for `event`, passing `...args`. |
| `emitter.off(event, fn)` | Removes a specific listener function (alias for `removeListener`). |

## Practical Example: Order Event Bus

Decoupling side effects (emails, logging, metrics) from your core business service keeps handlers clean:

```js
import { EventEmitter } from 'node:events'

const orderBus = new EventEmitter()

// Register listeners
orderBus.once('system:ready', () => {
  console.log('Order event bus initialized')
})

orderBus.on('order:created', (order) => {
  console.log(`[EMAIL] Sending receipt for order #${order.id} ($${order.total})`)
})

orderBus.on('order:created', (order) => {
  console.log(`[AUDIT] Recorded order #${order.id} for user ${order.userId}`)
})

// Emit events
orderBus.emit('system:ready')
orderBus.emit('system:ready') // Ignored because listener used .once()
orderBus.emit('order:created', { id: 104, userId: 7, total: 49 })
```

Expected output:

```text
Order event bus initialized
[EMAIL] Sending receipt for order #104 ($49)
[AUDIT] Recorded order #104 for user 7
```

> [!NOTE]
> `emitter.emit()` runs registered listeners **synchronously** in the exact order they were attached—it does not automatically defer them to a background queue unless the listener itself performs async work.

## The Special `'error'` Event

In Node.js, the event name `'error'` has special behavior: if an `EventEmitter` emits `'error'` and **zero** `'error'` listeners are attached, Node.js throws the error as an uncaught exception and **crashes the entire process**!

```js
import { EventEmitter } from 'node:events'

const jobRunner = new EventEmitter()

// Always attach an 'error' listener on custom EventEmitters and streams
jobRunner.on('error', (err) => {
  console.error('Handled emitter error safely:', err.message)
})

jobRunner.emit('error', new Error('SMTP connection timed out'))
```

Expected output:

```text
Handled emitter error safely: SMTP connection timed out
```

> [!WARNING]
> Registering a new `.on(...)` listener inside an HTTP request handler without removing it with `.off()` leaks memory and triggers Node's `MaxListenersExceededWarning` after 11 requests! Register app-wide listeners once at startup, or clean them up when the request finishes.

## Common Mistakes

- **Omitting an `'error'` listener**: Unhandled `'error'` events on streams, servers, or custom emitters crash Node.js immediately.
- **Passing an anonymous arrow function if you plan to call `.off()`**: `emitter.off('tick', () => {})` will not remove the original listener because it is a different function reference. Store the callback in a `const` variable first.

## Summary

`EventEmitter` from `node:events` is the foundation of Node.js's event-driven architecture. Use `.on()`, `.once()`, `.emit()`, and `.off()` to decouple application events cleanly, and always attach `'error'` handlers to prevent crashes.
