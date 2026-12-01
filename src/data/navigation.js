export const MAIN_NAV_LINKS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Tutorials', to: '/tutorials' },
  { label: 'Packages', to: '/packages' },
  { label: 'Projects', to: '/projects' },
]

export const TUTORIAL_TRACKS = [
  {
    slug: 'javascript',
    title: 'JavaScript',
    to: '/tutorials/javascript',
    description:
      'Variables, control flow, modules, and asynchronous JavaScript for backend work.',
  },
  {
    slug: 'nodejs',
    title: 'Node.js',
    to: '/tutorials/nodejs',
    description:
      'The Node.js runtime, npm, built-in modules, streams, and the HTTP server.',
  },
  {
    slug: 'express',
    title: 'Express',
    to: '/tutorials/express',
    description:
      'Routing, controllers, validation, middleware, and REST APIs with Express.',
  },
  {
    slug: 'mysql',
    title: 'MySQL',
    to: '/tutorials/mysql/fundamentals',
    description:
      'SQL, schema design, joins, connection pools, and prepared statements.',
  },
]
