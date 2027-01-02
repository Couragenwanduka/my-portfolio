export const contact = {
  email: 'courageobunike@gmail.com',
  phone: '09049854437',
  github: 'https://github.com/Couragenwanduka',
  linkedin: 'https://www.linkedin.com/in/couragenduka',
  x: 'https://x.com/couragenwaigbo',
  cv: '/Courage_Nduka_CV.pdf',
}

export const proof = [
  { value: '3', unit: 'years', label: 'shipping production code, no gaps' },
  { value: '20', unit: 'devs', label: 'led on a learning platform at Genesys' },
  { value: '+40', unit: '%', label: 'user engagement on that platform' },
  { value: '3', unit: 'countries', label: 'of clients: Nigeria, Russia, India' },
  { value: '5', unit: 'platforms', label: 'built at CMS and SeamFlex, live or in staging' },
]

export type CaseFile = {
  id: string
  tag: string
  client: string
  title: string
  problem: string
  actions: string[]
  outcome: string
  stack: string[]
}

export const caseFiles: CaseFile[] = [
  {
    id: 'CF-01',
    tag: 'Four products, one team',
    client: 'Corona Management Systems',
    title: 'Four products for one company, all running at the same time.',
    problem:
      'CMS runs event ticketing, event access, public health insurance and live polling. Each one has money, personal records or a live crowd riding on it.',
    actions: [
      'ondoo: ticketing for Lagos with Paystack checkout, door check-in and host payouts, plus a full frontend redesign now in staging.',
      'CHIMIS: white-label health insurance where each programme is its own tenant, with plans, beneficiaries, coverage and provider access.',
      'Onevie: event access API with registration, Stripe and Paystack, and QR and kiosk check-in, built on Clean Architecture.',
      'ondoo Poll: live voting where phones join by code and the big screen updates in real time.',
    ],
    outcome: 'Onevie and the CHIMIS BHIS provider portal are live, ondoo Poll ran a staff awards night, ondoo’s redesign is in staging.',
    stack: ['Next.js', 'NestJS', 'Python', 'PostgreSQL', 'Redis', 'Paystack'],
  },
  {
    id: 'CF-02',
    tag: 'Production rescue',
    client: 'Punch Group · India',
    title: 'Brought in when production was slow, wrong and losing data.',
    problem:
      'A live app was loading slowly, showing incorrect data and users were reporting lost records. I had one month.',
    actions: [
      'Traced the slow loads to missing backend pagination pulling far too much data per request.',
      'Audited the codebase and found an unauthorized backdoor plus other security weaknesses.',
      'Wrote up root causes and fixes the team could act on.',
    ],
    outcome: 'Root causes found and a hidden backdoor exposed inside a one-month contract.',
    stack: ['Node.js', 'Database audit', 'Security review'],
  },
  {
    id: 'CF-03',
    tag: 'Team lead',
    client: 'Genesys',
    title: 'Led 20 developers to ship a learning management system.',
    problem:
      'An intern team of 20 needed direction, a backend that would hold up, and an AI tutor wired in.',
    actions: [
      'Designed the backend and database, and set the team up on test-driven development.',
      'Integrated an AI tutoring API into the course flow.',
      'Reviewed code and kept 20 people shipping in one direction.',
    ],
    outcome: '+40% user engagement, +35% course completion, 10% less downtime, 15% easier to maintain.',
    stack: ['Node.js', 'PostgreSQL', 'Jest', 'AI API'],
  },
  {
    id: 'CF-04',
    tag: 'Multi-tenant SaaS',
    client: 'SeamFlex',
    title: 'Real-time project management for many companies on one platform.',
    problem:
      'Each company needs its own data, its own permissions and live collaboration, on shared infrastructure.',
    actions: [
      'Built permission-aware REST APIs and workflows with NestJS.',
      'Added real-time collaboration over WebSockets.',
      'Shipped task hierarchies, sprint management and interactive Gantt charts.',
    ],
    outcome: 'Grew from frontend developer to full stack engineer on the same product.',
    stack: ['NestJS', 'React', 'WebSockets', 'RBAC', 'PostgreSQL'],
  },
  {
    id: 'CF-05',
    tag: 'Enterprise workflow',
    client: 'FIT Group of Companies',
    title: 'Paper memos replaced with routed, approved, tracked ones.',
    problem: 'Internal memos moved between departments by hand, with no record of who approved what.',
    actions: [
      'Owned the whole build, frontend and backend.',
      'Built department routing, multi-level approvals and review actions.',
      'Added status tracking so every memo has a clear trail.',
    ],
    outcome: 'One system of record for memos across departments.',
    stack: ['Next.js', 'Node.js', 'PostgreSQL'],
  },
  {
    id: 'CF-06',
    tag: 'Remote contract',
    client: 'EaseHow · Russia',
    title: 'A freelance marketplace that lives inside Telegram.',
    problem: 'Clients and freelancers already lived in Telegram. The product had to meet them there.',
    actions: [
      'Built EaseHow as a Telegram Mini App with an embedded web experience.',
      'Built the Telegram bot for matching, messaging and project tracking.',
      'Built the marketing landing page.',
    ],
    outcome: 'Delivered end to end for an overseas client, fully remote.',
    stack: ['React', 'Telegram Mini Apps', 'Bot API', 'Node.js'],
  },  {
    id: 'CF-07',
    tag: 'Own product',
    client: 'Ìlera · personal build',
    title: 'A whole hospital, from the front desk to the ambulance.',
    problem:
      'Many hospitals still run on paper cards, phone calls and the cash desk. Patients wait without knowing why, and staff write the same details again and again.',
    actions: [
      'Patient app, phone first: book a doctor, read results with the doctor’s note in plain words, pay the bill, call an ambulance.',
      'Staff app with a screen for each job: the doctor’s day and visit notes, nurse check-in and wards, emergency bays and paging, pharmacy, lab bench and admin.',
      'Ambulance control room, video visits on mediasoup, and an early-warning score (NEWS2) that prompts staff but never decides for them.',
      'Spring Boot API on PostgreSQL with Flyway migrations.',
      'Python ML service (FastAPI, scikit-learn, MLflow): a missed-visit model and a gradient-boosting model for patients getting worse, trained on a de-identified copy of the data.',
      'Both models run in shadow: logged next to the rule they could replace and checked against what really happened, never shown to staff until a person decides. Optional Whisper speech-to-text for dictated notes.',
    ],
    outcome: 'Working end to end on a demo hospital. Emergency care is never held up for payment.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'TypeScript', 'Python', 'scikit-learn', 'MLflow', 'mediasoup'],
  },
  {
    id: 'CF-08',
    tag: 'Team project, rebuilt',
    client: 'Bookworm · Learnable 2023, rebuilt solo',
    title: 'A bootcamp reading app, grown into a real reading room.',
    problem:
      'In 2023 a team of us at Learnable shipped Bookworm as an intern project in two months, with me as lead backend. It worked, but reading a book on it was hard, and most of what made it a reading app was still on the wish list.',
    actions: [
      'Rebuilt it as a monorepo: a Go API on PostgreSQL and a Next.js 16 app, each now in its own repo with CI.',
      'Imported 55 classics from Project Gutenberg with their real covers and chapters, so every book is free and legal to read.',
      'A paged reader that turns each chapter into pages, with highlights, margin notes, paper, sepia and night themes, background sounds and read-aloud.',
      'A reading companion on Claude that only knows the chapters you have read, so it never spoils what comes next, behind per-reader, per-IP and site-wide limits and a daily spend cap.',
      'Highlights and notes sync to the account, while the shelf and reading log stay on the device. Deployed for free on Vercel, Render and Neon.',
    ],
    outcome: 'Live and free to read. The 2023 version is still up next to it, so the before and after are one click apart.',
    stack: ['Go', 'PostgreSQL', 'Next.js', 'React', 'TypeScript', 'Tailwind', 'Claude API'],
  },
  {
    id: 'CF-09',
    tag: 'Personal project',
    client: 'Esusu · fintech demo',
    title: 'Ajo savings where every kobo is written in the book.',
    problem:
      'Ajo runs on trust in one organiser who holds everyone’s money, and the worst case is the organiser, or an early collector, taking the pot and vanishing. I wanted to see what it takes to run one where nobody holds the money and the numbers always add up.',
    actions: [
      'A double-entry ledger in PostgreSQL in whole kobo, append-only, with a trigger that refuses any transaction that does not balance.',
      'Paystack payments in test mode, with idempotent webhooks: a repeated event is recorded once, with tests for duplicates and payments landing at the same time.',
      'Reconciliation that compares Paystack’s charges with the book, plus live ledger checks on a read-only admin page.',
      'Turn order from a live draw anyone can check, a BVN per person, and part of each early payout held back against "collect and leave".',
      'One pnpm monorepo: an Express 5 API, Next.js 16 web, an Expo mobile app and a shared typed client, with 36 tests and CI.',
    ],
    outcome: 'Real Paystack test payments land in the book and reconcile with Paystack. Payouts and the BVN check are simulated, and the README says so.',
    stack: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Next.js', 'React Native', 'Paystack'],
  },
]

export type Role = {
  company: string
  role: string
  start: [number, number] // [year, month 1-12]
  end: [number, number] | null
  points: string[]
}

export const roles: Role[] = [
  {
    company: 'Corona Management Systems',
    role: 'Full Stack Engineer',
    start: [2026, 9],
    end: null,
    points: [
      'Shipping ondoo, Onevie, CHIMIS and ondoo Poll, from interface to API to database.',
      'Security, performance, testing and deployment for business software.',
    ],
  },
  {
    company: 'SeamFlex',
    role: 'Full Stack Software Engineer',
    start: [2026, 6],
    end: null,
    points: [
      'SeamSuite: multi-tenant project management across frontend, backend and data.',
      'Permission-aware APIs and real-time collaboration with NestJS and WebSockets.',
    ],
  },
  {
    company: 'SeamFlex',
    role: 'Frontend Developer',
    start: [2025, 6],
    end: [2026, 7],
    points: ['Reusable React interfaces wired to backend APIs.', 'Promoted into full stack work.'],
  },
  {
    company: 'Mecnix',
    role: 'Full Stack Developer',
    start: [2024, 7],
    end: [2025, 5],
    points: [
      'Built and deployed apps on Node.js, React, Next.js, PostgreSQL and MongoDB.',
      'From design handoff to production.',
    ],
  },
  {
    company: 'Genesys',
    role: 'Backend Developer',
    start: [2023, 12],
    end: [2024, 9],
    points: ['Led 20 developers on an LMS.', '+40% engagement, +35% completion.'],
  },
]

export const layers = [
  {
    name: 'Interface',
    note: 'What people touch',
    items: ['React', 'Next.js', 'React Native', 'TypeScript', 'Tailwind CSS'],
  },
  {
    name: 'API',
    note: 'Rules, auth, business logic',
    items: ['Node.js', 'NestJS', 'Express', 'Spring Boot', 'FastAPI', 'Go', 'REST', 'RBAC'],
  },
  {
    name: 'Data & realtime',
    note: 'Where truth lives',
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Prisma', 'TypeORM', 'WebSockets', 'Socket.IO'],
  },
  {
    name: 'Infrastructure',
    note: 'Keeping it up',
    items: ['Docker', 'Linux', 'Nginx', 'PM2', 'Git', 'DDD', 'Multi-tenancy'],
  },
]

export type Product = {
  title: string
  kind: 'Platform' | 'Live product' | 'Mobile' | 'Web'
  org?: 'CMS' | 'SeamFlex' // where I built it; unset = earlier and freelance work
  status?: 'Live' | 'Staging'
  blurb: string
  image: string
  fit?: 'contain' // for screenshots that are not 16:10
  video?: string // a short silent loop shown in place of the image
  demo?: string // a full walkthrough with sound, opened with a Watch button
  bg?: string
  links: { label: string; href: string }[]
}

export const products: Product[] = [
  {
    title: 'Ìlera',
    kind: 'Platform',
    blurb:
      'A hospital system for Nigeria, built end to end. A phone-first patient app for booking, results and bills, a staff app for doctors, nurses, pharmacy, lab, admin and ambulance crews, and a Python ML service whose models run in shadow next to the rules.',
    image: '/work/ilera.jpg',
    links: [{ label: 'Code', href: 'https://github.com/Couragenwanduka/ilera' }],
  },
  {
    title: 'Esusu',
    kind: 'Platform',
    blurb:
      'Ajo (rotating savings) where the organiser never holds the money. A double-entry ledger the database keeps balanced, Paystack test payments, idempotent webhooks and reconciliation against Paystack, with web, mobile and admin apps on one typed API.',
    image: '/work/esusu.jpg',
    video: '/work/esusu.mp4',
    demo: '/work/esusu-demo.mp4',
    links: [{ label: 'Code', href: 'https://github.com/Couragenwanduka/Esusu' }],
  },
  {
    title: 'Bookworm',
    kind: 'Live product',
    status: 'Live',
    blurb:
      'A cozy reading room for classic books. Built with a team at Learnable in 2023, rebuilt by me in Go and Next.js: paged reading, highlights and notes, night mode, background sounds, read-aloud and a spoiler-free reading companion on Claude.',
    image: '/work/bookworm.jpg',
    links: [
      { label: 'Live site', href: 'https://bookworm-reading-room.vercel.app' },
      { label: 'Frontend code', href: 'https://github.com/Couragenwanduka/Bookworm-Frontend' },
      { label: 'Backend code', href: 'https://github.com/Couragenwanduka/Bookworm_Backend' },
      { label: '2023 version', href: 'https://books-fe-4.vercel.app' },
    ],
  },
  {
    title: 'ondoo',
    kind: 'Platform',
    org: 'CMS',
    status: 'Staging',
    blurb:
      'Event ticketing for Lagos: discovery, Paystack checkout, door check-in, payouts, teams and live games. The redesign on staging opens on a living 3D city of events.',
    image: '/work/ondoo.jpg',
    links: [
      { label: 'Staging redesign', href: 'https://staging.useondoo.com/' },
      { label: 'Live site', href: 'https://www.useondoo.com' },
    ],
  },
  {
    title: 'Onevie',
    kind: 'Platform',
    org: 'CMS',
    status: 'Live',
    blurb:
      'Event access platform: registration, ticketing, Stripe and Paystack, QR and kiosk check-in, live dashboards. Python API on Clean Architecture with Celery and Redis.',
    image: '/work/onevie.jpg',
    links: [{ label: 'Visit', href: 'https://www.onevie.app' }],
  },
  {
    title: 'CHIMIS',
    kind: 'Platform',
    org: 'CMS',
    status: 'Live',
    blurb:
      'White-label health insurance platform for public programmes: beneficiaries, plans, coverage and provider access, one tenant per programme. This is the BHIS provider portal.',
    image: '/work/chimis.jpg',
    links: [{ label: 'Provider portal', href: 'https://bhishcp.chimis.app/login' }],
  },
  {
    title: 'ondoo Poll',
    kind: 'Live product',
    org: 'CMS',
    status: 'Live',
    blurb:
      'Live voting for events. Guests join by code or QR from their phones and the big screen shows votes landing in real time. Ran a staff and crew awards night.',
    image: '/work/poll.jpg',
    fit: 'contain',
    bg: '#ee6370',
    links: [{ label: 'Join a poll', href: 'https://ondoo-poll.vercel.app/' }],
  },
  {
    title: 'SeamSuite',
    kind: 'Platform',
    org: 'SeamFlex',
    status: 'Staging',
    blurb:
      'Enterprise workflow platform: one sign-in (SeamID) across CRM, field service, grants, time tracking and project management with sprints and Gantt charts.',
    image: '/work/seamsuite.jpg',
    links: [{ label: 'Staging', href: 'https://staging.seamsuite.com/' }],
  },
  {
    title: 'EaseHow',
    kind: 'Live product',
    blurb: 'Freelance marketplace inside Telegram: Mini App, bot and landing page.',
    image: '/shot-5-33-34.png',
    links: [
      { label: 'Bot', href: 'https://t.me/easehowbot' },
    ],
  },
  {
    title: 'Zwilt',
    kind: 'Live product',
    blurb: 'Hiring platform that helps companies run their recruiting process.',
    image: '/Screenshot 2025-01-05 at 16.49.56.png',
    links: [],
  },
  {
    title: 'Flight search',
    kind: 'Web',
    blurb: 'Search, filter and compare flights with real-time filtering. Google Flights style.',
    image: '/Screenshot 2025-01-05 at 16.25.55.png',
    links: [
      { label: 'Live', href: 'https://spotter-ten.vercel.app/' },
      { label: 'Code', href: 'https://github.com/Couragenwanduka/spotter.git' },
    ],
  },
  {
    title: 'SolraLab',
    kind: 'Web',
    blurb: 'Content site and blog built with Next.js.',
    image: '/Screenshot 2025-01-05 at 16.53.06.png',
    links: [],
  },
  {
    title: 'Uifry',
    kind: 'Web',
    blurb: 'Multi-page Next.js site with a Leaflet map for routing.',
    image: '/Screenshot 2025-01-05 at 15.57.34.png',
    links: [
      { label: 'Live', href: 'https://uifry-beta-lake.vercel.app/' },
      { label: 'Code', href: 'https://github.com/Couragenwanduka/Uifry.git' },
    ],
  },
  {
    title: 'Mecnix',
    kind: 'Web',
    blurb: 'Company landing page: services, testimonials, clear call to action.',
    image: '/Screenshot 2025-01-05 at 15.59.48.png',
    links: [{ label: 'Live', href: 'https://mecnix-alpha.vercel.app/' }],
  },
]

export const repos = [
  { name: 'datumBackend', lang: 'Node · PostgreSQL · Gemini', desc: 'Student records API with AI feedback.', href: 'https://github.com/Couragenwanduka/datumBackend' },
  { name: 'Go_api', lang: 'Go · Gorilla Mux · JWT', desc: 'Auth API: register, login, refresh tokens.', href: 'https://github.com/Couragenwanduka/Go_api' },
  { name: 'Expense-Tracker-api', lang: 'Node · MongoDB', desc: 'Expense backend with a schema normalized to 3NF.', href: 'https://github.com/Couragenwanduka/Expense-Tracker-api' },
  { name: 'Bookworm_Backend', lang: 'Go · PostgreSQL · Claude', desc: 'Reading-room API: books, sync and a rate-limited AI companion. Began as the Node API I led in 2023.', href: 'https://github.com/Couragenwanduka/Bookworm_Backend' },
]

export type LabProject = {
  name: string
  tagline: string
  status: 'Built' | 'In progress' | 'Learning'
  layers: string[] // which parts of the stack it covers
  points: string[]
  stack: string[]
  link?: { label: string; href: string }
  note?: string
}

export const labProjects: LabProject[] = [
  {
    name: 'Routly',
    tagline: 'A ride booking platform, built end to end.',
    status: 'Built',
    layers: ['Mobile', 'API', 'Data', 'Realtime', 'Admin', 'Web'],
    points: [
      'Rider and driver mobile app in React Native with Expo.',
      'Express API on Prisma and PostgreSQL, with Redis and scheduled jobs.',
      'Live ride updates pushed over Socket.IO.',
      'Admin dashboard and marketing site, with Jest tests on the backend.',
    ],
    stack: ['React Native', 'Expo', 'Express', 'Prisma', 'Redis', 'Socket.IO', 'Jest'],
    note: 'Private repos',
  },
  {
    name: 'Kora',
    tagline: 'Object storage from scratch in Go.',
    status: 'In progress',
    layers: ['API', 'Storage', 'Data'],
    points: [
      'Streams uploads to a temp file and renames atomically, so a failed upload never leaves half an object.',
      'Streams downloads; PUT, GET, DELETE and paged listing by key.',
      'JWT auth with bcrypt; object metadata in PostgreSQL; runs in Docker.',
      'Next on the roadmap: checksums, range requests, multipart uploads, versioning, replication.',
    ],
    stack: ['Go', 'net/http', 'PostgreSQL', 'JWT', 'Docker'],
    link: { label: 'GitHub', href: 'https://github.com/Couragenwanduka/kora' },
  },
  {
    name: 'Machine learning, from first principles',
    tagline: 'Writing the maths myself before reaching for a library.',
    status: 'Learning',
    layers: ['ML'],
    points: [
      'Salary prediction in naira with linear regression: the model and its cost function written by hand, gradient descent next.',
      'A spam classifier in NumPy, starting from bag-of-words features.',
      'Working through DataTalks.Club ML Zoomcamp: regression, classification, evaluation, deployment.',
    ],
    stack: ['Python', 'NumPy'],
  },
  {
    name: 'AuthBridge',
    tagline: 'Sign-in for many organisations from one service.',
    status: 'Built',
    layers: ['API', 'Security'],
    points: [
      'Organisations with plans and roles, each with its own users.',
      'JWT sessions and HMAC-signed requests.',
    ],
    stack: ['Java', 'Spring Boot', 'JWT', 'HMAC'],
    link: { label: 'GitHub', href: 'https://github.com/Couragenwanduka/AuthBridge' },
  },
]
