export const SIDEBAR_CATEGORIES = [
  {
    id: 'backend-fundamentals',
    title: 'Backend Fundamentals',
    defaultOpen: true,
    items: [
      {
        id: 'tutorials-overview',
        title: 'Overview',
        to: '/tutorials',
        end: true,
        description: 'Introduction to the BackendJS Academy curriculum.',
      },
      {
        id: 'what-is-backend',
        title: 'What Is Backend?',
        to: '/tutorials/backend-fundamentals/what-is-backend',
        description:
          'What backend development does, frontend vs backend, and security boundaries.',
        relatedTopics: [
          'backend-fundamentals/client-server',
          'backend-fundamentals/how-the-internet-works',
          'nodejs',
        ],
      },
      {
        id: 'client-server',
        title: 'Client-Server Architecture',
        to: '/tutorials/backend-fundamentals/client-server',
        description:
          'How clients and servers communicate over ports, requests, and responses.',
        relatedTopics: [
          'backend-fundamentals/how-the-internet-works',
          'backend-fundamentals/http-protocol',
          'nodejs/http-module',
        ],
      },
      {
        id: 'how-the-internet-works',
        title: 'How the Internet Works',
        to: '/tutorials/backend-fundamentals/how-the-internet-works',
        description:
          'DNS resolution, IP addresses, packets, TCP handshakes, and TLS.',
        relatedTopics: [
          'backend-fundamentals/http-protocol',
          'backend-fundamentals/client-server',
        ],
      },
      {
        id: 'http-protocol',
        title: 'HTTP & HTTPS',
        to: '/tutorials/backend-fundamentals/http-protocol',
        description:
          'How HTTP structures web traffic and how HTTPS secures it with TLS.',
        relatedTopics: [
          'backend-fundamentals/http-protocol/headers-payloads',
          'backend-fundamentals/http-protocol/methods-status',
          'backend-fundamentals/apis-and-json',
        ],
        children: [
          {
            id: 'http-headers-payloads',
            title: 'Requests, Headers & Payloads',
            to: '/tutorials/backend-fundamentals/http-protocol/headers-payloads',
            description:
              'URL anatomy, path vs query parameters, headers, and message bodies.',
            relatedTopics: [
              'backend-fundamentals/http-protocol/methods-status',
              'backend-fundamentals/apis-and-json',
              'express/middleware',
            ],
          },
          {
            id: 'http-methods-status',
            title: 'Methods & Status Codes',
            to: '/tutorials/backend-fundamentals/http-protocol/methods-status',
            description:
              'HTTP methods (GET, POST, PUT, PATCH, DELETE) and 1xx-5xx status codes.',
            relatedTopics: [
              'backend-fundamentals/rest-apis',
              'express/routing',
              'backend-fundamentals/apis-and-json',
            ],
          },
        ],
      },
      {
        id: 'apis-and-json',
        title: 'APIs & JSON',
        to: '/tutorials/backend-fundamentals/apis-and-json',
        description:
          'Web API contracts, JSON syntax rules, and JSON.parse / JSON.stringify.',
        relatedTopics: [
          'backend-fundamentals/rest-apis',
          'backend-fundamentals/http-protocol/headers-payloads',
          'express/routing',
        ],
      },
      {
        id: 'rest-apis',
        title: 'REST API Design',
        to: '/tutorials/backend-fundamentals/rest-apis',
        description:
          'REST principles, resource URLs, CRUD mappings, filtering, and pagination.',
        relatedTopics: [
          'backend-fundamentals/http-protocol/methods-status',
          'express/routing',
          'projects/notes-api',
        ],
      },
    ],
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    items: [
      {
        id: 'js-overview',
        title: 'Variables, Data Types & Operators',
        to: '/tutorials/javascript',
        description:
          'Variables (const, let), primitive/reference types, and operators.',
        relatedTopics: [
          'javascript/control-flow-functions',
          'javascript/arrays-objects-destructuring',
          'nodejs',
        ],
      },
      {
        id: 'js-control-flow',
        title: 'Conditions, Loops & Functions',
        to: '/tutorials/javascript/control-flow-functions',
        description:
          'Guard clauses, switch, for...of loops, arrow functions, and defaults.',
        relatedTopics: [
          'javascript/arrays-objects-destructuring',
          'javascript/scope-closures-errors',
          'express/routing',
        ],
      },
      {
        id: 'js-arrays-objects',
        title: 'Arrays, Objects & Destructuring',
        to: '/tutorials/javascript/arrays-objects-destructuring',
        description:
          'Spread syntax, map/filter/find/reduce, and object/array destructuring.',
        relatedTopics: [
          'javascript/scope-closures-errors',
          'backend-fundamentals/apis-and-json',
          'mysql/joins',
        ],
      },
      {
        id: 'js-scope-errors',
        title: 'Scope, Closures & Error Handling',
        to: '/tutorials/javascript/scope-closures-errors',
        description:
          'Lexical scope, closure factories, try/catch, and custom Error classes.',
        relatedTopics: [
          'javascript/es-modules',
          'express/middleware/error-handling',
          'authentication/rbac',
        ],
      },
      {
        id: 'js-modules',
        title: 'ES Modules & CommonJS',
        to: '/tutorials/javascript/es-modules',
        description:
          'Organizing backend files with import/export and require/module.exports.',
        relatedTopics: [
          'javascript/async-js',
          'nodejs/runtime',
          'npm-packages/package-management',
        ],
      },
      {
        id: 'js-async',
        title: 'Async JS & Callbacks',
        to: '/tutorials/javascript/async-js',
        description:
          'Non-blocking backend I/O, callbacks, and Node.js error-first patterns.',
        relatedTopics: [
          'javascript/async-js/promises-async-await',
          'javascript/async-js/event-loop',
          'nodejs/fs-streams',
        ],
        children: [
          {
            id: 'js-promises',
            title: 'Promises & Async/Await',
            to: '/tutorials/javascript/async-js/promises-async-await',
            description:
              'Promise states, chaining, Promise.all, async/await, and try/catch.',
            relatedTopics: [
              'javascript/async-js/event-loop',
              'mysql/connection-pool',
              'express/middleware/error-handling',
            ],
          },
          {
            id: 'js-event-loop',
            title: 'Event Loop, Call Stack & Microtasks',
            to: '/tutorials/javascript/async-js/event-loop',
            description:
              'Call stack, event loop turns, microtask vs macrotask queues.',
            relatedTopics: [
              'nodejs/runtime',
              'javascript/async-js/promises-async-await',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'nodejs',
    title: 'Node.js',
    items: [
      {
        id: 'node-overview',
        title: 'Intro & Node.js Architecture',
        to: '/tutorials/nodejs',
        description:
          'V8 engine, libuv, event-driven architecture, and non-blocking I/O.',
        relatedTopics: [
          'nodejs/installation',
          'nodejs/runtime',
          'javascript/async-js/event-loop',
        ],
      },
      {
        id: 'node-installation',
        title: 'Installation (Windows & Linux)',
        to: '/tutorials/nodejs/installation',
        description:
          'Installing Node.js LTS with winget, nvm-windows, nvm, and NodeSource.',
        relatedTopics: [
          'nodejs/npm-and-package-json',
          'nodejs/runtime',
        ],
      },
      {
        id: 'node-npm-pkg',
        title: 'npm, npx & package.json',
        to: '/tutorials/nodejs/npm-and-package-json',
        description:
          'Managing dependencies, running scripts, npx tools, and semantic versioning.',
        relatedTopics: [
          'npm-packages/package-management',
          'javascript/es-modules',
          'nodejs/built-in-modules-path',
        ],
      },
      {
        id: 'node-builtins-path',
        title: 'Built-in Modules & Path',
        to: '/tutorials/nodejs/built-in-modules-path',
        description:
          'Using the node: standard library and building cross-platform paths.',
        relatedTopics: [
          'nodejs/fs-streams',
          'nodejs/events',
          'nodejs/http-module',
        ],
      },
      {
        id: 'node-fs-streams',
        title: 'File System, Buffers & Streams',
        to: '/tutorials/nodejs/fs-streams',
        description:
          'Async file operations with fs/promises, binary Buffers, and Streams.',
        relatedTopics: [
          'nodejs/events',
          'nodejs/http-module',
          'javascript/async-js/promises-async-await',
        ],
      },
      {
        id: 'node-events',
        title: 'Events & EventEmitter',
        to: '/tutorials/nodejs/events',
        description:
          'Event-driven communication with EventEmitter and safe error handling.',
        relatedTopics: [
          'nodejs/http-module',
          'nodejs',
          'nodejs/runtime',
        ],
      },
      {
        id: 'node-http',
        title: 'Built-in HTTP Module',
        to: '/tutorials/nodejs/http-module',
        description:
          'Creating HTTP servers, parsing URLs, and reading JSON bodies with node:http.',
        relatedTopics: [
          'express',
          'nodejs/runtime',
          'backend-fundamentals/http-protocol',
        ],
      },
      {
        id: 'node-runtime',
        title: 'Process & Environment Variables',
        to: '/tutorials/nodejs/runtime',
        description:
          'The process global, CLI args, .env config, and graceful shutdown.',
        relatedTopics: [
          'npm-packages/dotenv',
          'nodejs',
          'express',
        ],
      },
    ],
  },
  {
    id: 'npm-packages',
    title: 'npm Packages',
    items: [
      {
        id: 'npm-basics',
        title: 'Package Management',
        to: '/tutorials/npm-packages/package-management',
        description: 'Placeholder topic for package.json, semver, and lockfiles.',
      },
      {
        id: 'npm-express',
        title: 'express',
        to: '/tutorials/npm-packages/express',
        description: 'Minimalist web framework for routing, middleware, and REST APIs in Node.js.',
      },
      {
        id: 'npm-nodemon',
        title: 'nodemon',
        to: '/tutorials/npm-packages/nodemon',
        description: 'Development utility that watches for file changes and automatically restarts the server.',
      },
      {
        id: 'npm-dotenv',
        title: 'dotenv',
        to: '/tutorials/npm-packages/dotenv',
        description: 'Loads environment variables from a .env file into process.env.',
      },
      {
        id: 'npm-mysql2',
        title: 'mysql2',
        to: '/tutorials/npm-packages/mysql2',
        description: 'Fast MySQL client for Node.js with Promise support and prepared statements.',
      },
      {
        id: 'npm-bcrypt',
        title: 'bcrypt',
        to: '/tutorials/npm-packages/bcrypt',
        description: 'Adaptive password hashing library for safely storing user credentials.',
      },
      {
        id: 'npm-jsonwebtoken',
        title: 'jsonwebtoken',
        to: '/tutorials/npm-packages/jsonwebtoken',
        description: 'Sign and verify JSON Web Tokens (JWT) for stateless API authentication.',
      },
      {
        id: 'npm-cors',
        title: 'cors',
        to: '/tutorials/npm-packages/cors',
        description: 'Express middleware for configuring Cross-Origin Resource Sharing headers.',
      },
      {
        id: 'npm-helmet',
        title: 'helmet',
        to: '/tutorials/npm-packages/helmet',
        description: 'Sets defensive HTTP security headers in Express applications.',
      },
      {
        id: 'npm-morgan',
        title: 'morgan',
        to: '/tutorials/npm-packages/morgan',
        description: 'HTTP request logger middleware for Express.',
      },
      {
        id: 'npm-multer',
        title: 'multer',
        to: '/tutorials/npm-packages/multer',
        description: 'Middleware for handling multipart/form-data, primarily for uploading files.',
      },
      {
        id: 'npm-express-validator',
        title: 'express-validator',
        to: '/tutorials/npm-packages/express-validator',
        description: 'Powerful set of validators and sanitization for Express request data.',
      },
      {
        id: 'npm-cookie-parser',
        title: 'cookie-parser',
        to: '/tutorials/npm-packages/cookie-parser',
        description: 'Parses the Cookie header and populates req.cookies and req.signedCookies.',
      },
    ],
  },
  {
    id: 'express',
    title: 'Express.js',
    items: [
      {
        id: 'express-overview',
        title: 'Express.js Overview',
        to: '/tutorials/express',
        description: 'Placeholder page for the Express.js tutorial track.',
      },
      {
        id: 'express-installation',
        title: 'Installation',
        to: '/tutorials/express/installation',
        description: 'How to add Express to a Node.js project and run your first server.',
      },
      {
        id: 'express-creating-server',
        title: 'Creating a Server',
        to: '/tutorials/express/creating-server',
        description: 'Setting up an Express app, listening on a port, and basic request handling.',
      },
      {
        id: 'express-http-methods',
        title: 'HTTP Methods',
        to: '/tutorials/express/http-methods',
        description: 'Using GET, POST, PUT, PATCH, DELETE and understanding status codes.',
      },
      {
        id: 'express-routing',
        title: 'Routing & Controllers',
        to: '/tutorials/express/routing',
        description: 'Placeholder topic for route parameters, routers, and handlers.',
        relatedTopics: [
          'backend-fundamentals/rest-apis',
          'express/middleware',
        ],
      },
      {
        id: 'express-route-parameters',
        title: 'Route Parameters',
        to: '/tutorials/express/route-parameters',
        description: 'Extracting dynamic values from URLs using `:param` syntax.',
      },
      {
        id: 'express-query-parameters',
        title: 'Query Parameters',
        to: '/tutorials/express/query-parameters',
        description: 'Accessing search‑string parameters via `req.query`.',
      },
      {
        id: 'express-request-response',
        title: 'Request & Response Objects',
        to: '/tutorials/express/request-response',
        description: 'Exploring `req` (method, headers, body, params) and `res` (status, json, send).',
      },
      {
        id: 'express-router',
        title: 'Express Router',
        to: '/tutorials/express/router',
        description: 'Modularizing routes with `express.Router()` and organizing code.',
      },
      {
        id: 'express-controllers',
        title: 'Controllers',
        to: '/tutorials/express/controllers',
        description: 'Separating business logic from routes using controller functions.',
      },
      {
        id: 'express-rest-api',
        title: 'REST API Development',
        to: '/tutorials/express/rest-api',
        description: 'Building CRUD APIs following REST conventions, resource naming, and HTTP methods.',
      },
      {
        id: 'express-validation',
        title: 'Validation',
        to: '/tutorials/express/validation',
        description: 'Using express‑validator (or similar) to sanitize and validate incoming payloads.',
      },
      {
        id: 'express-middleware',
        title: 'Middleware Pipeline',
        to: '/tutorials/express/middleware',
        description: 'Placeholder topic for request/response middleware chains.',
        children: [
          {
            id: 'express-custom-middleware',
            title: 'Custom Middleware',
            to: '/tutorials/express/middleware/custom',
            description: 'Placeholder topic for logging and request validation middleware.',
          },
          {
            id: 'express-error-handling',
            title: 'Error Handling',
            to: '/tutorials/express/middleware/error-handling',
            description: 'Placeholder topic for centralized Express error middleware.',
          },
        ],
      },
      {
        id: 'express-centralized-error-handling',
        title: 'Centralized Error Handling',
        to: '/tutorials/express/centralized-error-handling',
        description: 'Global error‑handling middleware pattern to catch and format errors consistently.',
      },
    ],
  },
  {
    id: 'mysql',
    title: 'MySQL',
    items: [
      {
        id: 'mysql-fundamentals',
        title: 'SQL Fundamentals',
        to: '/tutorials/mysql/fundamentals',
        description: 'Basic SQL concepts: SELECT, INSERT, UPDATE, DELETE.',
      },
      {
        id: 'mysql-databases',
        title: 'Databases',
        to: '/tutorials/mysql/databases',
        description: 'Creating and managing databases.',
      },
      {
        id: 'mysql-tables',
        title: 'Tables',
        to: '/tutorials/mysql/tables',
        description: 'Creating tables with columns and constraints.',
      },
      {
        id: 'mysql-keys',
        title: 'Keys & Constraints',
        to: '/tutorials/mysql/keys',
        description: 'Primary keys, foreign keys, unique, check, default.',
      },
      {
        id: 'mysql-joins',
        title: 'Joins',
        to: '/tutorials/mysql/joins',
        description: 'INNER JOIN, LEFT JOIN, RIGHT JOIN, CROSS JOIN.',
        relatedTopics: [
          'mysql/keys',
          'mysql/relationships',
          'javascript/arrays-objects-destructuring',
        ],
      },
      {
        id: 'mysql-indexes',
        title: 'Indexes',
        to: '/tutorials/mysql/indexes',
        description: 'Creating indexes, BTREE vs HASH, performance.',
      },
      {
        id: 'mysql-relationships',
        title: 'Relationships',
        to: '/tutorials/mysql/relationships',
        description: 'One-to-many, many-to-many, one-to-one with foreign keys.',
      },
      {
        id: 'mysql-connection-pool',
        title: 'Connection Pools',
        to: '/tutorials/mysql/connection-pool',
        description: 'Using mysql2 createPool, acquiring and releasing connections.',
        relatedTopics: [
          'mysql/prepared-statements',
          'javascript/async-js/promises-async-await',
          'nodejs/runtime',
        ],
      },
      {
        id: 'mysql-prepared-statements',
        title: 'Prepared Statements',
        to: '/tutorials/mysql/prepared-statements',
        description: 'Parameterized queries to prevent SQL injection.',
      },
      {
        id: 'mysql-sql-injection',
        title: 'SQL Injection Prevention',
        to: '/tutorials/mysql/sql-injection',
        description: 'Best practices and pitfalls to avoid injection.',
      },
    ],
  },
  {
    id: 'authentication',
    title: 'Authentication',
    items: [
      {
        id: 'auth-password-hashing',
        title: 'Password Hashing',
        to: '/tutorials/authentication/password-hashing',
        description: 'Securely hash passwords before storing.',
      },
      {
        id: 'auth-bcrypt',
        title: 'Bcrypt',
        to: '/tutorials/authentication/bcrypt',
        description: 'Details of the bcrypt algorithm and work factor.',
      },
      {
        id: 'auth-sessions',
        title: 'Sessions & Cookies',
        to: '/tutorials/authentication/sessions',
        description: 'Stateful session storage with express-session and Redis.',
      },
      {
        id: 'auth-jwt',
        title: 'JWT & Access Tokens',
        to: '/tutorials/authentication/jwt',
        description: 'Signing, verification, access vs refresh tokens.',
        relatedTopics: [
          'authentication/sessions',
          'authentication/refresh-tokens',
          'authentication/rbac',
          'projects/auth-service',
        ],
      },
      {
        id: 'auth-refresh-tokens',
        title: 'Refresh Tokens',
        to: '/tutorials/authentication/refresh-tokens',
        description: 'Long-lived token rotation and secure storage.',
      },
      {
        id: 'auth-protected-routes',
        title: 'Protected Routes',
        to: '/tutorials/authentication/protected-routes',
        description: 'JWT middleware and role-based checks.',
      },
      {
        id: 'auth-rbac',
        title: 'Role-Based Access Control',
        to: '/tutorials/authentication/rbac',
        description: 'Implementing roles, permissions, and authorization middleware.',
      },
    ],
  },
  {
    id: 'advanced-backend',
    title: 'Advanced Backend',
    items: [
      {
        id: 'adv-caching',
        title: 'Caching Strategies',
        to: '/tutorials/advanced-backend/caching',
        description: 'Placeholder topic for in-memory and HTTP caching patterns.',
      },
      {
        id: 'adv-security',
        title: 'Rate Limiting & Security',
        to: '/tutorials/advanced-backend/security',
        description: 'Placeholder topic for CORS, headers, and abuse prevention.',
      },
      {
        id: 'adv-logging',
        title: 'Structured Logging',
        to: '/tutorials/advanced-backend/logging',
        description: 'Placeholder topic for request tracing and production logs.',
      },
      {
        id: 'adv-testing',
        title: 'API Testing',
        to: '/tutorials/advanced-backend/testing',
        description: 'Placeholder topic for unit and integration testing endpoints.',
      },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    items: [
      {
        id: 'proj-basic-http',
        title: 'Basic Node.js HTTP Server',
        to: '/tutorials/projects/basic-node-http-server',
        description: 'Build a basic HTTP server using only Node.js core modules.',
      },
      {
        id: 'proj-crud-rest',
        title: 'CRUD REST API',
        to: '/tutorials/projects/crud-rest-api',
        description: 'Build a CRUD REST API with Express and in-memory storage.',
      },
      {
        id: 'proj-student-api',
        title: 'Student Management API',
        to: '/tutorials/projects/student-management-api',
        description: 'A REST API for managing students with MySQL persistence.',
      },
      {
        id: 'proj-auth-api',
        title: 'Authentication API',
        to: '/tutorials/projects/authentication-api',
        description: 'A JWT-based authentication API with registration, login, and protected routes.',
      },
      {
        id: 'proj-blog-api',
        title: 'Blog API',
        to: '/tutorials/projects/blog-api',
        description: 'A blog backend with posts, comments, and user authentication.',
      },
      {
        id: 'proj-ecommerce-api',
        title: 'E-Commerce Backend API',
        to: '/tutorials/projects/ecommerce-backend-api',
        description: 'A capstone e-commerce backend with products, cart, orders, and roles.',
      },
    ],
  },
]
