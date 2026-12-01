export const CATEGORY_META = {
  'backend-fundamentals': {
    summary:
      'Backend vs frontend, internet & HTTP/HTTPS, APIs, JSON, and REST design.',
    entryTo: '/tutorials/backend-fundamentals/what-is-backend',
  },
  javascript: {
    summary: 'Asynchronous patterns, promises, event loop, and ES modules.',
    entryTo: '/tutorials/javascript',
  },
  nodejs: {
    summary: 'V8 runtime, file system, streams, and the built-in HTTP server.',
    entryTo: '/tutorials/nodejs',
  },
  'npm-packages': {
    summary: 'Dependency management, environment variables, and validation.',
    entryTo: '/tutorials/npm-packages/package-management',
  },
  express: {
    summary: 'Routing, controllers, middleware chains, and error handling.',
    entryTo: '/tutorials/express',
  },
  mysql: {
    summary: 'Relational schemas, joins, and pooled queries from Node.js.',
    entryTo: '/tutorials/mysql/fundamentals',
  },
  authentication: {
    summary: 'Password hashing, sessions, JWTs, and role-based access control.',
    entryTo: '/tutorials/authentication/password-hashing',
  },
  'advanced-backend': {
    summary: 'Caching, rate limiting, structured logging, and API testing.',
    entryTo: '/tutorials/advanced-backend/caching',
  },
  projects: {
    summary: 'End-to-end backend services combining Express, MySQL, and auth.',
    entryTo: '/tutorials/projects/notes-api',
  },
}

export const LEARNING_MODULES = [
  {
    step: '01',
    title: 'Foundations & Async JS',
    description:
      'Understand how browsers, servers, and HTTP interact, then master promises, async/await, and the event loop.',
    to: '/tutorials/backend-fundamentals/what-is-backend',
    tracks: ['Backend Fundamentals', 'JavaScript'],
  },
  {
    step: '02',
    title: 'Node.js & Express APIs',
    description:
      'Work with the Node.js runtime, manage npm dependencies, and structure REST APIs with Express middleware.',
    to: '/tutorials/nodejs',
    tracks: ['Node.js', 'npm Packages', 'Express.js'],
  },
  {
    step: '03',
    title: 'Databases & Authentication',
    description:
      'Design normalized MySQL schemas, execute parameterized queries, and secure endpoints with hashing and JWTs.',
    to: '/tutorials/mysql/fundamentals',
    tracks: ['MySQL', 'Authentication'],
  },
  {
    step: '04',
    title: 'Production & Projects',
    description:
      'Apply caching, rate limiting, logging, and automated testing across complete backend applications.',
    to: '/tutorials/projects/notes-api',
    tracks: ['Advanced Backend', 'Projects'],
  },
]

export const POPULAR_TOPICS = [
  {
    title: 'HTTP Methods & Status Codes',
    category: 'Backend Fundamentals',
    to: '/tutorials/backend-fundamentals/http-protocol/methods-status',
  },
  {
    title: 'Promises & Async/Await',
    category: 'JavaScript',
    to: '/tutorials/javascript/async-js/promises-async-await',
  },
  {
    title: 'Middleware Pipeline',
    category: 'Express.js',
    to: '/tutorials/express/middleware',
  },
  {
    title: 'Joins',
    category: 'MySQL',
    to: '/tutorials/mysql/joins',
  },
  {
    title: 'JWT Authentication',
    category: 'Authentication',
    to: '/tutorials/authentication/jwt',
  },
  {
    title: 'Connection Pools',
    category: 'MySQL',
    to: '/tutorials/mysql/connection-pool',
  },
]

export const RECENT_TUTORIALS = [
  {
    title: 'Error Handling in Express',
    category: 'Express.js',
    tag: 'Updated',
    to: '/tutorials/express/middleware/error-handling',
  },
  {
    title: 'The Event Loop',
    category: 'JavaScript',
    tag: 'New',
    to: '/tutorials/javascript/async-js/event-loop',
  },
  {
    title: 'Role-Based Access',
    category: 'Authentication',
    tag: 'New',
    to: '/tutorials/authentication/rbac',
  },
  {
    title: 'Rate Limiting & Security',
    category: 'Advanced Backend',
    tag: 'New',
    to: '/tutorials/advanced-backend/security',
  },
]

export const GETTING_STARTED_STEPS = [
  {
    step: '1',
    title: 'Learn how the web communicates',
    description:
      'Start with backend roles, client-server architecture, and HTTP/HTTPS.',
    linkLabel: 'What Is Backend?',
    to: '/tutorials/backend-fundamentals/what-is-backend',
  },
  {
    step: '2',
    title: 'Write server-side JavaScript',
    description:
      'Explore asynchronous execution, Node.js core modules, and npm packages.',
    linkLabel: 'Node.js Overview',
    to: '/tutorials/nodejs',
  },
  {
    step: '3',
    title: 'Build your first API',
    description:
      'Combine Express routing, MySQL persistence, and authentication in a guided project.',
    linkLabel: 'RESTful Notes API',
    to: '/tutorials/projects/notes-api',
  },
]
