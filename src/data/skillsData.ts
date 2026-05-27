export interface SkillItem {
  name: string;
  category: 'frontend' | 'backend' | 'devops';
  description: string;
  application: string;
  level: number;
}

export const skillsData: SkillItem[] = [
  {
    name: "React & Next.js",
    category: "frontend",
    description: "Component-driven Single Page Applications & SSR",
    application: "Engineered the entire student and counselor dashboards inside React, incorporating responsive Recharts RIASEC radar models, live Websocket messaging, and interactive coordinate-mapped React Flow roadmaps.",
    level: 92
  },
  {
    name: "TypeScript",
    category: "frontend",
    description: "Strict static-typing and type-safe systems development",
    application: "Applied unified type mappings across frontend layouts, state contexts, JWT auth handlers, and backend JSON contracts to ensure robust runtime stability and static compile verification.",
    level: 88
  },
  {
    name: "Tailwind CSS & HSL CSS",
    category: "frontend",
    description: "Utility-first layouts, modern HSL design tokens, and glassmorphism styling",
    application: "Designed a minimalist dark HSL portfolio and SaaS layout featuring smooth interactive scaling, responsive grid flexports, glowing vector drop-shadows, and micro-animations.",
    level: 95
  },
  {
    name: "Django REST Framework",
    category: "backend",
    description: "Enterprise Python API systems and REST architectures",
    application: "Crafted JSON APIs managing user JWT accounts, student psychometric profiles, wallet top-ups ledger balances, and Gemini AI processing prompts.",
    level: 90
  },
  {
    name: "django-tenants",
    category: "backend",
    description: "Multi-tenant database schema routing and organization isolation",
    application: "Integrated a custom PostgreSQL schema router that intercepts client host headers (e.g. vimal.localhost) to isolate organizational data completely under separate search schemas.",
    level: 85
  },
  {
    name: "FastAPI",
    category: "backend",
    description: "Asynchronous Python APIs powered by Starlette and Pydantic",
    application: "Engineered a separate, high-concurrency microservice to asynchronously route, queue, and log Google Gemini career roadmap generation tasks via Uvicorn.",
    level: 84
  },
  {
    name: "Django Channels (WebSockets)",
    category: "backend",
    description: "ASGI bi-directional socket messaging and signaling layers",
    application: "Built Daphne ASGI socket endpoints routing chat rooms (room_S{std}_C{cns}) to sync real-time consultations and WebRTC peer signaling negotiations.",
    level: 87
  },
  {
    name: "Redis",
    category: "devops",
    description: "In-memory database cache, channel broker, and Celery queue",
    application: "Configured an in-memory Redis channel layer to sync multi-worker socket packet distributions in under <1ms and serve as the broker for async background tasks.",
    level: 89
  },
  {
    name: "Docker & Compose",
    category: "devops",
    description: "Application containerization and cluster orchestrations",
    application: "Wrote clean multi-stage Dockerfiles and compose setups containerizing Nginx, Django, Celery beat scheduler, Redis, PostgreSQL, and FastAPI into isolated production networks.",
    level: 91
  },
  {
    name: "GitHub Actions (CI/CD)",
    category: "devops",
    description: "Automated test, compilation, packaging, and deploy pipelines",
    application: "Programmed push-triggered workflows on the beta branch that build concurrent images, log into ghcr.io registry, authenticate remote EC2 SSH keys, pull updates, and clean dangling caches.",
    level: 86
  },
  {
    name: "AWS EC2 & Nginx Proxy",
    category: "devops",
    description: "Virtual server hosting and server routing gateways",
    application: "Managed virtual Ubuntu hosts on EC2, running reverse proxy layers on Nginx to secure LetsEncrypt SSL certificates and route server traffic to backend APIs.",
    level: 88
  },
  {
    name: "PostgreSQL",
    category: "devops",
    description: "Relational database modeling and multi-schema structures",
    application: "Designed relational models supporting tenant registries, wallet balance transaction logs, RIASEC questions seeds, and horizontal roadmap milestones.",
    level: 87
  },
  {
    name: "Razorpay Checkout",
    category: "backend",
    description: "Digital payment integrations and signature crypto validations",
    application: "Integrated automated checkout payment verifications on Django by conducting SHA-256 HMAC cryptographic checks on callback parameters before updating balances.",
    level: 85
  },
  {
    name: "Google Gemini AI",
    category: "backend",
    description: "Generative LLM prompts configuration and structured outputs",
    application: "Orchestrated prompts targeting gemini-2.5-flash-lite to process student interest profiles and output exact, horizontal coordinate-mapped roadmap milestones.",
    level: 90
  }
];
