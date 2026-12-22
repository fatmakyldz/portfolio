// Single source of truth for the site AND the Fatma AI knowledge base.
// Only verified facts belong here. Every claim was checked against the
// project repositories, their docs or Fatma's own statements.

export const site = {
  name: "Fatma Karakuş",
  title: "Software Engineer",
  email: "karakusfatmaa9@gmail.com",
  github: "https://github.com/fatmakyldz",
  linkedin: "https://www.linkedin.com/in/fatmakyildiz/",
  location: "Istanbul, Türkiye",
  relocation: "Open to relocating to the United States",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fatma-karakus.vercel.app",
  description:
    "Fatma Karakuş is a software engineer in Istanbul building C#/.NET desktop software, backend services and distributed deep learning systems. Open to U.S. relocation.",
  intro:
    "I build desktop software and backend services in C# and .NET, and I work on distributed deep learning with PyTorch. Most of my work comes down to how data moves reliably between systems: between devices and desktop tools, between tenants in one database, and between GPUs during training.",
  targetRoles: [
    "Software Engineer",
    "Backend Engineer",
    "Full-Stack Engineer",
    "Applied AI Engineer",
    "Distributed Systems Engineer",
  ],
};

export type Role = { title: string; period: string; note?: string };

export const experience = {
  company: "CTech Bilişim Teknolojileri",
  place: "Istanbul, Türkiye",
  context: "Defense technology company",
  roles: [
    { title: "Software Engineer", period: "July 2026 – Present", note: "Full-time" },
    { title: "Candidate Engineer, Application Software Department", period: "October 2025 – June 2026", note: "Part-time" },
    { title: "Software Engineering Intern", period: "June – August 2025", note: "Real-time data and audio recording, a microservice backend, and secure messaging in distributed systems: file transfer, MD5 data integrity, inter-service messaging and performance work" },
  ] as Role[],
  highlights: [
    "Develop Windows desktop applications in C# on .NET 6 with WinForms and DevExpress, used to configure, monitor and exchange data with embedded hardware.",
    "Implement local persistence with Entity Framework Core and SQLite, including schema design and data access layers.",
    "Build message-based communication between desktop tools and devices using ZeroMQ, with Protocol Buffers as the interface contract.",
    "Write interface documentation that explains message definitions and data flows to customer engineering teams.",
    "Work with embedded Linux devices for configuration and integration testing.",
  ],
  confidentiality:
    "Product names, source code, customers and program details at CTech are confidential and are not described here.",
};

export const earlierExperience: { company: string; title: string; period: string; place: string; detail: string }[] = [
  {
    company: "Cyber Gear",
    title: "AI & Data Science Intern",
    period: "January – March 2025",
    place: "Dubai-based agency · remote",
    detail: "Remote internship (mid-January to mid-March 2025) confirmed by an experience certificate from the company: wrote articles and reports on AI topics, prepared AI course material and researched thought-leadership reports, and contributed content research, testing and UX analysis for an AI-powered video generation platform.",
  },
  {
    company: "Yıldız Birlik",
    title: "Web Developer Intern",
    period: "June – August 2024",
    place: "Bursa · on-site",
    detail: "Designed and built the company's corporate website from scratch with HTML, CSS, JavaScript and PHP: a responsive site with production line, references and contact pages.",
  },
];

export const education = {
  degree: "B.Sc. Software Engineering",
  school: "Bahçeşehir University",
  place: "Istanbul",
  year: "2026",
  detail: "Graduation project: Computing on Distributed GPUs.",
};

export type Shot = { src: string; alt: string; w: number; h: number };
export type Section = { heading: string; body: string[] };

export type Project = {
  slug: string;
  name: string;
  kicker: string;
  summary: string;
  status: string;
  stack: string[];
  problem: string;
  contribution: string;
  architecture: string[];
  outcome: string[];
  diagram?: { rows: { label: string; detail: string; key?: boolean }[][]; arrows: string[] };
  shots?: Shot[];
  shotCaption?: string;
  links?: { label: string; href: string }[];
  privacy?: string;
};

export const projects: Project[] = [
  {
    slug: "santera",
    name: "Şantera",
    kicker: "Multi-tenant SaaS",
    summary:
      "Fleet and trip management for excavation companies: a .NET 8 API with per-tenant data isolation, React panels and an offline-capable Flutter driver app.",
    status: "Running on a staging server ahead of a first customer pilot",
    stack: ["C# / .NET 8", "ASP.NET Core", "EF Core", "PostgreSQL", "Redis", "SignalR", "Hangfire", "React + TypeScript", "Flutter", "Docker", "GitHub Actions"],
    problem:
      "Excavation and hauling companies run much of their day on paper waybills and phone calls. Dispatchers need one record of every truck trip, fuel fill and repair, and drivers in the field need to log trips quickly, sometimes without signal. Several companies share the same platform, so one company must never see another's data.",
    contribution:
      "Product owner and engineer across the whole system: domain model, API, web panels, mobile app, deployment and the staged go-live plan.",
    architecture: [
      "Layered ASP.NET Core 8 API split into Domain, Application and Infrastructure projects, on PostgreSQL through Entity Framework Core.",
      "Tenant isolation is enforced with EF Core global query filters on every tenant-owned entity (vehicles, drivers, trips, materials, fuel and maintenance records), so a query cannot return another company's rows by accident.",
      "JWT authentication with role-based authorization (company admin, operator, driver, system admin) and API rate limiting.",
      "Hangfire runs background jobs such as reminder e-mails; SignalR pushes live notifications to the web panel.",
      "Each trip produces a PDF waybill with a QR code that opens a public verification page; a narrow receipt format targets 58 and 80 mm thermal printers.",
      "The Flutter driver app keeps an offline trip queue and replays it with client-generated IDs, so a retried request cannot create a duplicate trip. Photos have their own retry state.",
      "Error tracking is configured without personal data: plates, driver names and photos are not sent.",
    ],
    outcome: [
      "Runs on a staging VPS ahead of a first pilot with an excavation company.",
      "CI on GitHub Actions gates every merge with integration tests for endpoint authorization, tenant onboarding, rate limiting, upload validation and receipt verification.",
    ],
    diagram: {
      rows: [
        [
          { label: "Web panel", detail: "React · dispatchers" },
          { label: "System admin", detail: "React · tenants, billing" },
          { label: "Mobile", detail: "Flutter · offline queue" },
        ],
        [{ label: "ASP.NET Core 8 API", detail: "Controllers → services → infrastructure", key: true }],
        [
          { label: "PostgreSQL", detail: "Isolated per tenant" },
          { label: "Hangfire", detail: "Jobs, e-mail" },
          { label: "SignalR", detail: "Live notifications" },
        ],
      ],
      arrows: ["HTTPS · JWT · rate limited", "EF Core · tenant query filters"],
    },
    privacy: "Private repository. Screenshots are withheld until the pilot company approves them.",
  },
  {
    slug: "smartwardrobe-ai",
    name: "SmartWardrobe AI",
    kicker: "Applied AI · iOS, Android, web",
    summary:
      "An outfit assistant that only suggests clothes you already own. Vision-LLM tagging, Claude-first model routing with server-side validation, and one Expo app for three platforms.",
    status: "Version 1.0 feature complete; web build deployed, store release in preparation",
    stack: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "Postgres (Neon)", "Claude API", "Groq", "Expo / React Native", "TypeScript", "Cloudflare R2"],
    problem:
      "Generic outfit apps recommend things to buy. Useful suggestions have to come from the user's real wardrobe, without hours of manual tagging, and the model must never invent an item that does not exist.",
    contribution:
      "Rebuilt an earlier Streamlit and TensorFlow prototype as a product: backend, AI pipeline, mobile and web app, data migrations and release process.",
    architecture: [
      "FastAPI backend with SQLAlchemy 2 and Alembic migrations, running on Postgres; CI runs the test suite on SQLite and Postgres and checks that migrations match the models.",
      "A photo upload is stripped of EXIF data, converted to WebP and tagged by a vision model (category, colour, pattern, warmth, season); the user confirms the tags.",
      "Tagging, intent parsing and outfit generation go through a routing layer: Anthropic Claude models are primary and Groq-hosted models are the fallback.",
      "The model may reference only the user's own item IDs. Every structured answer is validated server-side (vocabulary, IDs, ownership), and the model never writes to the database.",
      "Weather comes from Open-Meteo. Argon2id password hashing, JWT sessions, per-plan daily AI budgets and account deletion.",
      "One Expo (React Native) codebase ships to iOS, Android and web, in English and Turkish.",
    ],
    outcome: [
      "Version 1.0 features are complete, with a backend test suite running in CI.",
      "The web build is deployed; the iOS and Android store release is being prepared after a closed beta.",
    ],
    shots: [
      { src: "/img/sw-01-today.webp", alt: "Today screen with an outfit built from the user's own clothes and a short reason", w: 480, h: 1040 },
      { src: "/img/sw-02-wardrobe.webp", alt: "Wardrobe grid of AI-tagged clothing items with category filters", w: 480, h: 1040 },
      { src: "/img/sw-03-request.webp", alt: "Request screen with Istanbul weather, occasion chips and a free-text note", w: 480, h: 1040 },
      { src: "/img/sw-05-analysis.webp", alt: "What's missing screen suggesting which pieces would unlock more outfits", w: 480, h: 1040 },
    ],
    shotCaption: "App Store screenshots from the iOS build.",
    links: [{ label: "Web app", href: "https://wardrobe.fomertech.com" }],
    privacy: "Private repository; described without source code.",
  },
  {
    slug: "ortakdepo",
    name: "OrtakDepo",
    kicker: "Full-stack web · small business finance",
    summary:
      "A shared ledger for a two-partner business: receipts, recurring payments, partner balances and accountant exports, with money stored as integers, never floats.",
    status: "Deployed on Render; installs on phones as a home-screen web app",
    stack: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Jinja2", "pytest", "Docker", "Caddy"],
    problem:
      "Two partners paying for fuel, wages and leasing out of their own pockets lost track of who owed whom, and month-end reports for the accountant were assembled by hand.",
    contribution:
      "Defined the requirements with the partners and built the application, data model, reports and deployment setup.",
    architecture: [
      "A single FastAPI process with server-rendered Jinja2 templates, SQLAlchemy and SQLite, so it runs on one small machine with one data folder.",
      "Money is stored as integer minor units (kuruş), never floating point. A strict parser accepts Turkish and phone-keyboard formats and rejects ambiguous amounts instead of guessing.",
      "Recurring instalments such as leasing open automatically each month; a scheduler inside the process sends due-date reminder e-mails. An instalment can be set in euros, and its lira equivalent uses the Central Bank of Türkiye's daily rate.",
      "Partner balance shows who paid what and who owes whom; monthly profit and loss, category breakdowns and a 12-month trend.",
      "Exports to PDF and multi-sheet Excel for the accountant. Packaged with Docker and Caddy, with Render and Fly.io configurations.",
    ],
    outcome: [
      "Covers daily entry, partner balance, monthly profit and loss and accountant exports.",
      "pytest coverage of money parsing, balances, exchange rates, recurring payments and the main app flows.",
      "Deployed on Render and installed on a phone's home screen as a web app.",
    ],
    shots: [
      { src: "/img/od-today.webp", alt: "Today screen with add expense and add income buttons, the day's receipt and the monthly income, expense and net totals", w: 384, h: 780 },
      { src: "/img/od-fixed.webp", alt: "Fixed payments screen with a form for a monthly instalment, its currency and the next payment date", w: 384, h: 780 },
      { src: "/img/od-partners.webp", alt: "Partner balance screen showing what each partner paid and received and that the account is settled", w: 384, h: 780 },
      { src: "/img/od-report.webp", alt: "Monthly report with profit and loss, expense breakdown and a 12-month trend", w: 384, h: 780 },
    ],
    shotCaption: "Screens from the deployed app (Turkish interface, empty month). Partner names are blurred.",
    diagram: {
      rows: [
        [{ label: "Phone browser", detail: "Entry form, receipt photo" }],
        [{ label: "FastAPI · one process", detail: "Strict parser → integer kuruş", key: true }],
        [
          { label: "SQLite + receipts", detail: "Single data folder" },
          { label: "Scheduler", detail: "Due-date e-mails" },
          { label: "Reports", detail: "P&L, PDF, Excel" },
        ],
      ],
      arrows: ["Server-rendered pages", "SQLAlchemy"],
    },
    privacy: "Private repository for a private business; described without source code or financial data.",
  },
  {
    slug: "stack-and-sell",
    name: "Stack & Sell",
    kicker: "3D game · web and mobile",
    summary:
      "A Three.js resource-gathering and trading game built once for YouTube Playables, iOS and Android, with a bot that plays the whole game to tune its pacing.",
    status: "Playable in the browser; iOS and Android releases in preparation",
    stack: ["JavaScript", "Three.js", "Vite", "Capacitor", "YouTube Playables SDK", "Python (test bot)"],
    problem:
      "Ship one codebase to YouTube Playables, iOS and Android while keeping the economy balanced across the first world's roughly 40-minute progression and passing each platform's technical requirements.",
    contribution: "Designed the game and its economy, built it in Three.js, and prepared the store and Playables packages.",
    architecture: [
      "Vite-built Three.js game; every low-poly model is generated in code, so the build carries no heavy asset pipeline.",
      "A platform layer wraps the YouTube Playables SDK (lifecycle signals, cloud save, pause, audio, language).",
      "A separate Playables build mode strips local storage, tab APIs and debug objects from the package.",
      "Capacitor wraps the same build for iOS and Android. Balance numbers live in one configuration module.",
    ],
    outcome: [
      "Ten worlds plus a procedurally generated Endless Road; the first world has nine stages.",
      "An automated bot plays the full game from start to finish and reports per-stage timings used to tune pacing; smoke tests run against a mock Playables SDK.",
    ],
    shots: [
      { src: "/img/ss-yigin.webp", alt: "Player carrying a tall stack of logs past market stalls", w: 480, h: 853 },
      { src: "/img/ss-pazar.webp", alt: "Market with cashiers, customers and stalls for wood, meat and fish", w: 480, h: 853 },
      { src: "/img/ss-kale.webp", alt: "Fortress gate in a snowy forest with hired workers", w: 480, h: 853 },
      { src: "/img/ss-liman.webp", alt: "Harbor level with fishers and a new stall to unlock", w: 480, h: 853 },
    ],
    shotCaption: "Gameplay captures used for the store listing.",
    links: [{ label: "Play in the browser", href: "/play/stack-and-sell/index.html" }],
    privacy: "Private repository; described without source code. The browser build is the web version of the game.",
  },
  {
    slug: "digtopia",
    name: "Digtopia",
    kicker: "Simulation · in development",
    summary:
      "An excavation simulator for iPhone and iPad with an engine-independent C# core that conserves every cubic metre of soil, backed by 300+ unit tests.",
    status: "Simulation core merged; on-device work next",
    stack: ["C#", "Unity 6 (URP)", "NUnit", "Unity Input System", "Git LFS", "iOS / iPadOS"],
    problem:
      "Digging has to feel physical on a phone, yet the game economy depends on exact quantities: soil removed by the bucket must equal soil in the truck or on the ground, with nothing lost or created by rounding.",
    contribution:
      "Technical direction and architecture: the phase plan, the decision log and the deterministic simulation core, reviewed pull request by pull request.",
    architecture: [
      "Game rules live in a plain C# core with no Unity dependency, so they are tested without the engine and can later run on a server.",
      "Terrain is a cell-centred height field; a volume ledger accounts for every cubic metre moved, and nothing changes the terrain except earthworks operations.",
      "Slope relaxation is deterministic for the same inputs and budget; excavator kinematics follow the machine geometry.",
      "Unity 6 with URP renders the result through chunked mesh updates. Controls use the Input System and the core only sees analog axis commands, so gamepads and keyboards can be added later.",
    ],
    outcome: [
      "The simulation core is merged with more than 300 NUnit edit-mode tests on terrain, volume conservation and machine kinematics.",
      "On-device performance measurement is the next milestone; nothing is reported as verified on a device yet.",
    ],
    diagram: {
      rows: [
        [
          { label: "Input System", detail: "Touch now, gamepad later" },
          { label: "Unity URP view", detail: "Chunked terrain meshes" },
        ],
        [
          { label: "Height field", detail: "Cell-centred terrain", key: true },
          { label: "Volume ledger", detail: "Every m³ accounted for", key: true },
        ],
        [
          { label: "Slope relaxer", detail: "Deterministic", key: true },
          { label: "Kinematics", detail: "Boom, arm, bucket", key: true },
        ],
      ],
      arrows: ["Commands in · state out", ""],
    },
    privacy: "Private repository; described without source code.",
  },
];

export const research = [
  {
    slug: "distributed-gpus",
    name: "Computing on Distributed GPUs",
    kicker: "Graduation project · completed 2026",
    summary:
      "Team capstone at Bahçeşehir University on training continual-learning models across multiple GPUs and nodes with PyTorch DistributedDataParallel and NCCL, and on how distribution affects accuracy and forgetting.",
    points: [
      "Prepared the CIFAR data pipeline and wrote the baseline training scripts.",
      "Wrote the multi-GPU entry point launched with torchrun: DDP for the backbone and classifier, manual all-reduce for memory parameters updated outside autograd, rank-0 evaluation and checkpointing with resume.",
      "Added mixed precision (AMP), gradient accumulation and gradient checkpointing so the same code runs from a laptop to a multi-GPU lab server.",
    ],
    links: [
      { label: "Capstone code", href: "https://github.com/fatmakyldz/Capstone" },
      { label: "Training code (DDP)", href: "https://github.com/fatmakyldz/Hope" },
    ],
  },
  {
    slug: "hope-tuna",
    name: "HOPE + TUNA",
    kicker: "Ongoing independent research",
    summary:
      "A HOPE-style model with a four-level continual memory (fast to ultra-slow) updated by a closed-form teach signal, combined with Gaussian classifier alignment adapted from TUNA (ICCV 2025). Fatma is the primary author of the codebase and is carrying the work toward a paper.",
    points: [
      "Best ResNet-18 configuration on CIFAR-100 (10 tasks × 10 classes): 56.69% average accuracy with Gaussian alignment plus replay, versus a 44.50% baseline (+12.2 points), with 16.64% forgetting.",
      "Source: the project's internal progress report (May 2026). Not peer reviewed. ViT-B/16 runs on lab GPUs are in progress, and no ViT results are claimed.",
    ],
    results: [
      { label: "Baseline", value: 44.5 },
      { label: "Gaussian alignment, low LR", value: 44.88 },
      { label: "Gaussian alignment + replay", value: 56.69, best: true },
    ],
    links: [{ label: "Repository and report", href: "https://github.com/fatmakyldz/hope_cifar100" }],
  },
];

export const skills: { group: string; items: string }[] = [
  { group: "Languages", items: "C#, Python, Java, TypeScript, JavaScript, C, Dart" },
  { group: ".NET & desktop", items: ".NET 6 and 8, ASP.NET Core, WinForms, DevExpress, Entity Framework Core" },
  { group: "Backend & APIs", items: "FastAPI, REST, JWT authentication, SignalR, Hangfire, SQLAlchemy, Alembic" },
  { group: "Messaging & interfaces", items: "ZeroMQ, Protocol Buffers, interface control documentation" },
  { group: "Data", items: "PostgreSQL, SQLite, Redis, pgvector" },
  { group: "Distributed ML", items: "PyTorch, DistributedDataParallel, NCCL, torchrun, mixed precision, continual learning" },
  { group: "Applied AI", items: "Claude and OpenAI APIs, Groq, vision-LLM pipelines, RAG with LangChain, output validation" },
  { group: "Frontend & mobile", items: "React, Next.js, Expo / React Native, Flutter, Three.js, Unity" },
  { group: "Delivery", items: "Git, GitHub Actions, Docker, Linux, pytest, xUnit, NUnit, AI-assisted development with code review" },
];

export const codeSamples = [
  {
    name: "Binary file transfer",
    href: "https://github.com/fatmakyldz/BinaryFileTransferSystem",
    detail: "A C sender and a C# receiver move multi-gigabyte files in chunks over ZeroMQ, verify each chunk with checksums and write with memory-mapped files.",
  },
];

// Questions the assistant must not answer from imagination.
export const boundaries = [
  "Visa or work-authorization status is not part of this portfolio. Recruiters should ask Fatma directly.",
  "Salary expectations, references and availability dates are not part of this portfolio. Recruiters should ask Fatma directly.",
  "No publications, awards, patents or user numbers are claimed.",
  "Confidential employer details (CTech products, customers, programs, code) are never discussed.",
  "Private repositories are described only at the level shown on this site.",
];

// Starter questions shown in Fatma AI.
export const suggested = [
  "What does Fatma work on at CTech?",
  "What is her experience with distributed training?",
  "Which project shows her backend skills best?",
  "How does she use LLMs in production code?",
  "Is she open to relocating to the U.S.?",
  "What are the HOPE + TUNA results, and are they peer reviewed?",
];

// Short, verified answers to common recruiter questions (third person, never as Fatma).
export const faq: { id: string; tags: string[]; answer: string; url: string; title: string }[] = [
  {
    id: "faq-relocation",
    title: "Relocation and work authorization",
    url: "/#contact",
    tags: ["relocate", "relocating", "relocation", "move", "us", "usa", "united", "states", "america", "visa", "sponsorship", "sponsor", "h1b", "authorization", "remote"],
    answer:
      "Fatma is based in Istanbul and is open to relocating to the United States for software, backend, full-stack, applied AI and distributed systems roles. Her visa or work-authorization status is not covered in this portfolio, so please ask her directly at karakusfatmaa9@gmail.com.",
  },
  {
    id: "faq-ctech",
    title: "Work at CTech",
    url: "/#experience",
    tags: ["ctech", "current", "job", "work", "employer", "intern", "internship", "candidate", "experience"],
    answer:
      "Fatma works at CTech Bilişim Teknolojileri, a defense technology company in Istanbul. Her roles there: software engineering intern (June – August 2025), part-time candidate engineer in the Application Software Department (October 2025 – June 2026) and full-time software engineer since July 2026. She builds C#/.NET 6 desktop applications with WinForms and DevExpress, persistence with EF Core and SQLite, and device communication over ZeroMQ with Protocol Buffers, and writes interface documentation for customer engineers. Product and customer details are confidential.",
  },
  {
    id: "faq-distributed",
    title: "Distributed training experience",
    url: "/research",
    tags: ["distributed", "training", "gpu", "gpus", "ddp", "nccl", "torchrun", "multi", "parallel", "pytorch"],
    answer:
      "In her graduation project, Computing on Distributed GPUs, Fatma prepared the data pipeline and baseline scripts and wrote a torchrun multi-GPU entry point: PyTorch DDP for the backbone and classifier, manual all-reduce for memory parameters updated outside autograd, rank-0 evaluation and checkpointing with resume, plus mixed precision and gradient accumulation.",
  },
  {
    id: "faq-backend",
    title: "Strongest backend project",
    url: "/projects/santera",
    tags: ["backend", "api", "best", "strongest", "server", "database", "multi", "tenant", "architecture"],
    answer:
      "Şantera is the clearest backend example: a layered ASP.NET Core 8 API on PostgreSQL with tenant isolation through EF Core global query filters, JWT role-based authorization, rate limiting, Hangfire jobs, SignalR notifications and an offline-capable Flutter client with idempotent replay. It runs on a staging server ahead of a first customer pilot.",
  },
  {
    id: "faq-llm",
    title: "LLMs in production code",
    url: "/projects/smartwardrobe-ai",
    tags: ["llm", "llms", "ai", "claude", "gpt", "openai", "applied", "model", "models", "production", "rag", "vision"],
    answer:
      "In SmartWardrobe AI, Fatma routes tagging and outfit generation to Anthropic Claude models with Groq-hosted models as fallback. The model may only reference the user's own item IDs, every structured answer is validated server-side, and the model never writes to the database. She has also built a RAG system with LangChain and pgvector.",
  },
  {
    id: "faq-research-results",
    title: "HOPE + TUNA results",
    url: "/research#hope-tuna",
    tags: ["hope", "tuna", "results", "accuracy", "peer", "reviewed", "paper", "publication", "forgetting", "cifar"],
    answer:
      "In HOPE + TUNA, her ongoing research, the best ResNet-18 configuration on CIFAR-100 (10 tasks × 10 classes) reached 56.69% average accuracy versus a 44.50% baseline, with 16.64% forgetting. These figures come from the project's internal progress report (May 2026) and are not peer reviewed; no publication is claimed yet.",
  },
];
