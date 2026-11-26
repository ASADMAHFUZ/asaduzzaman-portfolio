export const LOGGISTICK = {
  title: 'Loggistick',
  subtitle: 'NEMT & Transportation Management Platform',
  category: 'Transportation',
  type: 'ENGINEERING CASE STUDY',
  summary:
    'A TypeScript-based operations platform for non-emergency medical transportation, unifying trip scheduling, dispatch, configurable fare calculation, fleet management, real-time location sharing, payments, and multi-channel notifications.',
  outcome:
    'Unified the complete NEMT trip lifecycle in a modular, queue-backed platform designed for horizontal API and worker scaling',
  links: {
    live: {
      status: 'Not public',
      detail: 'Deployed privately for the client',
      badge: 'No public demo',
    },
    source: {
      status: 'Not public',
      detail: 'Client-owned code under NDA',
      badge: 'Private codebase',
    },
  },
  toc: [
    { id: 'overview', label: '01 Context' },
    { id: 'architecture', label: '02 Architecture' },
    { id: 'hld', label: '↳ System design', nested: true },
    { id: 'decisions', label: '03 Decisions' },
    { id: 'capabilities', label: '04 What shipped' },
  ],
  context: {
    problemTitle: 'The product problem',
    problem:
      'Medical transportation providers often coordinate recurring trips, dispatch decisions, accessibility requirements, payer rules, fleet availability, and passenger communication across disconnected tools, spreadsheets, and phone calls. The platform needed to support multiple roles and complex trip lifecycles without sacrificing traceability or response time.',
    responseTitle: 'The engineering response',
    response:
      'Built a modular monolithic backend with Node.js, Express, TypeScript, and MongoDB. Redis and BullMQ isolate recurring booking generation, notifications, exports, and automation from request handling; Socket.IO provides authorized trip-scoped location updates; and a strategy-oriented pricing engine handles service zones, mileage rules, mobility needs, copays, and funding-source charges.',
  },
  architecture: {
    title:
      'Modular Monolith with BullMQ Workers, Trip-Scoped Realtime Rooms & Strategy-Based Pricing',
    body: 'The architecture keeps booking, pricing, fleet, payments, identity, and communication within clear domain boundaries while retaining a simple deployment model. Slow or high-volume workloads run in dedicated queues, and the stateless REST layer can scale horizontally behind a load balancer.',
    points: [
      'Strategy-oriented pricing engine for flat-rate, per-mile, mileage-bracket, and initial-distance-plus-overage models',
      'Redis and BullMQ queues separating recurring trip generation, notifications, exports, and operational automation',
      'Socket.IO booking rooms with membership and trip-status verification before location relay',
      'Role authorization combined with granular dispatcher scopes and Redis-cached access checks',
      'Webhook-driven payment confirmation treated as the source of truth instead of browser redirects',
      'Container-ready API, shared Redis, MongoDB, and independently scalable worker pools',
    ],
  },
  hld: {
    title: 'High-level design',
    lead: 'Riders book non-emergency medical rides, dispatchers approve and assign drivers, and the platform prices each trip, tracks it live and collects the passenger co-pay.',
    detail:
      'A modular monolith: one Node.js/Express API with about 30 feature modules sharing one MongoDB connection, BullMQ workers on Redis for slow work, a Socket.IO gateway for live trips, and a separate React admin console.',
    layers: [
      {
        name: 'Clients',
        nodes: [
          { id: 'admin', name: 'Admin / Dispatcher Panel', kind: 'Client' },
          { id: 'apps', name: 'Rider & Driver Apps', kind: 'Client' },
        ],
      },
      {
        name: 'Edge',
        nodes: [{ id: 'nginx', name: 'Nginx', kind: 'Reverse proxy' }],
      },
      {
        name: 'Application',
        nodes: [
          { id: 'api', name: 'Core API Server', kind: 'Service' },
          { id: 'realtime', name: 'Realtime Gateway', kind: 'Service' },
        ],
      },
      {
        name: 'Async processing',
        nodes: [
          { id: 'queues', name: 'Job Queues', kind: 'Queue' },
          { id: 'workers', name: 'Background Workers', kind: 'Worker' },
        ],
      },
      {
        name: 'Data',
        nodes: [
          { id: 'mongo', name: 'Primary Database', kind: 'Database' },
          { id: 'redis', name: 'Redis', kind: 'Cache' },
          { id: 'files', name: 'File Storage', kind: 'Storage' },
        ],
      },
      {
        name: 'Third-party',
        nodes: [
          { id: 'maps', name: 'Google Maps', kind: 'Third-party' },
          { id: 'stripe', name: 'Stripe', kind: 'Third-party' },
          { id: 'fcm', name: 'Firebase (FCM)', kind: 'Third-party' },
          { id: 'email', name: 'Email (SMTP)', kind: 'Third-party' },
        ],
      },
    ],
    components: {
      api: {
        title: 'Core API Server',
        stack: 'Node.js · TypeScript · Express · Mongoose · Zod',
        description:
          'REST API for auth, booking, pricing and contract rules, dispatch, payments, chat, notifications and reporting.',
        connections: [
          { target: 'Primary Database', via: 'DB driver · sync', note: 'All reads and writes, including geofence lookups' },
          { target: 'Redis', via: 'DB driver · sync', note: 'Driver duty cache and per-driver locks' },
          { target: 'Job Queues', via: 'Queue · async', note: 'Enqueue jobs; recurring bookings and exports wait for the result' },
          { target: 'File Storage', via: 'File I/O · sync', note: 'Uploads and static file serving' },
          { target: 'Google Maps', via: 'REST · sync', note: 'Route mileage, with a timeout and fallback' },
          { target: 'Stripe', via: 'SDK · sync', note: 'Customers, off-session charges, Checkout Sessions' },
          { target: 'Nginx', via: 'HTTP · sync', note: 'Load-balanced REST traffic' },
          { target: 'Stripe', via: 'Webhook · async', note: 'Payment completed or failed events' },
        ],
      },
      admin: {
        title: 'Admin / Dispatcher Panel',
        stack: 'React · Vite',
        description: 'Operations console for approvals, dispatch, fleet, contracts, and reporting.',
        connections: [
          { target: 'Nginx', via: 'HTTPS · sync', note: 'Static assets and API proxy' },
          { target: 'Core API Server', via: 'REST · sync', note: 'Booking, dispatch, and admin workflows' },
        ],
      },
      apps: {
        title: 'Rider & Driver Apps',
        stack: 'Mobile clients',
        description: 'Passenger booking and driver duty, trip, and location flows.',
        connections: [
          { target: 'Nginx', via: 'HTTPS · sync', note: 'Authenticated REST traffic' },
          { target: 'Realtime Gateway', via: 'WebSocket · sync', note: 'Live trip location rooms' },
        ],
      },
      nginx: {
        title: 'Nginx',
        stack: 'Reverse proxy · load balancer',
        description: 'Terminates TLS and routes REST and static traffic to the API and admin console.',
        connections: [
          { target: 'Core API Server', via: 'HTTP · sync', note: 'Load-balanced REST traffic' },
          { target: 'Admin / Dispatcher Panel', via: 'Static · sync', note: 'Serves Vite build' },
        ],
      },
      realtime: {
        title: 'Realtime Gateway',
        stack: 'Socket.IO',
        description: 'Authorized booking rooms for live driver location during active trips.',
        connections: [
          { target: 'Core API Server', via: 'Internal · sync', note: 'Membership and trip-status checks' },
          { target: 'Redis', via: 'Adapter · sync', note: 'Room fan-out across instances' },
        ],
      },
      queues: {
        title: 'Job Queues',
        stack: 'BullMQ · Redis',
        description: 'Async job intake for recurring bookings, notifications, exports, and automation.',
        connections: [
          { target: 'Background Workers', via: 'Queue · async', note: 'Workers consume and process jobs' },
          { target: 'Redis', via: 'Broker · sync', note: 'Queue persistence and locks' },
        ],
      },
      workers: {
        title: 'Background Workers',
        stack: 'BullMQ workers',
        description: 'Process slow or high-volume work off the request path with retries and backoff.',
        connections: [
          { target: 'Job Queues', via: 'Queue · async', note: 'Pull jobs and report results' },
          { target: 'Primary Database', via: 'DB driver · sync', note: 'Batch inserts and report writes' },
        ],
      },
      mongo: {
        title: 'Primary Database',
        stack: 'MongoDB · Mongoose',
        description: 'System of record for bookings, users, fleet, contracts, payments, and audit logs.',
        connections: [
          { target: 'Core API Server', via: 'DB driver · sync', note: 'Primary read/write path' },
          { target: 'Background Workers', via: 'DB driver · sync', note: 'Batch writes from queues' },
        ],
      },
      redis: {
        title: 'Redis',
        stack: 'Cache · locks · queues',
        description: 'Driver duty cache, permission cache, queue broker, and concurrency locks.',
        connections: [
          { target: 'Core API Server', via: 'DB driver · sync', note: 'Duty cache and locks' },
          { target: 'Job Queues', via: 'Broker · sync', note: 'Queue backing store' },
        ],
      },
      files: {
        title: 'File Storage',
        stack: 'Local / object storage',
        description: 'Uploads and static file serving for operational documents and assets.',
        connections: [
          { target: 'Core API Server', via: 'File I/O · sync', note: 'Upload and serve files' },
        ],
      },
      maps: {
        title: 'Google Maps',
        stack: 'Directions / Distance Matrix',
        description: 'Route mileage for pricing with timeout and straight-line fallback.',
        connections: [
          { target: 'Core API Server', via: 'REST · sync', note: 'Mileage lookup during fare calculation' },
        ],
      },
      stripe: {
        title: 'Stripe',
        stack: 'Payments',
        description: 'Customers, off-session charges, Checkout Sessions, and signed webhooks.',
        connections: [
          { target: 'Core API Server', via: 'SDK · sync', note: 'Charges and checkout creation' },
          { target: 'Core API Server', via: 'Webhook · async', note: 'Payment completed or failed events' },
        ],
      },
      fcm: {
        title: 'Firebase (FCM)',
        stack: 'Push notifications',
        description: 'Push delivery for booking and operational alerts.',
        connections: [
          { target: 'Background Workers', via: 'SDK · async', note: 'Notification fan-out jobs' },
        ],
      },
      email: {
        title: 'Email (SMTP)',
        stack: 'Transactional email',
        description: 'OTP, password reset, and operational email delivery.',
        connections: [
          { target: 'Background Workers', via: 'SMTP · async', note: 'Queued email sends' },
        ],
      },
    },
    flows: [
      {
        id: 'booking',
        label: 'Booking with server-side pricing',
        steps: [
          'A rider or dispatcher submits pickup, drop-off, county, mobility needs and service date.',
          'The API strips any fare fields sent by the client and checks the pickup and appointment times.',
          'Contract rules run: active county, pickup inside its geofence, service days, seats and mileage limits. Admin overrides need a reason.',
          'The pricing engine gets route mileage from Google Maps (falling back to straight-line distance) and splits the fare into funding-source charge, co-pay and companion fee.',
          'Admin bookings are approved and can be assigned right away; rider bookings wait for approval and admins are notified live and by push.',
          'Recurring bookings run as one queued job that inserts in chunks of 100 and rolls back the whole batch on any failure.',
        ],
      },
      {
        id: 'copay',
        label: 'Trip completion & co-pay',
        steps: [
          'The trip is marked completed.',
          'If the rider has a saved card, the API charges it off-session with an idempotency key per booking.',
          'Otherwise it reuses an open Stripe Checkout Session or creates a new one and returns the link.',
          "The webhook verifies Stripe's signature, then marks the booking paid with a conditional update so repeated events have no effect.",
          "A payment record is saved and the card becomes the rider's default for future trips.",
        ],
      },
      {
        id: 'duty',
        label: 'Driver duty (write-behind)',
        steps: [
          'A driver toggles on or off duty.',
          'The API takes a per-driver Redis lock and loads the cached duty state, rebuilding it from MongoDB if needed.',
          'The new state is saved to Redis with a version bump and the driver is marked dirty.',
          'A delayed, deduplicated flush job per driver writes the changed days to MongoDB; repeated toggles push the delay back.',
          'If the state changed during the flush, the job reschedules itself instead of marking the data clean.',
        ],
      },
    ],
    security: [
      'JWT access and refresh tokens with issuer and audience checks; bcrypt passwords; email OTP and password reset',
      'Four roles (super admin, dispatcher, driver, rider) plus per-screen dispatcher permissions',
      'Zod request validation and tiered rate limits for general, auth and notification endpoints',
      'Idempotent payments: signed webhooks, per-booking idempotency keys and conditional status updates',
      'Every queue retries with exponential backoff; bad input fails fast without retrying',
      'Redis locks and version checks keep concurrent driver-duty updates consistent',
      'Helmet, CORS, central error mapping, Winston rotating logs and an audit-log collection',
      'Graceful shutdown on SIGTERM and a container health check',
    ],
    deployment: [
      'Runs on a VPS behind Nginx, used as reverse proxy and load balancer',
      'Multi-stage Docker image (Node 20 Alpine) with a health check',
      'Docker Compose runs the API alongside Redis with a persistent volume',
      'GitHub Actions deploys on every push to main: SSH, build, then a PM2 restart',
      'Admin console ships as a static Vite build',
    ],
  },
  decisions: [
    {
      constraint:
        'A trip price could depend on service coverage, mileage source, rate-card strategy, direction, mobility requirements, passenger copay, and funding responsibility.',
      decision:
        'Isolated fare calculation in a strategy-oriented engine that prices each trip leg, normalizes money and mileage, and persists the calculation context for testing and auditability.',
    },
    {
      constraint:
        'Generating large recurring schedules synchronously risked slow HTTP requests, database spikes, and partially created trip batches.',
      decision:
        'Moved schedule expansion into BullMQ workers with controlled database batches, observable results, retries, and failure handling.',
    },
    {
      constraint:
        'Live GPS updates needed to reach the correct passenger and operations users without exposing a public broadcast channel.',
      decision:
        'Required booking membership and active-trip validation before joining Socket.IO rooms, then validated coordinates before relaying updates.',
    },
    {
      constraint:
        'Dispatchers shared a role but required different operational permissions across platform capabilities.',
      decision:
        'Combined role authorization with configurable route scopes and cached frequent permission checks in Redis.',
    },
  ],
  shipped: [
    'One-way, round-trip, scheduled, and recurring transportation booking workflows',
    'Role-aware operations for passengers, drivers, dispatchers, and super administrators',
    'Configurable fare engine supporting zones, mileage strategies, mobility requirements, copays, and funding sources',
    'Fleet inventory, driver availability, vehicle assignment, and trip lifecycle management',
    'Authorized Socket.IO rooms for live driver location sharing during active trips',
    'Webhook-driven hosted passenger payment flow with idempotent state updates',
    'BullMQ workers for recurring bookings, email, push notifications, broadcasts, reports, and exports',
    'Granular dispatcher scopes, validation, rate limiting, structured logs, and audit visibility',
  ],
  stack: [
    'TypeScript',
    'Node.js',
    'Express.js',
    'MongoDB',
    'Mongoose',
    'Redis',
    'BullMQ',
    'Socket.IO',
    'Stripe',
    'Firebase',
    'Zod',
    'Docker',
  ],
};
